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
 * Generates three deterministic projections from validated catalogs and release history.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { format, resolveConfig } from "prettier";
import { parseXml, parseGlif, parsePlist, secureSourcePath } from "../fonts/read-font-source.mjs";
import {
  assetsRoot,
  loadIconSource,
  packageRoot,
  releaseCatalogs,
  resolveAliases,
} from "../source.mjs";
const header =
  '/*\n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n ~                                                                           ~\n ~ Copyright (c) 2015-2026 miaixz.org and other contributors.                ~\n ~                                                                           ~\n ~ Licensed under the Apache License, Version 2.0 (the "License");           ~\n ~ you may not use this file except in compliance with the License.          ~\n ~ You may obtain a copy of the License at                                   ~\n ~                                                                           ~\n ~      https://www.apache.org/licenses/LICENSE-2.0                          ~\n ~                                                                           ~\n ~ Unless required by applicable law or agreed to in writing, software       ~\n ~ distributed under the License is distributed on an "AS IS" BASIS,         ~\n ~ WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.  ~\n ~ See the License for the specific language governing permissions and       ~\n ~ limitations under the License.                                            ~\n ~                                                                           ~\n ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~\n*/';
/**
 * Serializes one generated literal deterministically.
 * @param {unknown} value JSON-serializable design or directory value.
 * @returns {string} JSON literal text with two-space indentation.
 */
const literal = (value) => JSON.stringify(value, null, 2);

/**
 * Produces all three modules without reading or writing generated files.
 * @param {{assetsRoot?:string}} options Strict JSON source root.
 * @returns {Promise<Record<string,string>>} Filename to canonical TypeScript content.
 */
export async function generateIcons(options = {}) {
  const source = await loadIconSource(options);
  const aliases =
    resolve(options.assetsRoot ?? assetsRoot) === assetsRoot
      ? resolveAliases(source.icons, releaseCatalogs())
      : {};
  /**
   * loadIconSource verifies a gapless codepoint sequence across all shards.
   */
  const names = source.icons.map((icon) => icon.name);
  const mirrored = source.icons.flatMap((icon, index) => (icon.rtl === "mirror" ? [index] : []));
  const icons = `/**
 * Canonical names in validated codepoint order.
 */
const names = ${literal(names)} as const;
/**
 * Names retained by the public API, separate from the canonical inventory.
 */
export const ICON_ALIASES = Object.freeze(${literal(aliases)} as const satisfies Record<string,(typeof names)[number]>);
/**
 * Accepted icon names, including published spellings.
 */
export type IconName = (typeof names)[number] | keyof typeof ICON_ALIASES;
/**
 * Expand the ordered names and sparse mirror indices once per module instance.
 *
 * @returns Frozen codepoint and RTL tuples indexed by canonical name.
 */
function buildMapping() {
  const mirrored: readonly number[] = ${literal(mirrored)};
  const result = {} as Record<(typeof names)[number], readonly [number, 0 | 1]>;
  let next = 0;
  for (const [index, name] of names.entries()) {
    const mirror = mirrored[next] === index;
    if (mirror) next++;
    result[name] = Object.freeze([${source.icons[0].codepoint} + index, mirror ? 1 : 0] as const);
  }
  return Object.freeze(result);
}
/**
 * Immutable name-to-codepoint and RTL tuples.
 */
export const ICON_NAMES = buildMapping();
`;
  const metadata =
    '/**\n * Defines the public icon directory names and categories.\n */\nimport type { IconName } from "./icons.js";\n' +
    "/**\n * Category identifiers declared by the canonical icon manifest.\n */\nexport type IconCategory = " +
    source.categories.map(literal).join(" | ") +
    ";\n" +
    "/**\n * Public catalog projection containing only an icon's canonical name and category.\n */\nexport interface IconCatalogEntry {\n /**\n * Canonical name accepted by the Icon component.\n */\n readonly name: IconName;\n /**\n * Manifest category used for browsing and filtering.\n */\n readonly category: IconCategory;\n}\n" +
    "const entries: readonly IconCatalogEntry[] = " +
    "[\n" +
    source.icons
      .map(({ name, category }) => literal({ name, category }) + " as IconCatalogEntry")
      .join(",\n") +
    "\n];\n" +
    "/**\n * Immutable public icon directory.\n */\nexport const ICON_CATALOG: readonly Readonly<IconCatalogEntry>[] = Object.freeze(entries.map((entry) => Object.freeze(entry)));\n";
  const axes = Object.fromEntries(
    Object.values(source.design.axes).map(({ tag, minimum, default: defaultValue, maximum }) => [
      tag,
      { minimum, default: defaultValue, maximum },
    ]),
  );
  /**
   * Serializes a two-level design object with frozen entries and literal keys.
   * @param {object} value Axis bounds or semantic size records from design.json.
   * @returns {string} TypeScript expression freezing the object and each entry.
   */
  const freezeObject = (value) =>
    "Object.freeze({" +
    Object.entries(value)
      .map(([key, v]) => JSON.stringify(key) + ": Object.freeze(" + literal(v) + ")")
      .join(",") +
    "} as const)";
  const design =
    "/**\n * Shared font family.\n */\nexport const FONT_FAMILY = " +
    literal(source.design.font.familyName) +
    ";\n" +
    "/**\n * Shared variable-font axis bounds.\n */\nexport const ICON_AXES = " +
    freezeObject(axes) +
    (source.design.appearance
      ? ";\n/**\n * Shared rendering defaults for compiled glyphs.\n */\nexport const ICON_APPEARANCE = Object.freeze(" +
        literal(source.design.appearance) +
        " as const)"
      : "") +
    ";\n" +
    "/**\n * Shared semantic size tokens.\n */\nexport const ICON_SIZES = " +
    freezeObject(source.design.sizes) +
    ";\n" +
    "/**\n * Semantic size token derived from the generated size records.\n */\nexport type IconSize = keyof typeof ICON_SIZES;\n";
  const output = {};
  for (const [filename, text] of Object.entries({
    "icons.ts": icons,
    "metadata.ts": metadata,
    "design.ts": design,
  })) {
    const filepath = resolve(packageRoot, "src/values", filename);
    const config = { ...(await resolveConfig(filepath)), filepath };
    output[filename] = await format(await format(header + "\n\n" + text, config), config);
  }
  return output;
}

/**
 * Writes or compares the same computed module bytes.
 * @param {{mode:"write"|"check",assetsRoot?:string,outputRoot?:string}} options Mode and optional isolated roots.
 * @returns {Promise<void>} Completion.
 */
export async function processGeneratedIcons({
  mode,
  assetsRoot,
  outputRoot = resolve(packageRoot, "src/values"),
}) {
  if (!["write", "check"].includes(mode)) throw new Error("Expected write or check mode.");
  const generated = await generateIcons(assetsRoot === undefined ? {} : { assetsRoot });
  if (mode === "write") await mkdir(outputRoot, { recursive: true });
  for (const [filename, text] of Object.entries(generated)) {
    const path = resolve(outputRoot, filename);
    if (mode === "write") await writeFile(path, text);
    else if ((await readFile(path, "utf8")) !== text)
      throw new Error(filename + " is stale; run icons:generate.");
  }
}
/**
 * Reconcile UFO indexes only on explicit membership changes. Inspect every
 * master before writing, preserving plist headers, unrelated keys and filenames.
 * @param {{root?:string,write?:boolean}} options Source directory and opt-in write.
 * @returns {Promise<string[]>} Changed index paths.
 */
export async function syncIndexes({ root = assetsRoot, write = false } = {}) {
  const { icons } = await loadIconSource({ assetsRoot: root });
  const expected = new Map([
    [".notdef", []],
    ...icons.map((i) => ["miaixz." + i.name, [i.codepoint]]),
  ]);
  const order = [...expected.keys()];
  const updates = new Map();
  const file = async (path) => readFile(await secureSourcePath(root, path), "utf8");
  const space = parseXml(await file("fonts/miaixz-icons.designspace"));
  const masters =
    space.children.find((n) => n.name === "sources")?.children.map((n) => n.attributes.filename) ??
    [];
  if (masters.length !== 6 || new Set(masters).size !== masters.length)
    throw new Error("Expected six different masters.");
  for (const master of masters) {
    const base = "fonts/" + master + "/",
      paths = new Map();
    const dir = await secureSourcePath(root, base + "glyphs/contents.plist");
    for (const filename of (await readdir(dirname(dir)))
      .filter((x) => x.endsWith(".glif"))
      .sort()) {
      if (!/^[\w.-]+\.glif$/u.test(filename)) throw new Error("Unsafe glyph filename " + filename);
      const glyph = parseGlif(await file(base + "glyphs/" + filename), filename);
      if (
        paths.has(glyph.glyphName) ||
        JSON.stringify(expected.get(glyph.glyphName)) !== JSON.stringify(glyph.codepoints)
      )
        throw new Error("Incorrect glyph identity: " + filename);
      paths.set(glyph.glyphName, filename);
    }
    if (paths.size !== expected.size) throw new Error("Missing glyph in " + master);
    const lib = base + "lib.plist",
      contents = base + "glyphs/contents.plist";
    const contentText = await file(contents),
      libText = await file(lib);
    const index = parsePlist(contentText);
    if (Object.keys(index).length !== paths.size || [...paths].some(([k, v]) => index[k] !== v)) {
      const dict = parseXml(contentText).children[0];
      if (dict.name !== "dict") throw new Error("Invalid glyph index.");
      const lines = [...paths.keys()]
        .sort()
        .map((k) => "  <key>" + k + "</key>\n  <string>" + paths.get(k) + "</string>");
      updates.set(
        contents,
        contentText.slice(0, dict.start) +
          "<dict>\n" +
          lines.join("\n") +
          "\n</dict>" +
          contentText.slice(dict.end),
      );
    }
    if (JSON.stringify(parsePlist(libText)["public.glyphOrder"]) !== JSON.stringify(order)) {
      const nodes = parseXml(libText).children[0].children;
      const i = nodes.findIndex((n) => n.name === "key" && n.text === "public.glyphOrder");
      if (i < 0 || nodes[i + 1]?.name !== "array") throw new Error("Missing glyph order.");
      const array = nodes[i + 1];
      updates.set(
        lib,
        libText.slice(0, array.start) +
          "<array>\n" +
          order.map((name) => "    <string>" + name + "</string>").join("\n") +
          "\n  </array>" +
          libText.slice(array.end),
      );
    }
  }
  if (write)
    for (const [path, text] of updates) await writeFile(await secureSourcePath(root, path), text);
  return [...updates.keys()];
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const args = process.argv.slice(2);
  const indexes = args[1] === "--indexes" && args.pop();
  if (args.length !== 1 || !["--write", "--check"].includes(args[0]))
    throw new Error("Expected exactly --write or --check.");
  if (indexes) {
    const paths = await syncIndexes({ write: args[0] === "--write" });
    if (paths.length) console.log(paths.join("\n"));
    if (paths.length && args[0] === "--check") throw new Error("UFO indexes are stale.");
  } else await processGeneratedIcons({ mode: args[0].slice(2) });
}
