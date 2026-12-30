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
 * Loads canonical icon data without generated modules or persistent audit records.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { readFile, readdir, realpath, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { relative, resolve, sep } from "node:path";
import {
  readRepositoryVersion,
  loadWorkspaceRepository,
  repositoryRoot as sharedRepositoryRoot,
  requireWorkspace,
} from "../../miaixz.mjs";
import { validateDesignGeometry } from "./fonts/font-geometry.mjs";

/**
 * Absolute repository root derived from this module's location.
 */
export const repositoryRoot = sharedRepositoryRoot;
/**
 * Absolute path to the icons workspace package.
 */
export const packageRoot = requireWorkspace(
  "@miaixz/icons",
  loadWorkspaceRepository(repositoryRoot),
).rootPath;
/**
 * Default root of canonical icon JSON and font-source assets.
 */
export const assetsRoot = resolve(packageRoot, "src/assets");
/**
 * Default directory containing Designspace and UFO font sources.
 */
export const fontsRoot = resolve(assetsRoot, "fonts");
/**
 * First assignable codepoint in Supplementary Private Use Area-A.
 */
export const FIRST_CODEPOINT = 0xf0000;
/**
 * Last assignable codepoint before the plane's two noncharacters.
 */
export const MAX_CODEPOINT = 0xffffd;

/**
 * Measures the published name-to-codepoint table covered by the existing runtimeBytes budget.
 * The separately exported metadata catalog is not part of this table's raw-byte budget.
 * @param {string} distRoot Actual icon package distribution directory.
 * @returns {Promise<{path:string,bytes:number}>} Exact uncompressed table bytes.
 */
export async function measureIconRuntime(distRoot) {
  const path = "values/icons.js",
    bytes = (await stat(resolve(distRoot, path))).size;
  if (bytes <= 0) throw new Error("Published icon runtime table is empty.");
  return { path, bytes };
}

const requirePackage = createRequire(resolve(packageRoot, "package.json"));
const Ajv2020 = requirePackage("ajv/dist/2020").default;
/**
 * Keep required keys in schema order and append optional keys in ASCII order.
 * Ordering must never filter unrecognized inputs or reorder arrays.
 * @param {any} value Parsed source value.
 * @param {any} rule Local schema fragment.
 * @param {any} schema Source schema with local definitions.
 * @returns {any} Lossless canonical value.
 */
function orderedValue(value, rule, schema) {
  if (value === null || typeof value !== "object") return value;
  const resolved = rule?.$ref ? schema.$defs[rule.$ref.split("/").at(-1)] : rule;
  if (Array.isArray(value)) return value.map((item) => orderedValue(item, resolved?.items, schema));
  const keys = new Set([...(resolved?.required ?? []), ...Object.keys(value).sort()]);
  return Object.fromEntries(
    [...keys]
      .filter((key) => Object.hasOwn(value, key))
      .map((key) => [key, orderedValue(value[key], resolved?.properties?.[key], schema)]),
  );
}

/**
 * Formats an input document using the same schema that validated it.
 * @param {any} value Parsed document.
 * @param {"schema"|"manifest"|"shard"|"design"} kind Document kind.
 * @param {object} schema Optional isolated schema.
 * @returns {string} Canonical UTF-8/LF text.
 */
export function canonicalJson(
  value,
  kind,
  schema = JSON.parse(readFileSync(resolve(assetsRoot, "schema.json"), "utf8")),
) {
  const rule = kind === "schema" ? null : schema.$defs[kind];
  if (rule === undefined) throw new Error("Unknown JSON document kind: " + kind);
  return JSON.stringify(orderedValue(value, rule, schema), null, 2) + "\n";
}

/**
 * Derives the legal shard window.
 * @param {number} codepoint Legal PUA codepoint.
 * @returns {string} Asset-relative shard path.
 */
export function shardPathFor(codepoint) {
  if (!Number.isInteger(codepoint) || codepoint < FIRST_CODEPOINT || codepoint > MAX_CODEPOINT)
    throw new Error("Invalid icon codepoint.");
  const start = FIRST_CODEPOINT + Math.floor((codepoint - FIRST_CODEPOINT) / 256) * 256;
  return (
    "icons/" +
    start.toString(16) +
    "-" +
    Math.min(start + 255, MAX_CODEPOINT).toString(16) +
    ".json"
  );
}
/**
 * Rejects a failed JSON source invariant.
 * @param {unknown} condition Invariant that must hold.
 * @param {string} message Failure diagnostic.
 * @returns {void} Returns normally when the invariant holds; otherwise throws.
 */
function requireCondition(condition, message) {
  if (!condition) throw new Error(message);
}

/**
 * Reads one JSON file within the real source root.
 * @param {string} root Permitted source root.
 * @param {string} pathname Root-relative JSON document path.
 * @returns {Promise<{value:unknown,text:string}>} Parsed JSON and its original UTF-8 text.
 */
async function readDocument(root, pathname) {
  const file = resolve(root, pathname),
    real = await realpath(file),
    realRoot = await realpath(root);
  requireCondition(real.startsWith(realRoot + sep), pathname + " escapes assetsRoot.");
  const text = await readFile(file, "utf8");
  return { value: JSON.parse(text), text };
}

/**
 * Reads the shared structural projection before optional assignment checks.
 * @param {{assetsRoot?:string}} options Optional canonical JSON source root.
 * @param {boolean} strict Whether to enforce final codepoint and shard assignments.
 * @returns {Promise<object>} Validated design, manifest, categories, and ordered icon records.
 */
async function readProjection(options, strict) {
  if (
    !options ||
    typeof options !== "object" ||
    Array.isArray(options) ||
    Reflect.ownKeys(options).some((k) => k !== "assetsRoot")
  )
    throw new TypeError("Only assetsRoot is a supported source option.");
  const root = resolve(options.assetsRoot ?? assetsRoot);
  const documents = await Promise.all(
    ["schema.json", "icons.json", "design.json"].map((p) => readDocument(root, p)),
  );
  const [schema, manifest, design] = documents.map((d) => d.value);
  const ajv = new Ajv2020({ strict: true, allErrors: true });
  ajv.addSchema(schema);
  /**
   * Checks a JSON document against the selected canonical schema definition.
   *
   * @param kind - Schema definition key such as manifest, design, or shard.
   * @param value - Parsed JSON document being validated.
   * @param label - Source filename used in validation diagnostics.
   * @returns No return value; invalid data or a missing schema definition throws.
   */
  const validate = (kind, value, label) => {
    const fn = ajv.getSchema(schema.$id + "#/$defs/" + kind);
    requireCondition(fn, "Missing schema definition: " + kind);
    if (!fn(value)) throw new Error(label + ": " + ajv.errorsText(fn.errors, { separator: "; " }));
  };
  validate("manifest", manifest, "icons.json");
  validate("design", design, "design.json");
  for (const [i, kind] of ["schema", "manifest", "design"].entries())
    requireCondition(
      documents[i].text === canonicalJson(documents[i].value, kind, schema),
      ["schema.json", "icons.json", "design.json"][i] + " is not canonical JSON.",
    );
  const categories = manifest.categories.map((c) => c.id);
  requireCondition(new Set(categories).size === categories.length, "Duplicate category IDs.");
  requireCondition(
    JSON.stringify(categories) === JSON.stringify([...categories].sort()),
    "Category IDs must use ASCII order.",
  );
  requireCondition(
    manifest.categories.every((c) => c.description.trim().length > 0),
    "Empty category description.",
  );
  for (const axis of Object.values(design.axes))
    requireCondition(
      axis.minimum <= axis.default && axis.default <= axis.maximum,
      "Invalid axis interval/default.",
    );
  for (const [name, size] of Object.entries(design.sizes))
    requireCondition(
      size.opticalSize >= design.axes.opticalSize.minimum &&
        size.opticalSize <= design.axes.opticalSize.maximum,
      name + " opticalSize is outside opsz.",
    );
  validateDesignGeometry(design);
  const disk = (await readdir(resolve(root, "icons"))).map((p) => "icons/" + p).sort();
  requireCondition(
    JSON.stringify(disk) === JSON.stringify([...manifest.shards].sort()),
    "Manifest and disk shard sets differ.",
  );
  const icons = [],
    shardValues = [];
  for (const pathname of manifest.shards) {
    const doc = await readDocument(root, pathname);
    validate("shard", doc.value, pathname);
    requireCondition(
      doc.text === canonicalJson(doc.value, "shard", schema),
      pathname + " is not canonical JSON.",
    );
    icons.push(...doc.value.icons);
    shardValues.push(doc.value.icons);
  }
  requireCondition(icons.length > 0, "Icon source must not be empty.");
  requireCondition(
    new Set(icons.map((i) => i.name)).size === icons.length,
    "Duplicate icon names.",
  );
  for (const icon of icons)
    requireCondition(
      categories.includes(icon.category),
      icon.name + " references an unknown category.",
    );
  for (const id of categories)
    requireCondition(
      icons.some((i) => i.category === id),
      "Unused category: " + id,
    );
  for (const icon of icons) {
    if (root === assetsRoot || icon.action || icon.motion || icon.paint) {
      requireCondition(icon.action && icon.motion, icon.name + " requires an action and movement.");
      if (typeof icon.motion === "number")
        requireCondition(
          Object.hasOwn(design.directions ?? {}, icon.action),
          "Missing direction: " + icon.name,
        );
      else
        for (const move of [icon.motion].flat()) {
          requireCondition(
            ["x", "y", "angle", "sx", "sy", "scale", "fade", "level", "sweep"].some((k) =>
              Object.hasOwn(move, k),
            ),
            icon.name + " requires an effective movement.",
          );
          requireCondition(
            !(move.scale && (move.sx || move.sy)) &&
              move.sx !== 0 &&
              move.sy !== 0 &&
              move.scale !== 0,
            icon.name + " has conflicting scales.",
          );
        }
    }
  }
  if (strict) {
    for (const [index, icon] of icons.entries())
      requireCondition(
        icon.codepoint === FIRST_CODEPOINT + index,
        "Invalid continuous codepoint: " + icon.name,
      );
    const expectedPaths = [...new Set(icons.map((i) => shardPathFor(i.codepoint)))];
    requireCondition(
      JSON.stringify(expectedPaths) === JSON.stringify(manifest.shards),
      "Invalid ordered shard windows.",
    );
    for (const [index, records] of shardValues.entries()) {
      requireCondition(records.length > 0 && records.length <= 256, "Empty or oversized shard.");
      requireCondition(
        records.every((i) => shardPathFor(i.codepoint) === manifest.shards[index]),
        "Record is outside declared shard.",
      );
      if (index < shardValues.length - 1)
        requireCondition(records.length === 256, "Non-final shard is not full.");
    }
  }
  return Object.freeze({
    manifest,
    design,
    icons: Object.freeze(icons.map((i) => Object.freeze(i))),
    categories: Object.freeze(categories),
    shardPaths: Object.freeze([...manifest.shards]),
  });
}

/**
 * Validates final JSON and dynamic mapping.
 * @param {{assetsRoot?:string}} options JSON root only.
 * @returns {Promise<any>} Validated JSON projection.
 */
export function loadIconSource(options = {}) {
  return readProjection(options, true);
}

/**
 * Reads final field shapes before repairing stale mappings.
 * @param {{assetsRoot?:string}} options JSON root only.
 * @returns {Promise<any>} Structural JSON projection.
 */
export function readIconRecords(options = {}) {
  return readProjection(options, false);
}

/**
 * Merges sorted unique codepoints into exact CSS ranges.
 * @param {readonly {codepoint:number}[]} icons Icon records.
 * @returns {string} Uppercase merged Unicode ranges.
 */
export function unicodeRangeFor(icons) {
  const points = [...new Set(icons.map((i) => i.codepoint))].sort((a, b) => a - b);
  requireCondition(points.length > 0, "Cannot derive an empty Unicode range.");
  for (const p of points)
    requireCondition(
      Number.isInteger(p) && p >= FIRST_CODEPOINT && p <= MAX_CODEPOINT,
      "Invalid Unicode-range codepoint.",
    );
  const ranges = [];
  let start = points[0],
    end = start;
  /**
   * Appends the current contiguous codepoint interval to the CSS unicode-range output.
   *
   * @returns New number of emitted intervals.
   */
  const emit = () =>
    ranges.push(
      "U+" +
        start.toString(16).toUpperCase() +
        (start === end ? "" : "-" + end.toString(16).toUpperCase()),
    );
  for (const p of points.slice(1)) {
    if (p === end + 1) end = p;
    else {
      emit();
      start = end = p;
    }
  }
  emit();
  return ranges.join(", ");
}

/**
 * Resolves the union of published names by their original codepoints.
 * @param {object[]} icons Current validated records.
 * @param {object[][]} releases Historical catalogs from verified releases.
 * @returns {object} Direct alias targets, independent of tag enumeration order.
 */
export function resolveAliases(icons, releases) {
  if (!releases.length) throw new Error("No published icon history.");
  const current = new Map(icons.map((i) => [i.codepoint, i]));
  const names = new Set(icons.map((i) => i.name));
  const history = new Map();
  for (const release of releases) {
    const codes = new Set(),
      seen = new Set();
    if (!release.length) throw new Error("Empty historical icon catalog.");
    for (const { name, codepoint, rtl } of release) {
      const icon = current.get(codepoint);
      if (
        !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u.test(name) ||
        !icon ||
        icon.rtl !== rtl ||
        seen.has(name) ||
        codes.has(codepoint) ||
        (history.has(name) && history.get(name) !== codepoint) ||
        (icon.name !== name && names.has(name))
      )
        throw new Error("Published identity conflict: " + name + " at " + codepoint);
      history.set(name, codepoint);
      codes.add(codepoint);
      seen.add(name);
    }
  }
  return Object.fromEntries(
    [...history.keys()].sort().flatMap((name) => {
      const target = current.get(history.get(name)).name;
      return name === target ? [] : [[name, target]];
    }),
  );
}

/**
 * Reject incomplete checkouts using the repository's release commits as
 * independent witnesses. Never fetch history or execute historical code.
 * @param {string[]} tags Locally available release tags.
 * @param {string[]} expected Release markers on the checked-out branch.
 * @param {boolean} shallow Whether Git history was truncated.
 * @returns {void} Throws when release history cannot be verified.
 */
export function verifyReleaseHistory(tags, expected, shallow) {
  if (shallow || !tags.length) throw new Error("Full Git history with release tags is required.");
  const missing = expected.filter((tag) => !tags.includes(tag));
  if (missing.length) throw new Error("Missing release tags: " + missing.join(", "));
}

/**
 * Reads immutable Git blobs in request order. Git reports byte lengths, not UTF-16 offsets.
 * Only the package manifest may be absent on tags predating the icon workspace.
 *
 * @param {string[]} keys Commit-qualified paths validated by the catalog reader.
 * @param {boolean} [optional] Allow a missing package manifest.
 * @returns {(string | undefined)[]} UTF-8 contents with one result per input.
 */
function readReleaseBlobs(keys, optional = false) {
  const results = [];
  const limit = 8 * 1024 * 1024;
  const batchSize = 64;
  for (let start = 0; start < keys.length; start += batchSize) {
    const batch = keys.slice(start, start + batchSize);
    const output = execFileSync("git", ["cat-file", "--batch"], {
      cwd: repositoryRoot,
      input: batch.join("\n") + "\n",
      maxBuffer: (limit + 128) * batch.length,
    });
    let offset = 0;
    for (const key of batch) {
      const newline = output.indexOf(10, offset);
      requireCondition(newline !== -1, "Missing Git object header: " + key);
      const header = output.toString("utf8", offset, newline);
      offset = newline + 1;
      if (optional && header === key + " missing") {
        results.push(undefined);
        continue;
      }
      const match = /^[a-f0-9]+ blob ([0-9]+)$/u.exec(header);
      requireCondition(match && Number(match[1]) <= limit, "Invalid release blob: " + key);
      const end = offset + Number(match[1]);
      requireCondition(output[end] === 10, "Truncated release blob: " + key);
      results.push(output.toString("utf8", offset, end));
      offset = end + 1;
    }
    requireCondition(offset === output.length, "Unexpected Git batch output.");
  }
  return results;
}

/**
 * Read historical catalog JSON directly from immutable Git objects.
 * Only mapping generation and compatibility tests need this projection.
 * @returns {object[][]} Historical records by release, oldest first.
 */
export function releaseCatalogs() {
  const git = (...args) =>
    execFileSync("git", args, {
      cwd: repositoryRoot,
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
    }).trim();
  const version = readRepositoryVersion(repositoryRoot);
  const earlier = (tag) =>
    /^\d+\.\d+\.\d+$/u.test(tag) && tag.localeCompare(version, "en", { numeric: true }) < 0;
  const tags = git("tag", "--list", "--sort=version:refname").split("\n").filter(earlier);
  const expected = git("log", "--format=%s", "--", "VERSION")
    .split("\n")
    .filter((s) => s.startsWith(":bookmark: "))
    .map((s) => s.slice(11))
    .filter(earlier);
  verifyReleaseHistory(tags, expected, git("rev-parse", "--is-shallow-repository") === "true");
  const root = relative(repositoryRoot, packageRoot).split(sep).join("/");
  const commits = git("rev-parse", ...tags.map((tag) => "refs/tags/" + tag + "^{commit}")).split(
    "\n",
  );
  requireCondition(
    commits.length === tags.length && commits.every((commit) => /^[a-f0-9]+$/u.test(commit)),
    "Invalid release commits.",
  );
  const packages = readReleaseBlobs(
    commits.map((commit) => commit + ":" + root + "/package.json"),
    true,
  );
  const releases = commits.flatMap((commit, index) => {
    if (packages[index] === undefined) return [];
    const pkg = JSON.parse(packages[index]);
    const tag = tags[index];
    if (pkg.name !== "@miaixz/icons" || pkg.version !== tag)
      throw new Error("Unverified icon release " + tag);
    return [{ tag, commit, base: commit + ":" + root + "/src/assets/" }];
  });
  const versions = readReleaseBlobs(releases.map(({ commit }) => commit + ":VERSION"));
  const manifests = readReleaseBlobs(releases.map(({ base }) => base + "icons.json"));
  return releases.map(({ tag, base }, index) => {
    if (versions[index].trim() !== tag) throw new Error("Unverified icon release " + tag);
    const { shards } = JSON.parse(manifests[index]);
    requireCondition(Array.isArray(shards) && shards.length, "Missing release shards: " + tag);
    const paths = shards.map((path) => {
      if (typeof path !== "string" || !/^icons\/[a-f0-9]+-[a-f0-9]+\.json$/u.test(path))
        throw new Error("Invalid release shard " + path);
      return base + path;
    });
    const records = readReleaseBlobs(paths).flatMap((text, shard) => {
      const { icons } = JSON.parse(text);
      if (
        !Array.isArray(icons) ||
        !icons.length ||
        icons.some((icon) => shardPathFor(icon.codepoint) !== shards[shard])
      )
        throw new Error("Invalid release shard " + shards[shard]);
      return icons;
    });
    if (records.some((item, index) => item.codepoint !== FIRST_CODEPOINT + index))
      throw new Error("Incomplete historical catalog: " + tag);
    return records;
  });
}
