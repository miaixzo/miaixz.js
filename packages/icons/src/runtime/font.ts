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
 * Resolves every public spelling and reads glyph resources through one Suspense contract.
 */

import { ICON_ALIASES, ICON_NAMES, type IconName } from "../values/icons.js";
import { actions, pages, pageSize, type GlyphPage, type GlyphParts } from "./routes.js";
import { FONT_FAMILY, ICON_SIZES } from "../values/design.js";

/**
 * Immutable glyph record constructed from the canonical name-to-codepoint mapping.
 */
interface InternalIconRecord {
  readonly name: keyof typeof ICON_NAMES;
  readonly parts?: GlyphParts;
  readonly codepoint: number;
  readonly glyph: string;
  readonly rtl: "none" | "mirror";
}

/**
 * A failed read remains stable until an explicit preload retries that page.
 */
type Resource<T> =
  | { status: "pending"; promise: Promise<void> }
  | { status: "resolved"; value: T }
  | { status: "failed"; error: unknown };
const fontKey = "font";
type ResourceKey = number | typeof fontKey;
let cache: Partial<Record<ResourceKey, Resource<GlyphPage | undefined>>> = {};

/**
 * Locates resources by the stable codepoint, even for historical aliases.
 * @param codepoint - Assigned private-use codepoint.
 * @returns Action index, page number and offset in that page.
 */
function address(codepoint: number) {
  const action = codepoint - firstTuple![0];
  return { action, page: Math.floor(action / pageSize), offset: action % pageSize };
}

/**
 * Shares pending work and records rejected loads before Suspense retries.
 * @param key - Shared font or glyph page key.
 * @param fetch - Loads the requested resource once.
 * @param retry - Permit retrying a rejected request.
 * @returns Shared load promise.
 */
function load(
  key: ResourceKey,
  fetch: () => Promise<GlyphPage | undefined>,
  retry = false,
): Promise<void> {
  const current = cache[key];
  if (current?.status === "resolved") return Promise.resolve();
  if (current?.status === "pending") return current.promise;
  if (current?.status === "failed" && !retry) return Promise.reject(current.error);
  const promise = fetch()
    .then((value) => {
      cache[key] = { status: "resolved", value };
    })
    .catch((error: unknown) => {
      cache[key] = { status: "failed", error };
      throw error;
    });
  cache[key] = { status: "pending", promise };
  return promise;
}

const firstTuple = Object.values(ICON_NAMES)[0];
if (firstTuple === undefined) throw new Error("[miaixz] Icon font contains no glyphs.");
const representativeGlyph = String.fromCodePoint(firstTuple[0]);

/**
 * Returns whether a string is one of the generated stable font-backed names.
 *
 * @param value - Candidate public name.
 * @returns Whether the name is font-backed.
 */
export function isIconName(value: string): value is IconName {
  return (
    typeof value === "string" &&
    (Object.hasOwn(ICON_NAMES, value) || Object.hasOwn(ICON_ALIASES, value))
  );
}

/**
 * Validates a public spelling and resolves it to the canonical icon name.
 *
 * @param value - Candidate name.
 * @returns Valid public name.
 * @throws TypeError when the name is absent from the generated mapping.
 */
export function parseIconName(value: string): keyof typeof ICON_NAMES {
  if (!isIconName(value)) throw new TypeError(`[miaixz] Unknown icon name "${value}".`);
  return Object.hasOwn(ICON_ALIASES, value)
    ? ICON_ALIASES[value as keyof typeof ICON_ALIASES]
    : (value as keyof typeof ICON_NAMES);
}

/**
 * Resolves the immutable font record for one public name.
 *
 * @param name - Font-backed icon name.
 * @returns Immutable codepoint and direction metadata.
 */
function resolveIcon(name: IconName): Readonly<InternalIconRecord> {
  if (!isIconName(name)) throw new TypeError(`[miaixz] Missing font record for "${name}".`);
  const canonical = parseIconName(name);
  const [codepoint, rtlFlag] = ICON_NAMES[canonical];
  return Object.freeze({
    name: canonical,
    codepoint,
    glyph: String.fromCodePoint(codepoint),
    rtl: rtlFlag === 1 ? "mirror" : "none",
  });
}

/**
 * Loads the complete icon font. Concurrent requests share one promise.
 *
 * @param glyph - Representative glyph from the complete font.
 * @returns Promise completed when the browser font is available.
 */
function loadIconFont(glyph = representativeGlyph): Promise<void> {
  if (typeof document === "undefined" || document.fonts === undefined) return Promise.resolve();
  return load(fontKey, async () => {
    const faces = await document.fonts.load(
      `${String(ICON_SIZES.inline.pixels)}px ${JSON.stringify(FONT_FAMILY)}`,
      glyph,
    );
    if (!faces.length) throw new Error("[miaixz] Unable to load the icon font.");
    return undefined;
  });
}

/**
 * Returns the reviewed movement in the same order as the published glyphs.
 * @param name - Canonical name or published spelling.
 * @returns Gesture identifier.
 */
export function iconAction(name: IconName): string {
  return actions[address(resolveIcon(name).codepoint).action]!;
}

/**
 * Preloads the extended glyph data, including for a synchronous server render.
 * @param name - Canonical name or published spelling.
 * @returns Promise resolving when the containing page is ready.
 */
export function preloadIcon(name: IconName): Promise<void> {
  const record = resolveIcon(name);
  const { page: index, offset } = address(record.codepoint);
  return load(
    index,
    async () => {
      const page = (await pages[index]!()).default;
      if (!page?.[offset]) throw new Error("Missing glyph parts: " + record.name);
      return page;
    },
    true,
  );
}

/**
 * Reads the same record for both ordinary and independently painted glyphs.
 * @param name - Canonical name or published spelling.
 * @param parts - Whether the glyph needs independent parts.
 * @returns An immutable record or null after a failed request.
 */
export function readIcon(name: IconName, parts = false): Readonly<InternalIconRecord> | null {
  const record = resolveIcon(name);
  const location = parts ? address(record.codepoint) : undefined;
  const key = location?.page ?? fontKey;
  if (!parts && (typeof document === "undefined" || document.fonts === undefined)) return record;
  const current = cache[key];
  if (current?.status === "failed") return null;
  if (current?.status === "resolved") {
    if (!parts) return record;
    const data = current.value?.[location!.offset];
    return data ? Object.freeze({ ...record, parts: data }) : null;
  }
  const pending = current?.promise ?? (parts ? preloadIcon(name) : loadIconFont(record.glyph));
  throw pending.catch(() => undefined);
}

/**
 * Reports the resource failure without running callbacks while rendering.
 * @param name - Canonical name or published spelling.
 * @param parts - Whether the glyph needs independent parts.
 * @returns Reason for the failed read.
 */
export function iconFailure(name: IconName, parts: boolean): unknown {
  const key = parts ? address(resolveIcon(name).codepoint).page : fontKey;
  const state = cache[key];
  return state?.status === "failed" ? state.error : new Error("Missing glyph parts: " + name);
}

/**
 * Preloads the single font shared by all weights and optical sizes.
 * @returns Promise resolving when the font is ready.
 */
export function preloadIconFont(): Promise<void> {
  return loadIconFont();
}

/**
 * Resets resources between isolated browser tests.
 */
export function resetIconFontLoads(): void {
  cache = {};
}
