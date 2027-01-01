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
 * Builds and exercises the application against one batch of packed workspaces.
 */

import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  closeSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual, parseArgs } from "node:util";
import { hasWorkingTreeChanges } from "../quality/check-working-tree.mjs";

const libraryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const packageNames = ["@miaixz/icons", "@miaixz/sdk", "@miaixz/ui", "@miaixz/view"];

/**
 * Reads a JSON manifest.
 * @param {string} file Absolute manifest path.
 * @returns {object} Parsed manifest.
 */
function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}

/**
 * Resolves an immutable input commit from a local repository.
 * @param {string} cwd Local repository.
 * @param {string} revision Commit or HEAD.
 * @returns {string} Full commit ID.
 */
function commit(cwd, revision) {
  return execFileSync(
    "git",
    ["rev-parse", "--verify", "--end-of-options", revision + "^{commit}"],
    {
      cwd,
      encoding: "utf8",
    },
  ).trim();
}

/**
 * Verifies the index, matching archive identities and all checksums before installation.
 * @param {string} directory Directory containing the packed release batch.
 * @returns {Array<{name: string, version: string, tarball: string, sha256: string}>} Validated packages.
 */
function readCandidates(directory) {
  const { packages } = readJson(join(directory, "workspace-packages.json"));
  const checksumEntries = readFileSync(join(directory, "SHA256SUMS"), "utf8")
    .trim()
    .split(/\r?\n/u);
  const checksums = new Map(
    checksumEntries.map((line) => {
      const match = /^([a-f0-9]{64}) [ *]([^/\\]+\.tgz)$/u.exec(line);
      if (!match) throw new Error("Invalid SHA256SUMS entry.");
      return [match[2], match[1]];
    }),
  );
  if (
    !Array.isArray(packages) ||
    packages.length !== packageNames.length ||
    checksumEntries.length !== packageNames.length ||
    checksums.size !== packageNames.length
  ) {
    throw new Error(
      "The candidate index and checksum list must cover the four workspace packages.",
    );
  }
  const versions = new Set(packages.map(({ version }) => version));
  if (versions.size !== 1) throw new Error("Candidate workspaces must share one release version.");

  return packageNames.map((name) => {
    const candidate = packages.find((entry) => entry.name === name);
    const tarball = candidate?.tarball;
    if (
      !candidate ||
      typeof candidate.version !== "string" ||
      typeof tarball !== "string" ||
      tarball !== basename(tarball) ||
      !tarball.endsWith(".tgz") ||
      !checksums.has(tarball)
    ) {
      throw new Error("Missing or invalid candidate for " + name);
    }
    const sha256 = createHash("sha256")
      .update(readFileSync(join(directory, tarball)))
      .digest("hex");
    if (sha256 !== checksums.get(tarball)) throw new Error("SHA-256 mismatch for " + tarball);
    return { name, version: candidate.version, tarball, sha256 };
  });
}

/**
 * Runs a validation stage and retains its full stdout and stderr.
 * @param {string} directory Log directory.
 * @param {string} stage Stage name.
 * @param {string} executable Program.
 * @param {string[]} args Program arguments.
 * @param {import("node:child_process").SpawnSyncOptions} options Working directory and environment.
 */
function run(directory, stage, executable, args, options) {
  const logFile = join(directory, stage + ".log");
  const file = openSync(logFile, "w");
  try {
    console.log("Running " + stage);
    const result = spawnSync(executable, args, {
      ...options,
      stdio: ["ignore", file, file],
    });
    if (result.error) throw result.error;
    if (result.status !== 0)
      throw new Error(stage + " failed (" + (result.status ?? result.signal) + "). See " + logFile);
  } finally {
    closeSync(file);
  }
}

/**
 * Allocates a loopback port for the managed application browser server.
 * @returns {Promise<number>} Available port.
 */
async function loopbackPort() {
  const server = createServer();
  await new Promise((ready, reject) => server.once("error", reject).listen(0, "127.0.0.1", ready));
  const address = server.address();
  await new Promise((ready, reject) => server.close((error) => (error ? reject(error) : ready())));
  if (!address || typeof address === "string") throw new Error("No available loopback port.");
  return address.port;
}

/**
 * Only accept an explicit local lock for a checkout without a committed npm lock.
 * Keep npm ci as the authority on the resolved dependency graph.
 * @param {string} cwd Temporary detached application checkout.
 * @param {string | undefined} file Local package-lock.json supplied by the caller.
 * @returns {string | undefined} SHA-256 of the copied bytes, or undefined for a committed lock.
 */
function prepareApplicationLock(cwd, file) {
  const target = join(cwd, "package-lock.json");
  if (existsSync(target) || existsSync(join(cwd, "npm-shrinkwrap.json"))) {
    if (file !== undefined) throw new Error("--app-lock cannot override a committed npm lock.");
    return undefined;
  }
  if (!file) throw new Error("The application commit has no npm lock. Supply --app-lock <file>.");
  const bytes = readFileSync(file);
  const root = JSON.parse(bytes.toString("utf8")).packages?.[""];
  const manifest = readJson(join(cwd, "package.json"));
  for (const key of [
    "name",
    "version",
    "dependencies",
    "devDependencies",
    "optionalDependencies",
    "peerDependencies",
    "peerDependenciesMeta",
    "workspaces",
  ]) {
    if (!root || !isDeepStrictEqual(root[key], manifest[key])) {
      throw new Error("--app-lock does not match the application manifest: " + key);
    }
  }
  writeFileSync(target, bytes, { flag: "wx" });
  return createHash("sha256").update(bytes).digest("hex");
}

const { values } = parseArgs({
  options: {
    "app-root": { type: "string" },
    "app-commit": { type: "string" },
    "app-lock": { type: "string" },
    "pack-dir": { type: "string" },
    "output-dir": { type: "string" },
  },
});

if (process.versions.node !== "22.20.0")
  throw new Error("Application consumer validation requires Node.js 22.20.0.");
const appRoot = values["app-root"];
const packDir = values["pack-dir"];
const outputDir = values["output-dir"];
const revision = values["app-commit"] ?? "HEAD";
if (!appRoot || !packDir || !outputDir || !/^(?:HEAD|[a-f0-9]{40})$/u.test(revision)) {
  throw new Error(
    "Usage: node .github/scripts/package/check-app-consumer.mjs --app-root <git checkout> " +
      "--pack-dir <tarball directory> --output-dir <report directory> [--app-commit <full SHA>] " +
      "[--app-lock <local package-lock.json>]",
  );
}
const source = realpathSync(appRoot);
const packed = realpathSync(packDir);
const packages = readCandidates(packed);
const application = commit(source, revision);
const library = commit(libraryRoot, "HEAD");
const libraryWorkingTreeChanged = await hasWorkingTreeChanges(libraryRoot);
mkdirSync(outputDir, { recursive: true });
const directory = mkdtempSync(join(resolve(outputDir), "app-consumer-"));
const scratch = mkdtempSync(join(tmpdir(), "miaixz-app-consumer-"));
const cwd = join(scratch, "app");
const report = { application, library, libraryWorkingTreeChanged, packages, result: "failed" };
const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1" };

console.log("Application " + application + ", library " + library + ". Reports: " + directory);
try {
  run(
    directory,
    "clone",
    "git",
    ["clone", "--no-hardlinks", "--no-checkout", "--", source, cwd],
    {},
  );
  run(directory, "checkout", "git", ["checkout", "--detach", application], { cwd });
  report.localLockSha256 = prepareApplicationLock(cwd, values["app-lock"]);
  run(directory, "install", "npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], {
    cwd,
    env,
  });
  for (const { name, version, tarball } of packages) {
    const destination = join(cwd, "node_modules", name);
    const archive = join(packed, tarball);
    rmSync(destination, { recursive: true, force: true });
    mkdirSync(destination);
    run(directory, "extract-" + basename(name), "tar", ["-xf", archive, "--strip-components=1"], {
      cwd: destination,
    });
    const metadata = readJson(join(destination, "package.json"));
    if (metadata.name !== name || metadata.version !== version) {
      throw new Error("Packed package manifest does not match the candidate index for " + name);
    }
  }

  run(directory, "typecheck", "npm", ["run", "typecheck"], { cwd, env });
  run(directory, "build", "npm", ["run", "build"], { cwd, env });
  if (!existsSync(join(cwd, "dist", "server.js")))
    throw new Error("Missing application build entry.");
  delete env.MIAIXZ_TEST_BASE_URL;
  delete env.MIAIXZ_TEST_OUTPUT_DIR;
  delete env.MIAIXZ_TEST_RUN_ID;
  run(
    directory,
    "browser",
    "npm",
    [
      "exec",
      "--",
      "playwright",
      "test",
      "tests/e2e/shared/shell/shell-ui.spec.ts",
      "tests/e2e/shared/shell/responsive-ui.spec.ts",
      "--project=ui-desktop-1440",
      "--project=ui-mobile-390",
      "--workers=2",
    ],
    {
      cwd,
      env: {
        ...env,
        MIAIXZ_TEST_MANAGED: "1",
        MIAIXZ_TEST_PORT: String(await loopbackPort()),
        MIAIXZ_TEST_PROTOCOL: "http",
      },
    },
  );
  report.result = "passed";
} catch (error) {
  report.error = error instanceof Error ? error.message : String(error);
  throw error;
} finally {
  try {
    writeFileSync(join(directory, "report.json"), JSON.stringify(report, null, 2) + "\n");
    const browserArtifacts = join(cwd, "tests", ".artifacts");
    if (existsSync(browserArtifacts))
      cpSync(browserArtifacts, join(directory, "browser-artifacts"), { recursive: true });
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}
