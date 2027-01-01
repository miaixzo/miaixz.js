/*
 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~
 ~                                                                           ~
 ~ Copyright (c) 2015-2026 miaixz.org and other contributors.                ~
 ~                                                                           ~
 ~ Licensed under the Apache License, Version 2.0 (the "License");           ~
 ~ you may not use this file except in compliance with the License.          ~
 ~ You may obtain a copy of the License at                                   ~
 ~                                                                           ~
 ~      https://www.apache.org/licenses/LICENSE-2.0                          ~
 ~                                                                           ~
 ~ Unless required by applicable law or agreed to in writing, software       ~
 ~ distributed under the License is distributed on an "AS IS" BASIS,         ~
 ~ WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.  ~
 ~ See the License for the specific language governing permissions and       ~
 ~ limitations under the License.                                            ~
 ~                                                                           ~
 ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~
*/

/**
 * Validates workspace package metadata and public package boundaries.
 */

import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { loadWorkspaceRepository, readRepositoryVersion, repositoryRoot } from "../miaixz.mjs";
import { validateOutputs } from "../modules/icons/quality/validate-icon-package.mjs";
import { loadIconSource } from "../modules/icons/source.mjs";

const root = repositoryRoot;
const release = readRepositoryVersion(root);
const iconSource = await loadIconSource();
const temporaryDirectory = mkdtempSync(join(tmpdir(), "miaixz-packed-"));
const requestedOutputDirectory = process.env.MIAIXZ_PACKAGE_OUTPUT?.trim();
const packageOutputDirectory = requestedOutputDirectory
  ? resolve(root, requestedOutputDirectory)
  : temporaryDirectory;
const basePackageFiles = ["dist", "README.md", "LICENSE", "NOTICE"];
const licensedIconPackageFiles = [...basePackageFiles, "SBOM.spdx.json"];
const reactMatrix = JSON.parse(
  readFileSync(resolve(root, ".github/scripts/package/react-version-matrix.json"), "utf8"),
);
const { publicWorkspaces } = loadWorkspaceRepository(root);
const uiManifest = publicWorkspaces.find(({ name }) => name === "@miaixz/ui")?.manifest;
if (uiManifest === undefined) throw new Error("The UI workspace manifest is required.");
const { typescript, vite } = uiManifest.devDependencies ?? {};
if (!typescript || !vite) throw new Error("The UI workspace must declare TypeScript and Vite.");

try {
  mkdirSync(packageOutputDirectory, { recursive: true });
  for (const workspace of publicWorkspaces) validateManifest(workspace);
  for (const { rootPath } of publicWorkspaces) {
    run("npm", ["exec", "--", "publint"], rootPath);
    run("npm", ["exec", "--", "attw", "--pack", "."], rootPath);
  }

  const tarballs = new Map(publicWorkspaces.map((workspace) => [workspace.name, pack(workspace)]));
  writePackageIndex(tarballs);
  createConsumer("react18", reactMatrix.react18, tarballs, false);
  const react19Directory = createConsumer("react19", reactMatrix.react19, tarballs, true);
  await runBrowserSmoke(react19Directory);
  console.log(
    `Packed ${publicWorkspaces.map(({ name }) => name).join(", ")} exports and React 18/19 SSR/browser consumers are valid.`,
  );
} finally {
  rmSync(temporaryDirectory, { recursive: true, force: true });
}

/**
 * Creates a minimal valid single-page PDF for the packed browser smoke test.
 *
 * @param {string} path Temporary output path.
 * @returns {Buffer} Generated PDF bytes.
 */
function createOnePagePdf(path) {
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 4 0 R >>\nendobj\n",
    "4 0 obj\n<< /Length 0 >>\nstream\n\nendstream\nendobj\n",
  ];
  let source = "%PDF-1.4\n";
  const offsets = [];
  for (const object of objects) {
    offsets.push(Buffer.byteLength(source, "ascii"));
    source += object;
  }
  const crossReferenceOffset = Buffer.byteLength(source, "ascii");
  source += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    source += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  source += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${crossReferenceOffset}\n%%EOF\n`;
  const contents = Buffer.from(source, "ascii");
  writeFileSync(path, contents);
  return contents;
}

/**
 * Validates the files and export targets required for a publishable workspace.
 *
 * @param {{ directory: string, manifest: object, name: string, rootPath: string }} workspace Workspace metadata.
 * @returns {void}
 * @throws {Error} If required files or public export targets are invalid.
 */
function validateManifest({ directory, manifest, name, rootPath }) {
  if (manifest.version !== release) {
    throw new Error(`${directory}/package.json version must match VERSION (${release})`);
  }
  const packageFiles =
    name === "@miaixz/icons" || name.startsWith("@miaixz/icons-")
      ? licensedIconPackageFiles
      : basePackageFiles;
  if (JSON.stringify(manifest.files) !== JSON.stringify(packageFiles)) {
    throw new Error(`${directory}/package.json files must equal ${JSON.stringify(packageFiles)}`);
  }
  for (const file of packageFiles) {
    const stats = statSync(join(rootPath, file));
    if (file === "dist" ? !stats.isDirectory() : !stats.isFile()) {
      throw new Error(`${directory}/${file} has the wrong file type`);
    }
  }
  for (const [subpath, target] of Object.entries(manifest.exports)) {
    const targets = typeof target === "string" ? [target] : Object.values(target);
    for (const candidate of targets) {
      const path = join(rootPath, candidate.replace(/^\.\//u, ""));
      try {
        readFileSync(path);
      } catch {
        throw new Error(`${directory} export ${subpath} target is missing: ${candidate}`);
      }
    }
  }
  if (name === "@miaixz/ui") {
    const contract = manifest.miaixz;
    const expectedFields = ["attributes", "components", "props", "selectors", "values"];
    if (
      contract === null ||
      typeof contract !== "object" ||
      Array.isArray(contract) ||
      JSON.stringify(Object.keys(contract).sort()) !== JSON.stringify(expectedFields) ||
      contract.props === null ||
      typeof contract.props !== "object" ||
      Array.isArray(contract.props) ||
      contract.values === null ||
      typeof contract.values !== "object" ||
      Array.isArray(contract.values)
    ) {
      throw new Error(`${directory}/package.json contains invalid miaixz metadata`);
    }
    for (const field of ["components", "selectors", "attributes"]) {
      const values = contract[field];
      if (
        !Array.isArray(values) ||
        values.some((value) => typeof value !== "string" || value === "") ||
        new Set(values).size !== values.length
      ) {
        throw new Error(`${directory}/package.json miaixz.${field} must contain unique names`);
      }
    }
    const sortedComponents = [...contract.components].sort((left, right) =>
      left.localeCompare(right),
    );
    if (JSON.stringify(contract.components) !== JSON.stringify(sortedComponents)) {
      throw new Error(`${directory}/package.json miaixz.components must be sorted`);
    }
    for (const [componentName, props] of Object.entries(contract.props)) {
      if (!contract.components.includes(componentName)) {
        throw new Error(
          `${directory}/package.json miaixz.props.${componentName} is not a public component`,
        );
      }
      if (
        !Array.isArray(props) ||
        props.some((value) => typeof value !== "string" || value === "") ||
        new Set(props).size !== props.length
      ) {
        throw new Error(
          `${directory}/package.json miaixz.props.${componentName} must contain unique names`,
        );
      }
    }
    for (const [componentName, properties] of Object.entries(contract.values)) {
      if (
        !contract.components.includes(componentName) ||
        properties === null ||
        typeof properties !== "object" ||
        Array.isArray(properties)
      ) {
        throw new Error(`${directory}/package.json miaixz.values.${componentName} is invalid`);
      }
      for (const [property, values] of Object.entries(properties)) {
        if (
          !contract.props[componentName]?.includes(property) ||
          !Array.isArray(values) ||
          values.some((value) => typeof value !== "string" || value === "") ||
          new Set(values).size !== values.length
        ) {
          throw new Error(
            `${directory}/package.json miaixz.values.${componentName}.${property} is invalid`,
          );
        }
      }
    }
  }
  if (name === "@miaixz/view") {
    const styles = readFileSync(join(rootPath, "dist/styles.css"), "utf8");
    if (!styles.includes(".miaixz-preview") || /\.miaixz-view(?:-|\b)/u.test(styles)) {
      throw new Error(`${directory}/dist/styles.css must use only the miaixz-preview namespace`);
    }
  }
  if (name === "@miaixz/icons") {
    const fontBytes = statSync(join(rootPath, "dist/assets/fonts/miaixz-icons.woff2")).size;
    const mappingBytes = statSync(join(rootPath, "dist/values/icons.js")).size;
    const cssBytes = gzipSync(readFileSync(join(rootPath, "dist/styles.css"))).byteLength;
    if (
      fontBytes > iconSource.design.limits.fontBytes ||
      mappingBytes > iconSource.design.limits.runtimeBytes ||
      cssBytes > 12 * 1024
    ) {
      throw new Error(`${directory} exceeds the frozen font, mapping, or CSS size budget`);
    }
    const expectedExports = {
      ".": { types: "./dist/index.d.ts", import: "./dist/index.js" },
      "./catalog": {
        types: "./dist/values/metadata.d.ts",
        import: "./dist/values/metadata.js",
      },
      "./styles.css": "./dist/styles.css",
      "./font.woff2": "./dist/assets/fonts/miaixz-icons.woff2",
    };
    if (JSON.stringify(manifest.exports) !== JSON.stringify(expectedExports))
      throw new Error(`${directory} icon exports differ from the public contract`);
  }
}

/**
 * Packs a workspace and verifies that repository-level policy files are not duplicated.
 *
 * @param {{ directory: string, name: string }} workspace Workspace metadata to package.
 * @returns {string} Absolute path to the generated package tarball.
 * @throws {Error} If npm returns an invalid result or the tarball contains forbidden files.
 */
function pack({ directory, name }) {
  const output = execFileSync(
    "npm",
    ["pack", "--json", "--pack-destination", packageOutputDirectory, `./${directory}`],
    { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] },
  );
  const result = JSON.parse(output);
  if (!Array.isArray(result) || result.length !== 1 || typeof result[0].filename !== "string") {
    throw new Error(`Unable to resolve ${directory} tarball`);
  }
  const forbiddenPackageFiles = new Set([
    "CHANGELOG.md",
    "MIGRATION.md",
    "SECURITY.md",
    "SUPPORT.md",
    "THIRD_PARTY_NOTICES.md",
  ]);
  const packedFiles = (result[0].files ?? []).map((file) => file.path);
  for (const file of result[0].files ?? []) {
    if (file.path.endsWith(".map")) {
      throw new Error(`${directory} tarball contains forbidden source map ${file.path}`);
    }
    const topLevel = file.path.split("/")[0];
    if (forbiddenPackageFiles.has(topLevel)) {
      throw new Error(`${directory} tarball contains duplicate package-local policy ${topLevel}`);
    }
  }
  if (name === "@miaixz/icons") {
    for (const required of ["LICENSE", "NOTICE", "README.md", "SBOM.spdx.json"]) {
      if (!packedFiles.includes(required))
        throw new Error(`${directory} tarball is missing ${required}`);
    }
  }
  if (name === "@miaixz/icons") {
    validateOutputs(
      packedFiles.filter((p) => p.startsWith("dist/")).map((p) => p.slice(5)),
      iconSource.icons.length,
    );
    const fontFiles = packedFiles.filter((path) => /\.(?:ttf|otf|woff2?)$/u.test(path));
    const expectedFonts = ["dist/assets/fonts/miaixz-icons.woff2"];
    if (JSON.stringify(fontFiles.sort()) !== JSON.stringify(expectedFonts)) {
      throw new Error(`${directory} tarball font set is invalid: ${fontFiles.join(", ")}`);
    }
    if (
      packedFiles.some((path) =>
        /(?:\.designspace$|\.glif$|\.ufo(?:\/|$)|tests\/|visuals\/)/u.test(path),
      ) ||
      result[0].size > 4 * 1024 * 1024
    ) {
      throw new Error(`${directory} tarball contains source/test files or exceeds 4 MiB`);
    }
  }
  return join(packageOutputDirectory, result[0].filename);
}

/**
 * Writes the machine-readable index for all generated workspace tarballs.
 *
 * @param {Map<string, string>} tarballs Tarball paths keyed by package name.
 * @returns {void}
 */
function writePackageIndex(tarballs) {
  const packages = publicWorkspaces.map(({ directory, name }) => ({
    directory,
    name,
    tarball: basename(tarballs.get(name)),
    version: release,
  }));
  writeFileSync(
    join(packageOutputDirectory, "workspace-packages.json"),
    `${JSON.stringify({ packages }, null, 2)}\n`,
  );
}

/**
 * Creates and validates an isolated React consumer for the packed workspaces.
 *
 * @param {string} name Temporary consumer directory name.
 * @param {object} matrix React and TypeScript dependency versions for the consumer.
 * @param {Map<string, string>} tarballs Tarball paths keyed by package name.
 * @param {boolean} browser Whether to add and build the browser smoke application.
 * @returns {string} Absolute path to the validated consumer directory.
 */
function createConsumer(name, matrix, tarballs, browser) {
  const directory = join(temporaryDirectory, name);
  mkdirSync(directory);
  writeFileSync(
    join(directory, "package.json"),
    JSON.stringify(
      {
        private: true,
        type: "module",
        dependencies: {
          ...Object.fromEntries(
            [...tarballs].map(([packageName, tarball]) => [packageName, `file:${tarball}`]),
          ),
          react: matrix.react,
          "react-dom": matrix.reactDom,
        },
        devDependencies: {
          "@types/react": matrix.reactTypes,
          "@types/react-dom": matrix.reactDomTypes,
          typescript,
          ...(browser ? { vite } : {}),
        },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(directory, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          module: "NodeNext",
          moduleResolution: "NodeNext",
          jsx: "react-jsx",
          strict: true,
          skipLibCheck: true,
          outDir: "build",
        },
        include: ["main.tsx"],
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(directory, "main.tsx"),
    `${createPublicExportSource()}\n${createConsumerSource()}`,
  );
  if (browser) {
    const onePagePdfBase64 = createOnePagePdf(join(temporaryDirectory, "one-page.pdf")).toString(
      "base64",
    );
    writeFileSync(
      join(directory, "index.html"),
      '<div id="root"></div><script type="module" src="/browser.tsx"></script>',
    );
    writeFileSync(join(directory, "browser.tsx"), createBrowserSource(onePagePdfBase64));
  }
  run("npm", ["install", "--ignore-scripts", "--package-lock=true"], directory);
  run("npm", ["audit", "--include=dev", "--audit-level=critical"], directory);
  run("npm", ["exec", "--", "tsc"], directory);
  run("node", ["build/main.js"], directory);
  if (browser) run("npm", ["exec", "--", "vite", "build"], directory);
  return directory;
}

/**
 * Generates a consumer source module that verifies every public package export.
 *
 * @returns {string} TypeScript source for the public export smoke test.
 */
function createPublicExportSource() {
  const imports = [];
  const bindings = [];
  const specifiers = [];
  let index = 0;
  for (const { manifest, name: packageName } of publicWorkspaces) {
    for (const [subpath, target] of Object.entries(manifest.exports)) {
      if (typeof target === "string") continue;
      const specifier = subpath === "." ? packageName : `${packageName}${subpath.slice(1)}`;
      const binding = `publicExport${index}`;
      imports.push(`import * as ${binding} from ${JSON.stringify(specifier)};`);
      bindings.push(binding);
      specifiers.push(specifier);
      index += 1;
    }
  }
  return `
${imports.join("\n")}
import * as packedUiRoot from "@miaixz/ui";
// @ts-expect-error Scoped intent definitions are not a packed root export.
const packedIntentDefinitions = packedUiRoot.intentDefinitions;
// @ts-expect-error Scoped intent resolver is not a packed root export.
const packedGetIntentDefinition = packedUiRoot.getIntentDefinition;
// @ts-expect-error Scoped intent type is not a packed root export.
type PackedIntent = import("@miaixz/ui").Intent;
// @ts-expect-error Scoped intent definition type is not a packed root export.
type PackedIntentDefinition = import("@miaixz/ui").IntentDefinition;

void [${bindings.join(", ")}];
void [packedIntentDefinitions, packedGetIntentDefinition];
void (undefined as unknown as PackedIntent | PackedIntentDefinition);
for (const specifier of ${JSON.stringify(specifiers)}) {
  const resolved = import.meta.resolve(specifier);
  if (!resolved.includes("/node_modules/@miaixz/")) {
    throw new Error(\`Packed export resolved outside the consumer: \${specifier} -> \${resolved}\`);
  }
}
for (const name of ${JSON.stringify(uiManifest.miaixz.components)}) {
  if (!Object.hasOwn(packedUiRoot, name)) {
    throw new Error(\`Packed UI contract value is missing from the root export: \${name}\`);
  }
}
for (const name of ${JSON.stringify([
    "ConfirmDialog",
    "InlineMessage",
    "FormField",
    "SearchInput",
    "LoadingOverlay",
    "MultiSelect",
    "DataTable",
    "PageLayout",
    "FileUpload",
    "TreeView",
    "StatusIndicator",
    "EmptyState",
    "VisuallyHidden",
    "Body",
    "LocalePicker",
    "MetricGroup",
    "ModuleFrame",
    "GroupedList",
    "Sticky",
    "DropzonePanel",
    "ListDistributionItem",
    "ListItemControl",
    "actionCatalog",
    "getActionCatalogEntry",
    "intentDefinitions",
    "getIntentDefinition",
    "PanelRow",
    "EditorFields",
    "EditorActions",
    "EditorBox",
    "EditorGroup",
    "EditorOverview",
    "EditorPicker",
    "EditorStatus",
    "RelationMap",
  ])}) {
  if (Object.hasOwn(packedUiRoot, name)) throw new Error(\`Removed or scoped root value is exported: \${name}\`);
}
`;
}

/**
 * Serves the built browser consumer and verifies its critical runtime interactions.
 *
 * @param {string} directory Absolute consumer directory containing the browser build.
 * @returns {Promise<void>} Promise that resolves after all browser assertions pass.
 * @throws {Error} If the local server cannot start or a browser assertion fails.
 */
async function runBrowserSmoke(directory) {
  const distribution = resolve(directory, "dist");
  const server = createServer((request, response) => {
    const pathname = new URL(request.url ?? "/", "http://127.0.0.1").pathname;
    if (pathname === "/favicon.ico") {
      response.writeHead(204).end();
      return;
    }
    const requestedPath = pathname === "/" ? "/index.html" : pathname;
    const file = resolve(distribution, `.${decodeURIComponent(requestedPath)}`);
    if (!file.startsWith(`${distribution}/`)) {
      response.writeHead(403).end();
      return;
    }
    try {
      const content = readFileSync(file);
      const contentType = file.endsWith(".js")
        ? "text/javascript"
        : file.endsWith(".css")
          ? "text/css"
          : "text/html";
      response.writeHead(200, { "content-type": contentType }).end(content);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolveListen, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolveListen);
  });
  const address = server.address();
  if (address === null || typeof address === "string")
    throw new Error("Browser server has no port");
  const { chromium } = await import("@playwright/test");
  const browserExecutable = process.env.MIAIXZ_CHROMIUM_EXECUTABLE?.trim();
  const browser = await chromium.launch(
    browserExecutable ? { executablePath: browserExecutable } : {},
  );
  const page = await browser.newPage();
  const browserErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => browserErrors.push(`pageerror: ${error.message}`));
  try {
    await page.goto(`http://127.0.0.1:${address.port}`);
    await page.waitForSelector("#theme-button");
    assertEqual(
      await page.locator("#theme-button").getAttribute("data-variant"),
      "solid",
      "Theme defaultProps",
    );

    await page.locator('input[name="name"]').fill("Ada");
    await page.locator("#submit-button").click();
    assertEqual(await page.locator("#form-result").textContent(), "Ada:one", "native form submit");

    await page.locator("#open-dialog").click();
    await page.locator("dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("dialog[open]").waitFor({ state: "detached" });
    assertEqual(
      await page.evaluate(() => document.activeElement?.id),
      "open-dialog",
      "Dialog focus restoration",
    );

    const leftNode = page.getByRole("button", { name: "Left", exact: true });
    await leftNode.focus();
    await page.keyboard.press("ArrowRight");
    assertEqual(
      await page.evaluate(() => document.activeElement?.getAttribute("aria-label")),
      "Right",
      "Graph directional keyboard navigation",
    );

    await page
      .getByRole("toolbar", { name: "File preview controls" })
      .first()
      .getByRole("button", { name: "Zoom in", exact: true })
      .click();
    assertEqual(await page.getByText("125%").textContent(), "125%", "Image zoom output");
    await page.getByRole("img", { name: "pixel.gif" }).waitFor();
    await page.locator(".miaixz-preview-page").waitFor();
    await page.locator("#geo-preview .miaixz-preview-drawing").waitFor();
    if (browserErrors.length > 0) {
      throw new Error(`Packed browser emitted errors:\n${browserErrors.join("\n")}`);
    }
  } finally {
    await browser.close();
    await new Promise((resolveClose) => server.close(resolveClose));
  }
}

/**
 * Asserts strict equality for a named package-consumer contract.
 *
 * @param {unknown} actual Observed value.
 * @param {unknown} expected Required value.
 * @param {string} contract Human-readable contract name.
 * @returns {void}
 * @throws {Error} If the observed value differs from the required value.
 */
function assertEqual(actual, expected, contract) {
  if (actual !== expected) {
    throw new Error(
      `${contract} failed: expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`,
    );
  }
}

/**
 * Executes a command synchronously in the requested working directory.
 *
 * @param {string} command Executable name.
 * @param {string[]} parameters Command-line parameters.
 * @param {string} directory Absolute working directory.
 * @returns {void}
 * @throws {Error} If the child process exits unsuccessfully.
 */
function run(command, parameters, directory) {
  execFileSync(command, parameters, { cwd: directory, stdio: "inherit" });
}

/**
 * Generates the server-rendering consumer smoke-test source.
 *
 * @returns {string} TypeScript and JSX source for the server consumer.
 */
function createConsumerSource() {
  return `
import { createMiaixzAppearanceManager } from "@miaixz/sdk/appearance";
import { createMiaixzI18n } from "@miaixz/sdk/i18n";
import { Button, Dialog, Field, Graph, Input, MiaixzLocaleProvider, Select, Theme } from "@miaixz/ui";
import { FileView } from "@miaixz/view";
import { renderToString } from "react-dom/server";

const appearance = createMiaixzAppearanceManager({ appId: "packed-smoke" });
const i18n = createMiaixzI18n();
const option = { kind: "option" as const, id: "one", value: "one", label: "One", textValue: "One" };
const consoleErrors: unknown[][] = [];
const originalConsoleError = console.error;
let html = "";
console.error = (...parameters: unknown[]) => { consoleErrors.push(parameters); };
try {
  html = renderToString(
    <MiaixzLocaleProvider i18n={i18n}>
      <Theme appearance={appearance} scope="local">
        <form>
          <Field label="Name"><Input name="name" /></Field>
          <Field label="Choice"><Select aria-label="Choice" defaultValue="one" items={[option]} name="choice" /></Field>
          <Button type="submit">Submit</Button>
        </form>
        <Dialog open={false} onOpenChange={() => {}} title="Dialog">Content</Dialog>
        <Graph aria-label="Graph" edges={[]} nodes={[{ id: "one", label: "One", x: 50, y: 50, tone: "neutral" }]} tableCaption="Graph data" />
        <FileView name="pixel.gif" source={new Uint8Array([71, 73, 70, 56, 57, 97])} />
        <FileView name="document.pdf" source={new Uint8Array([37, 80, 68, 70])} />
        <div id="geo-preview">
          <FileView
            name="point.geojson"
            source={new TextEncoder().encode('{"type":"Point","coordinates":[120,30]}')}
          />
        </div>
      </Theme>
    </MiaixzLocaleProvider>,
  );
} finally {
  console.error = originalConsoleError;
}
if (consoleErrors.length > 0) throw new Error("Packed SSR emitted console errors");
if (!html.includes("miaixz-button") || !html.includes("Graph data") || !html.includes("miaixz-preview-file")) throw new Error("Packed SSR output is incomplete");
`;
}

/**
 * Generates the interactive browser consumer smoke-test source.
 *
 * @param {string} onePagePdfBase64 Generated one-page PDF encoded for the browser source.
 * @returns {string} TypeScript and JSX source for the browser consumer.
 */
function createBrowserSource(onePagePdfBase64) {
  return `
import "@miaixz/ui/styles.css";
import "@miaixz/view/styles.css";
import { createMiaixzAppearanceManager } from "@miaixz/sdk/appearance";
import { createMiaixzI18n } from "@miaixz/sdk/i18n";
import { Button, Dialog, Field, Graph, Input, MiaixzLocaleProvider, Select, Theme } from "@miaixz/ui";
import { FileView } from "@miaixz/view";
import { useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";

const appearance = createMiaixzAppearanceManager({ appId: "packed-browser" });
const i18n = createMiaixzI18n();
const option = { kind: "option" as const, id: "one", value: "one", label: "One", textValue: "One" };
const gifBytes = Uint8Array.from(atob("R0lGODlhAQABAAAAACw="), character => character.charCodeAt(0));

function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formResult, setFormResult] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFormResult(\`${'${String(data.get("name"))}'}:${'${String(data.get("choice"))}'}\`);
  };
  return (
    <MiaixzLocaleProvider i18n={i18n}>
      <Theme
        appearance={appearance}
        scope="local"
        components={{ Button: { defaultProps: { variant: "solid" } } }}
      >
        <Button id="theme-button">Themed</Button>
        <form onSubmit={submit}>
          <Field label="Name"><Input name="name" /></Field>
          <Field label="Choice">
            <Select aria-label="Choice" defaultValue="one" items={[option]} name="choice" />
          </Field>
          <Button id="submit-button" type="submit">Submit</Button>
        </form>
        <output id="form-result">{formResult}</output>
        <Button id="open-dialog" onClick={() => setDialogOpen(true)}>Open dialog</Button>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen} title="Dialog">Dialog content</Dialog>
        <Graph
          aria-label="Graph"
          edges={[{ id: "edge", sourceId: "left", targetId: "right", directed: true }]}
          nodes={[
            { id: "left", label: "Left", x: 20, y: 50, tone: "neutral" },
            { id: "right", label: "Right", x: 80, y: 50, tone: "neutral" },
          ]}
          tableCaption="Graph data"
        />
        <FileView name="pixel.gif" source={gifBytes} />
        <FileView name="document.pdf" source={Uint8Array.from(atob("${onePagePdfBase64}"), character => character.charCodeAt(0))} />
        <div id="geo-preview">
          <FileView
            name="point.geojson"
            source={new TextEncoder().encode('{"type":"Point","coordinates":[120,30]}')}
          />
        </div>
      </Theme>
    </MiaixzLocaleProvider>
  );
}

const root = document.getElementById("root");
if (root === null) throw new Error("Packed browser root is missing");
createRoot(root).render(<App />);
`;
}
