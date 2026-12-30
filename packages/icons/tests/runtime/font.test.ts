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
 * Verifies canonical lookup and the single-font loading state.
 */

import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";

import { isIconName, parseIconName, preloadIconFont } from "../../src/runtime/index.js";
import { readIcon, resetIconFontLoads } from "../../src/runtime/font.js";
import { FONT_FAMILY, ICON_SIZES } from "../../src/values/design.js";
import { ICON_NAMES } from "../../src/values/icons.js";

afterEach(() => {
  resetIconFontLoads();
  Reflect.deleteProperty(document, "fonts");
});

describe("font icon runtime", () => {
  it("keeps every published name, codepoint and direction without duplicating the catalog", async () => {
    Reflect.deleteProperty(document, "fonts");
    const { releaseCatalogs } = await import(
      pathToFileURL(resolve(process.cwd(), "../../.github/scripts/modules/icons/source.mjs")).href
    );
    const releases = releaseCatalogs() as { name: string; codepoint: number; rtl: string }[][];
    const byCode = new Map(Object.entries(ICON_NAMES).map(([name, [code]]) => [code, name]));
    expect(releases.length).toBeGreaterThan(0);
    const seen = new Set<string>();
    for (const release of releases)
      for (const { name, codepoint, rtl } of release) {
        if (seen.has(name)) continue;
        seen.add(name);
        expect(isIconName(name)).toBe(true);
        expect(parseIconName(name)).toBe(byCode.get(codepoint));
        expect(readIcon(parseIconName(name))).toMatchObject({ codepoint, rtl });
      }
    expect(readIcon("align-center-horizontal")!.glyph).toBe(readIcon("align-h-center")!.glyph);
  });
  it("constructs frozen glyph and direction records on demand", () => {
    Reflect.deleteProperty(document, "fonts");
    for (const name of ["search", "arrow-left"] as const) {
      const [codepoint, rtlFlag] = ICON_NAMES[name];
      const record = readIcon(name);
      expect(record).toEqual({
        name,
        codepoint,
        glyph: String.fromCodePoint(codepoint),
        rtl: rtlFlag === 1 ? "mirror" : "none",
      });
      expect(Object.isFrozen(record)).toBe(true);
      expect(readIcon(name)).not.toBe(record);
    }
  });
  it("controls rejected font-loading requests without retrying", async () => {
    const error = new Error("network unavailable");
    const load = vi.fn(async () => {
      throw error;
    });
    Object.defineProperty(document, "fonts", { configurable: true, value: { load } });
    await expect(preloadIconFont()).rejects.toBe(error);
    expect(readIcon("search")).toBeNull();
    await expect(preloadIconFont()).rejects.toBe(error);
    expect(load).toHaveBeenCalledTimes(1);
  });
  it("validates canonical names without exposing records", () => {
    expect(isIconName("search")).toBe(true);
    expect(isIconName("not-a-real-icon")).toBe(false);
    expect(parseIconName("search")).toBe("search");
    expect(() => parseIconName("not-a-real-icon")).toThrow("Unknown icon name");
  });

  it("deduplicates public font preload requests", async () => {
    const load = vi.fn(async () => [Object.freeze({})] as FontFace[]);
    Object.defineProperty(document, "fonts", { configurable: true, value: { load } });
    await Promise.all(Array.from({ length: 100 }, () => preloadIconFont()));
    expect(load).toHaveBeenCalledTimes(1);
    expect(load).toHaveBeenCalledWith(
      `${String(ICON_SIZES.inline.pixels)}px ${JSON.stringify(FONT_FAMILY)}`,
      String.fromCodePoint(Object.values(ICON_NAMES)[0]![0]),
    );
  });

  it("resolves immediately during SSR-like execution", async () => {
    Reflect.deleteProperty(document, "fonts");
    await expect(preloadIconFont()).resolves.toBeUndefined();
    expect(readIcon("help")).toEqual(expect.objectContaining({ name: "help" }));
  });

  it("suspends once and returns the internal record after loading", async () => {
    const load = vi.fn(async () => [Object.freeze({})] as FontFace[]);
    Object.defineProperty(document, "fonts", { configurable: true, value: { load } });
    let pending: unknown;
    try {
      readIcon("help");
    } catch (error: unknown) {
      pending = error;
    }
    expect(pending).toBeInstanceOf(Promise);
    await (pending as Promise<void>);
    expect(readIcon("help")).toEqual(expect.objectContaining({ name: "help" }));
  });

  it("retains a controlled failed state", async () => {
    const load = vi.fn(async () => [] as FontFace[]);
    Object.defineProperty(document, "fonts", { configurable: true, value: { load } });
    await expect(preloadIconFont()).rejects.toThrow("Unable to load the icon font");
    expect(readIcon("accessibility")).toBeNull();
    await expect(preloadIconFont()).rejects.toThrow("Unable to load the icon font");
    expect(load).toHaveBeenCalledTimes(1);
  });
});

it("uses the same address for actions, preload, aliases and reads with a different page capacity", async () => {
  const names = Object.keys(ICON_NAMES) as (keyof typeof ICON_NAMES)[];
  const capacity = 3;
  const loaders = Array.from({ length: Math.ceil(names.length / capacity) }, (_, i) =>
    vi.fn(async () => ({
      default: names.slice(i * capacity, (i + 1) * capacity).map((n) => [[n], { groups: [] }]),
    })),
  );
  vi.resetModules();
  vi.doMock("../../src/runtime/routes.js", () => ({
    pageSize: capacity,
    actions: names,
    pages: loaders,
  }));
  try {
    const api = await import("../../src/runtime/font.js");
    for (const name of [
      names[0]!,
      names[2]!,
      names[3]!,
      names[255]!,
      names[256]!,
      names.at(-1)!,
      "align-center-horizontal",
    ] as const) {
      const canonical = parseIconName(name);
      await api.preloadIcon(name);
      expect(api.iconAction(name)).toBe(canonical);
      expect(api.readIcon(name, true)?.parts?.[0][0]).toBe(canonical);
    }
    expect(loaders[0]).toHaveBeenCalledTimes(1);
  } finally {
    vi.doUnmock("../../src/runtime/routes.js");
    vi.resetModules();
  }
});
