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
 * Tests public Icon markup with production CSS and the actual release WOFF2 in three engines.
 * Static markup checks display only; client loading/failure behavior remains covered by runtime tests.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { devNull } from "node:os";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, type Page } from "@playwright/test";
import type { IconName } from "../src/index.js";
import { startFontTestServer, type FontTestServer } from "./assets/fonts/font-server.helper.js";

const { loadIconSource } = await import(
  pathToFileURL(resolve(process.cwd(), "../../.github/scripts/modules/icons/source.mjs")).href
);
const { PNG } = await import(pathToFileURL(createRequire(import.meta.url).resolve("pngjs")).href);
const { coverageRaster, surface, cropRaster, compareRasters } = await import(
  pathToFileURL(resolve(process.cwd(), "tests/assets/fonts/render-catalog.helper.mjs")).href
);
const source = await loadIconSource();
const { Icon, preloadIcon, iconAction } = (await import(
  pathToFileURL(resolve(process.cwd(), "dist/index.js")).href
)) as typeof import("../src/index.js");
const fontPath = "/assets/miaixz-icons.woff2";
const fontBytes = await readFile(
  resolve(process.cwd(), "dist/assets/fonts", source.design.font.outputFile),
);
const fonts = Object.freeze({ [fontPath]: new Uint8Array(fontBytes) });
const productionCss = await readFile(resolve(process.cwd(), "dist/styles.css"), "utf8");
const family = source.design.font.familyName;
const pilots: IconName[] = [
  "layout-dashboard",
  "folder",
  "building",
  "shield-check",
  "workflow",
  "scroll-text",
  "server-cog",
  "settings",
  "loader",
  "star-half",
  "command",
  "shield-x",
];

/**
 * Keeps failures visible in the terminal without saving error-context files.
 */
test.beforeEach(({ browserName }, testInfo) => {
  void browserName;
  testInfo.outputPath = () => devNull;
});
const firstName = source.icons[0].name as IconName,
  lastName = source.icons.at(-1).name as IconName;

test("captures the complete 40px grid at fixed native dimensions despite blank line-box overflow", async ({
  browser,
}) => {
  const entries = [
    ...source.icons.map((icon: { rtl: string }) => ({ ...icon, direction: "ltr" })),
    ...source.icons
      .filter((icon: { rtl: string }) => icon.rtl === "mirror")
      .map((icon: { rtl: string }) => ({ ...icon, direction: "rtl" })),
  ];
  const css = productionCss.replace(
    /url\([^)]*miaixz-icons\.woff2[^)]*\)/gu,
    'url("data:font/woff2;base64,' + fontBytes.toString("base64") + '")',
  );
  const padding = source.design.visual.comparison.paddingCssPixels,
    cell = 40 + 2 * padding,
    width = 32 * cell,
    height = Math.ceil(entries.length / 32) * cell;
  for (const dpr of [1, 2]) {
    const context = await browser.newContext({
      deviceScaleFactor: dpr,
      viewport: { width, height },
    });
    try {
      const page = await context.newPage();
      await page.setContent(
        surface({ entries, sourcePaths: [], css, size: 40, fill: 0, padding, layer: "font" }),
      );
      await page.evaluate(
        async ({ family, glyph }) => {
          const faces = await document.fonts.load('40px "' + family + '"', glyph);
          if (!faces.length) throw new Error("Actual release font face is absent.");
          await document.fonts.ready;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        },
        { family, glyph: String.fromCodePoint(source.icons[0].codepoint) },
      );
      const sheet = coverageRaster(PNG.sync.read(await page.screenshot({ fullPage: false })));
      expect([sheet.width, sheet.height]).toEqual([width * dpr, height * dpr]);
      const last = cropRaster(sheet, entries.length - 1, cell * dpr);
      const measured = compareRasters(last, last, source.design.visual.comparison);
      expect(measured.sourceEmpty).toBe(false);
      expect(measured.clipped).toBe(false);
    } finally {
      await context.close();
    }
  }
});

/**
 * Mounts real public component output without rebuilding its glyph DOM or animation CSS.
 * @param page - Actual browser test page.
 * @param server - Isolated actual release-font server.
 * @param names - Public canonical icon names.
 * @param size - Native CSS pixel size.
 * @param motion - Public component motion policy.
 * @param direction - Actual document direction.
 * @param fill - Public continuous FILL value.
 * @returns Completion after the actual production font loads.
 */
async function mount(
  page: Page,
  server: FontTestServer,
  names: IconName[],
  size = 24,
  motion: "auto" | "none" = "auto",
  direction = "ltr",
  fill = 0,
) {
  const css = productionCss.replace(
    /url\([^)]*miaixz-icons\.woff2[^)]*\)/gu,
    'url("' + server.origin + fontPath + '")',
  );
  const markup = names
    .map((name, index) => {
      const properties = {
        name,
        size,
        motion,
        fill,
        className: "sample",
        ...(index === 0 ? { label: "Public icon sample" } : {}),
        "data-testid": "icon-" + index,
      };
      return renderToStaticMarkup(createElement(Icon, properties));
    })
    .join("");
  await page.setContent(
    '<!doctype html><html dir="' +
      direction +
      '"><head><style>' +
      css +
      "\nhtml,body{margin:0;background:#fff;color:#000}.sample{margin:2px}</style></head><body>" +
      markup +
      "</body></html>",
  );
  await page.evaluate(async (name) => {
    const glyph = document
      .querySelector(".miaixz-icon-glyph")
      ?.getAttribute("data-miaixz-icon-glyph");
    if (!glyph) throw new Error("Actual public glyph is absent.");
    const faces = await document.fonts.load('24px "' + name + '"', glyph);
    if (!faces.length) throw new Error("Actual production font did not load.");
    await document.fonts.ready;
  }, family);
}

/**
 * Requires real foreground pixels and transparent exterior, without threshold relaxation or scaling.
 * @param page - Browser page containing actual component output.
 * @param index - Public component sample index.
 * @returns Completion after nonempty and unclipped pixel assertions.
 */
async function assertForeground(page: Page, index: number) {
  const icon = page.getByTestId("icon-" + index);
  await expect(icon).toBeVisible();
  const box = await icon.boundingBox();
  if (!box) throw new Error("Actual public icon has no layout box.");
  const padding = source.design.visual.comparison.paddingCssPixels;
  const png = coverageRaster(
    PNG.sync.read(
      await page.screenshot({
        clip: {
          x: box.x - padding,
          y: box.y - padding,
          width: box.width + 2 * padding,
          height: box.height + 2 * padding,
        },
      }),
    ),
  );
  let pixels = 0,
    clipped = false;
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      const alpha = png.data[(y * png.width + x) * 4 + 3]!;
      if (alpha > 0) {
        pixels++;
        if (x === 0 || y === 0 || x === png.width - 1 || y === png.height - 1) clipped = true;
      }
    }
  expect(pixels).toBeGreaterThan(0);
  expect(clipped).toBe(false);
}

test("keeps root and catalog public boundaries separate", async () => {
  const root = await import(pathToFileURL(resolve(process.cwd(), "dist/index.js")).href);
  const catalog = await import(
    pathToFileURL(resolve(process.cwd(), "dist/values/metadata.js")).href
  );
  expect(Object.keys(root).sort()).toEqual([
    "Icon",
    "IconScope",
    "VERSION",
    "iconAction",
    "isIconName",
    "parseIconName",
    "preloadIcon",
    "preloadIconFont",
  ]);
  expect(Object.keys(catalog)).toEqual(["ICON_CATALOG"]);
  expect(catalog.ICON_CATALOG.map((entry: { name: string }) => entry.name)).toEqual(
    source.icons.map((i: { name: string }) => i.name),
  );
  for (const entry of catalog.ICON_CATALOG)
    assert.deepEqual(Object.keys(entry), ["name", "category"], entry.name);
  expect(root.isIconName("toString")).toBe(false);
  expect(() => root.parseIconName("__proto__")).toThrow(TypeError);
});

/**
 * Reads native device pixels for one unmodified public CSS box.
 * Rejects invalid or out-of-sheet addressing instead of treating missing bytes as transparent.
 * @param raster - Actual RGBA coverage sheet.
 * @param box - Actual CSS-pixel layout rectangle.
 * @param padding - Unchanged design padding in CSS pixels.
 * @param dpr - Actual browser device pixel ratio.
 * @returns Actual nonempty-pixel count and sampling-edge contact.
 */
function publicCellRaster(
  raster: { width: number; height: number; data: Uint8Array },
  box: { x: number; y: number; width: number; height: number },
  padding: number,
  dpr: number,
) {
  const x0 = (box.x - padding) * dpr,
    y0 = (box.y - padding) * dpr,
    width = (box.width + 2 * padding) * dpr,
    height = (box.height + 2 * padding) * dpr;
  if (
    ![1, 2].includes(dpr) ||
    !Number.isFinite(padding) ||
    padding < 0 ||
    ![raster.width, raster.height, x0, y0, width, height].every(Number.isSafeInteger) ||
    width <= 0 ||
    height <= 0 ||
    x0 < 0 ||
    y0 < 0 ||
    x0 + width > raster.width ||
    y0 + height > raster.height ||
    raster.data.length !== raster.width * raster.height * 4
  )
    throw new Error("Invalid native public-cell addressing.");
  let ink = 0,
    clipped = false;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (raster.data[((y0 + y) * raster.width + x0 + x) * 4 + 3]! > 0) {
        ink++;
        if (x === 0 || y === 0 || x === width - 1 || y === height - 1) clipped = true;
      }
    }
  return { ink, clipped };
}

test("maps independent CSS boxes to actual native pixels and rejects real clipping", () => {
  const box = { x: 10, y: 10, width: 20, height: 20 },
    padding = 4;
  for (const dpr of [1, 2]) {
    const side = 64 * dpr,
      data = new Uint8Array(side * side * 4),
      raster = { width: side, height: side, data };
    for (let y = 14 * dpr; y < 26 * dpr; y++)
      for (let x = 14 * dpr; x < 26 * dpr; x++) data[(y * side + x) * 4 + 3] = 255;
    expect(publicCellRaster(raster, box, padding, dpr)).toEqual({
      ink: 144 * dpr * dpr,
      clipped: false,
    });
    if (dpr === 2) expect(publicCellRaster(raster, box, padding, 1).clipped).toBe(true);
    expect(
      publicCellRaster({ ...raster, data: new Uint8Array(data.length) }, box, padding, dpr),
    ).toEqual({ ink: 0, clipped: false });
    const clipped = data.slice();
    clipped[(6 * dpr * side + 10 * dpr) * 4 + 3] = 255;
    expect(publicCellRaster({ ...raster, data: clipped }, box, padding, dpr).clipped).toBe(true);
    expect(() => publicCellRaster({ ...raster, data: data.slice(4) }, box, padding, dpr)).toThrow(
      "addressing",
    );
    expect(() => publicCellRaster(raster, { ...box, x: -1 }, padding, dpr)).toThrow("addressing");
    expect(() => publicCellRaster(raster, { ...box, x: 63 }, padding, dpr)).toThrow("addressing");
    expect(() => publicCellRaster(raster, { ...box, x: 10.25 }, padding, dpr)).toThrow(
      "addressing",
    );
    expect(() => publicCellRaster(raster, box, padding, 3)).toThrow("addressing");
  }
});

test("renders every catalog name through the public Icon at 20px in outline and filled", async ({
  page,
}) => {
  const server = await startFontTestServer({ fonts });
  try {
    const names = source.icons.map((icon: { name: IconName }) => icon.name);
    for (const fill of [0, 1]) {
      await mount(page, server, names, 20, "none", "ltr", fill);
      await page.evaluate(() => {
        Object.assign(document.body.style, {
          display: "grid",
          gridTemplateColumns: "repeat(32, max-content)",
          gap: "4px",
          padding: "8px",
          width: "max-content",
        });
      });
      const cells = await page.locator(".sample").evaluateAll((elements) =>
        elements.map((element) => {
          const box = element.getBoundingClientRect(),
            glyph = element.querySelector(".miaixz-icon-glyph")!;
          return {
            x: box.x,
            y: box.y,
            width: box.width,
            height: box.height,
            character: glyph.getAttribute("data-miaixz-icon-glyph"),
            variation: getComputedStyle(glyph).fontVariationSettings,
          };
        }),
      );
      expect(cells).toHaveLength(names.length);
      const raster = coverageRaster(
        PNG.sync.read(await page.screenshot({ fullPage: true, animations: "disabled" })),
      );
      const native = await page.evaluate(() => ({
        dpr: devicePixelRatio,
        width: Math.max(document.documentElement.scrollWidth, innerWidth),
        height: Math.max(document.documentElement.scrollHeight, innerHeight),
      }));
      expect([raster.width, raster.height]).toEqual([
        native.width * native.dpr,
        native.height * native.dpr,
      ]);
      const padding = source.design.visual.comparison.paddingCssPixels;
      /**
       * Validate every cell without creating tens of thousands of Playwright report steps.
       */
      for (const [index, cell] of cells.entries()) {
        const name = names[index];
        assert.equal(cell.width, 20, name);
        assert.equal(cell.height, 20, name);
        assert.equal(cell.character, String.fromCodePoint(source.icons[index].codepoint), name);
        assert.equal(cell.variation, '"FILL" ' + fill + ', "opsz" 20', name);
        const { ink, clipped } = publicCellRaster(raster, cell, padding, native.dpr);
        assert.ok(ink > 0, name);
        assert.equal(clipped, false, name);
      }
    }
  } finally {
    await server.close();
  }
});

test("loads both Unicode-range ends from one actual font response", async ({ page }) => {
  const server = await startFontTestServer({ fonts });
  try {
    const response = page.waitForResponse(
      (r) => r.url() === server.origin + fontPath && r.status() === 200,
    );
    await mount(page, server, [firstName, lastName]);
    const bytes = await (await response).body();
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(
      createHash("sha256").update(fontBytes).digest("hex"),
    );
    expect(server.count(fontPath)).toBe(1);
    await assertForeground(page, 0);
    await assertForeground(page, 1);
    await expect(page.getByTestId("icon-0")).toHaveAttribute("role", "img");
    await expect(page.getByTestId("icon-0")).toHaveAttribute("aria-label", "Public icon sample");
    await expect(page.getByTestId("icon-1")).toHaveAttribute("aria-hidden", "true");
  } finally {
    await server.close();
  }
});

test("uses the actual 180ms FILL transition on the inner glyph", async ({ page }) => {
  const server = await startFontTestServer({ fonts });
  try {
    await mount(page, server, ["folder"]);
    const values = await page
      .getByTestId("icon-0")
      .locator(".miaixz-icon-glyph")
      .evaluate(async (element) => {
        const target = element as HTMLElement;
        target.style.setProperty("--miaixz-icon-fill", "0");
        await new Promise<void>((done) => requestAnimationFrame(() => done()));
        target.style.setProperty("--miaixz-icon-fill", "1");
        await new Promise<void>((done) => requestAnimationFrame(() => done()));
        const animation = target.getAnimations()[0];
        if (!animation) throw new Error("Production transition is absent.");
        const samples: number[] = [];
        for (const time of [0, 45, 90, 135, 180]) {
          animation.currentTime = time;
          const match = /"FILL"\s+([\d.]+)/u.exec(getComputedStyle(target).fontVariationSettings);
          if (!match?.[1]) throw new Error("Actual FILL coordinate is missing.");
          samples.push(Number(match[1]));
        }
        return { samples, duration: getComputedStyle(target).transitionDuration };
      });
    expect(values.duration).toBe("0.18s");
    expect(values.samples[0]).toBeCloseTo(0);
    expect(values.samples.at(-1)).toBeCloseTo(1);
    expect(values.samples[2]).toBeGreaterThan(0);
    expect(values.samples[2]).toBeLessThan(1);
  } finally {
    await server.close();
  }
});

test("mirrors only marked glyphs in actual RTL contexts", async ({ page }) => {
  const server = await startFontTestServer({ fonts });
  const mirror = source.icons.find((i: { rtl: string }) => i.rtl === "mirror").name as IconName;
  try {
    await mount(page, server, [mirror, "folder"], 24, "none", "ltr");
    for (const index of [0, 1])
      await expect(page.getByTestId("icon-" + index).locator(".miaixz-icon-glyph")).toHaveCSS(
        "transform",
        "none",
      );
    await page.locator("html").evaluate((element) => element.setAttribute("dir", "rtl"));
    await expect(page.getByTestId("icon-0").locator(".miaixz-icon-glyph")).toHaveCSS(
      "transform",
      "matrix(-1, 0, 0, 1, 0, 0)",
    );
    await expect(page.getByTestId("icon-1").locator(".miaixz-icon-glyph")).toHaveCSS(
      "transform",
      "none",
    );
    await expect(page.getByTestId("icon-0")).toHaveCSS("transform", "none");
  } finally {
    await server.close();
  }
});

test("uses production motion-none and reduced-motion rules", async ({ page }) => {
  const server = await startFontTestServer({ fonts });
  try {
    await mount(page, server, ["folder"], 24, "none");
    await expect(page.getByTestId("icon-0").locator(".miaixz-icon-glyph")).toHaveCSS(
      "transition-duration",
      "0s",
    );
    await mount(page, server, ["folder"], 24, "auto");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.getByTestId("icon-0").locator(".miaixz-icon-glyph")).toHaveCSS(
      "transition-duration",
      "0s",
    );
  } finally {
    await server.close();
  }
});

for (const size of [12, 16, 20, 24, 32, 40]) {
  test(
    "renders pilot and branch-regression public icons at actual " +
      size +
      "px without per-icon compensation",
    async ({ page }) => {
      const server = await startFontTestServer({ fonts });
      try {
        for (const fill of [0, 1]) {
          await mount(page, server, pilots, size, "none", "ltr", fill);
          for (const [index, name] of pilots.entries()) {
            const icon = page.getByTestId("icon-" + index),
              glyph = icon.locator(".miaixz-icon-glyph");
            await expect(icon).toHaveCSS("width", size + "px");
            await expect(icon).toHaveCSS("height", size + "px");
            await expect(glyph).toHaveCSS("font-size", size + "px");
            await expect(glyph).toHaveCSS(
              "font-variation-settings",
              '"FILL" ' + fill + ', "opsz" ' + size,
            );
            await expect(glyph).toHaveCSS("transform", "none");
            expect(await glyph.getAttribute("data-miaixz-icon-glyph")).toBe(
              String.fromCodePoint(
                source.icons.find((i: { name: string }) => i.name === name).codepoint,
              ),
            );
            await assertForeground(page, index);
          }
        }
      } finally {
        await server.close();
      }
    },
  );
}

test("renders every SVG in four materials and exercises every motion recipe", async ({ page }) => {
  test.setTimeout(180000);
  const variants = ["outline", "filled", "duotone", "layered"] as const;
  await page.setContent(
    "<style>" + productionCss + "*{transition:none!important}</style><main></main>",
  );
  for (let start = 0; start < source.icons.length; start += 96) {
    const output = [];
    for (const { name } of source.icons.slice(start, start + 96) as { name: IconName }[]) {
      await preloadIcon(name);
      const action = iconAction(name);
      assert.ok(action, name);
      for (const variant of variants) {
        const html = renderToStaticMarkup(
          createElement(Icon, {
            name,
            trigger: "manual",
            variant,
            size: variant === "filled" ? 32 : 12,
          }),
        );
        assert.ok(
          html.includes('data-action="' + action + '"') &&
            html.includes('data-name="' + name + '"') &&
            !/NaN|undefined|Infinity/u.test(html),
          name,
        );
        output.push(html);
      }
    }
    const errors = await page.evaluate((html) => {
      const root = document.querySelector("main")!;
      root.innerHTML = html;
      const icons = [...root.querySelectorAll("svg")];
      const failures: string[] = [];
      for (const svg of icons) {
        const box = svg.getBBox();
        if (!box.width || !box.height || !svg.querySelector(".miaixz-icon-art-face"))
          failures.push("empty " + svg.dataset.name);
        svg.dataset.play = "auto";
      }
      const hasTransform = (part: Element) => {
        const value = getComputedStyle(part).transform;
        return value !== "none" && !new DOMMatrixReadOnly(value).isIdentity;
      };
      for (const svg of icons) {
        const parts = svg.querySelectorAll(
          ".miaixz-icon-art-part,.miaixz-icon-art-object,.miaixz-icon-art-cover,.miaixz-icon-art-paper",
        );
        if (!Array.from(parts).some(hasTransform)) failures.push("still " + svg.dataset.name);
      }
      for (const svg of icons) svg.removeAttribute("data-play");
      for (const part of root.querySelectorAll(".miaixz-icon-art-part[data-moving]"))
        if (hasTransform(part)) failures.push("did not reset " + part.closest("svg")?.dataset.name);
      return failures;
    }, output.join(""));
    expect(errors).toEqual([]);
  }
});

test("keeps gradient ids local and resets the cover when motion is reduced", async ({ page }) => {
  await preloadIcon("folder");
  const html = renderToStaticMarkup(
    createElement(
      "main",
      null,
      createElement(Icon, {
        name: "folder",
        trigger: "manual",
        variant: "layered",
        color: "#234567",
        size: 12,
      }),
      createElement(Icon, {
        name: "folder",
        trigger: "manual",
        variant: "layered",
        color: "#bc325a",
        size: 40,
      }),
    ),
  );
  await page.setContent("<style>" + productionCss + "</style>" + html);
  const ids = await page.locator("linearGradient").evaluateAll((nodes) => nodes.map((n) => n.id));
  expect(new Set(ids).size).toBe(4);
  await expect(page.locator(".miaixz-icon-art-side").first()).toHaveCSS("display", "none");
  const cover = page.locator(".miaixz-icon-art-cover").last();
  await page
    .locator("svg")
    .last()
    .evaluate((svg) => svg.setAttribute("data-play", "auto"));
  await expect(cover).not.toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(cover).toHaveCSS("transform", "none");
  await expect(cover).toHaveCSS("transition-duration", "0s");
});

test("cancels every automatic transition when a control becomes disabled", async ({ page }) => {
  const names = ["folder", "activity", "salted-egg"] as const;
  await Promise.all(names.map((name) => preloadIcon(name)));
  const html = renderToStaticMarkup(
    createElement(
      "button",
      { type: "button" },
      names.map((name) =>
        createElement(Icon, {
          name,
          key: name,
          size: name === "activity" ? 24 : 12,
          trigger: "parent",
          variant: "layered",
        }),
      ),
    ),
  );
  await page.setContent("<style>" + productionCss + "</style>" + html);
  const states = await page.locator("button").evaluate((button) => {
    const icons = [...button.querySelectorAll("svg")];
    const playback = () => button.getAnimations({ subtree: true });
    const pose = () =>
      [...button.querySelectorAll("g,path")].map((part) => {
        const style = getComputedStyle(part);
        return [style.transform, style.opacity, style.strokeDashoffset];
      });
    const rest = pose();
    for (const svg of icons) svg.dataset.play = "auto";
    const moving = playback();
    for (const item of moving) item.currentTime = 130;
    const active = pose();
    button.setAttribute("aria-disabled", "true");
    for (const svg of icons) delete svg.dataset.play;
    const stopped = pose();
    const pending = playback().map((animation) => (animation as CSSTransition).transitionProperty);
    return { rest, active, stopped, pending };
  });
  expect(states.active).not.toEqual(states.rest);
  expect(states.pending).toEqual([]);
  expect(states.stopped).toEqual(states.rest);
});

test("paints a visible 12px change and restores every duotone and layered pixel", async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "One deterministic raster baseline. All engines check the transforms.",
  );
  test.setTimeout(180000);
  await page.setViewportSize({ width: 768, height: 384 });
  const variants = ["duotone", "layered"] as const;
  const failures: string[] = [];
  for (let start = 0; start < source.icons.length; start += 256) {
    const batch = source.icons.slice(start, start + 256) as { name: IconName }[];
    await Promise.all(batch.map(({ name }) => preloadIcon(name)));
    const grid = renderToStaticMarkup(
      createElement(
        "main",
        null,
        batch.flatMap(({ name }, i) =>
          variants.map((variant) =>
            createElement(Icon, { name, trigger: "manual", size: 12, variant, key: i + variant }),
          ),
        ),
      ),
    );
    await page.setContent(
      "<style>" +
        productionCss +
        "*{transition:none!important;animation:none!important}body{margin:0;color:#255bdc}main{display:grid;grid-template-columns:repeat(32,24px);grid-auto-rows:24px;place-items:center}</style>" +
        grid,
    );
    const capture = async (): Promise<Buffer> =>
      PNG.sync.read(await page.screenshot({ scale: "css" })).data;
    const before = await capture();
    const icons = page.locator("svg");
    await icons.evaluateAll((nodes) =>
      nodes.forEach((node) => node.setAttribute("data-play", "auto")),
    );
    const active = await capture();
    await icons.evaluateAll((nodes) => nodes.forEach((node) => node.removeAttribute("data-play")));
    const reset = await capture();
    for (let i = 0; i < batch.length * 2; i++) {
      const x = (i % 32) * 24 + 6,
        y = Math.floor(i / 32) * 24 + 6;
      let delta = 0,
        residue = 0,
        ink = 0,
        spill = 0;
      for (let dy = -6; dy < 18; dy++)
        for (let dx = -6; dx < 18; dx++) {
          const offset = 4 * ((y + dy) * 768 + x + dx);
          /**
           * Red has the largest contrast against white for the reference blue.
           */
          const darkness = 255 - active[offset]!;
          ink += darkness;
          if (dx < 0 || dy < 0 || dx >= 12 || dy >= 12) spill += darkness;
          else delta += Math.abs(before[offset]! - active[offset]!);
          for (let c = 0; c < 3; c++) residue += Math.abs(before[offset + c]! - reset[offset + c]!);
        }
      if (!ink || spill > ink * 0.05 || delta < 102 || residue)
        failures.push(
          batch[Math.floor(i / 2)]!.name +
            " " +
            variants[i % 2] +
            " delta=" +
            delta +
            " residue=" +
            residue +
            " spill=" +
            spill / ink,
        );
    }
  }
  expect(failures).toEqual([]);
});

/**
 * Paints every 60 Hz sample. Seeking directly to the last frame misses the
 * cached edge pixels left by successive partial repaints.
 * @param page - Browser page containing the test grid.
 * @param duration - Configured duration in milliseconds.
 * @param play - True for forward travel and false for reset.
 * @param stationary - Names held at rest in both variants.
 * @param frames - Optional pixel buffers for comparing consecutive scenes.
 * @param scale - Keep CSS-sized fixtures stable unless the grid uses native device pixels.
 */
async function playCompactGrid(
  page: Page,
  duration: number,
  play: boolean,
  stationary: readonly IconName[] = [],
  frames?: Buffer[],
  scale: "css" | "device" = "css",
) {
  const tracks = await page.evaluateHandle(
    ({ play, stationary }) => {
      for (const svg of document.querySelectorAll("svg")) {
        if (stationary.some((name) => svg.dataset.name === name)) continue;
        if (play) svg.dataset.play = "active";
        else delete svg.dataset.play;
      }
      const animations = document.getAnimations();
      for (const animation of animations) animation.pause();
      return animations;
    },
    { play, stationary },
  );
  try {
    expect(await tracks.evaluate((items) => items.length)).toBeGreaterThan(0);
    for (let step = 0; step <= Math.ceil((duration * 60) / 1000); step++) {
      await tracks.evaluate(
        (items, time) => {
          for (const item of items) item.currentTime = time;
        },
        Math.min(duration, (step * 1000) / 60),
      );
      const screenshot = await page.screenshot({ scale });
      if (frames) frames.push(PNG.sync.read(screenshot).data);
    }
    await tracks.evaluate(async (items) => {
      for (const item of items) item.finish();
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    });
  } finally {
    await tracks.dispose();
  }
}

test("restores the painted 12px grid after real forward and reverse transitions", async ({
  page,
}) => {
  const names = [
    "checkpoint-resume",
    "ssd",
    "widow-control",
    "hand-write",
    "pattern-lock",
    "clock-arrow-right",
  ] as const;
  const variants = ["duotone", "layered"] as const;
  const size = 12;
  const columns = 64;
  const duration = 320;
  await Promise.all(names.map((name) => preloadIcon(name)));
  await page.setViewportSize({ width: columns * size, height: names.length * size });
  /**
   * Repeat each pair across the viewport to exercise partial repaints on both
   * edges and inside raster tiles. A single centered copy misses the residue.
   */
  const grid = renderToStaticMarkup(
    createElement(
      "main",
      null,
      names.flatMap((name) =>
        Array.from({ length: columns }, (_, i) =>
          createElement(Icon, {
            name,
            variant: variants[i % variants.length]!,
            size,
            duration,
            trigger: "manual",
            key: name + i,
          }),
        ),
      ),
    ),
  );
  await page.setContent(
    "<style>" +
      productionCss +
      "body{margin:0;color:#194acf}main{display:grid;grid-template-columns:repeat(" +
      columns +
      "," +
      size +
      "px);grid-auto-rows:" +
      size +
      "px;place-items:center}</style>" +
      grid,
  );
  const capture = async () => PNG.sync.read(await page.screenshot({ scale: "css" })).data;
  const before = await capture();
  const stride = size * size * columns * 4;
  for (const play of [true, false]) {
    await playCompactGrid(page, duration, play);
    const pixels = await capture();
    for (const [i, name] of names.entries()) {
      const current = pixels.subarray(i * stride, (i + 1) * stride);
      const initial = before.subarray(i * stride, (i + 1) * stride);
      expect(current.equals(initial), name).toBe(!play);
    }
  }
});

test("restores 12px outline and filled strokes after a partial repaint", async ({ page }) => {
  const names = [
    "fit-page",
    "fit-height",
    "fit-width",
    "bell-minus",
    "user-minus",
    "mail-minus",
  ] as const;
  const variants = ["outline", "filled"] as const;
  const duration = 320;
  await Promise.all(names.map((name) => preloadIcon(name)));
  const grid = names.flatMap((name) =>
    variants.map((variant) =>
      renderToStaticMarkup(
        createElement(Icon, { name, variant, size: 12, duration, trigger: "manual" }),
      ),
    ),
  );
  await page.setViewportSize({ width: 376, height: names.length * 24 });
  await page.setContent(
    "<style>" +
      productionCss +
      "body{margin:0;color:#194acf;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:24px;place-items:center}</style>" +
      grid.join(""),
  );
  const capture = async () => PNG.sync.read(await page.screenshot({ scale: "css" })).data;
  const before = await capture();
  await playCompactGrid(page, duration, true);
  expect((await capture()).equals(before)).toBe(false);
  await playCompactGrid(page, duration, false);
  expect((await capture()).equals(before)).toBe(true);
});

test("clips the moving facets to each glyph and preserves its 12px landmarks", async ({ page }) => {
  const names = [
    "biceps-flexed",
    "diamond-percent",
    "layout-panel-left",
    "droplet",
    "salted-egg",
    "command",
    "activity",
    "check-line",
    "confirm",
  ] as const;
  await Promise.all(names.map(preloadIcon));
  const html = renderToStaticMarkup(
    createElement(
      "main",
      null,
      names.flatMap((name, index) =>
        (["duotone", "layered"] as const).flatMap((variant) =>
          [12, 32].map((size) =>
            createElement(Icon, {
              name,
              trigger: "manual",
              variant,
              key: index + variant + size,
              size,
            }),
          ),
        ),
      ),
    ),
  );
  await page.setContent("<style>" + productionCss + "</style>" + html);
  const ids = await page.locator("clipPath").evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.length).toBeGreaterThan(20);
  const unresolved = await page.locator("[clip-path]").evaluateAll(
    (nodes) =>
      nodes.filter((node) => {
        const ref = node.getAttribute("clip-path")!.slice(5, -1);
        return document.getElementById(ref)?.closest("svg") !== node.closest("svg");
      }).length,
  );
  expect(unresolved).toBe(0);
  const frame = page.locator("svg[data-name='layout-panel-left'][data-variant='duotone']").first();
  await expect(frame.locator('[data-part="1"] .miaixz-icon-art-face')).toHaveAttribute(
    "d",
    "M8 4H10V20H8Z",
  );
  const percent = page.locator("svg[data-name='diamond-percent']").first();
  await expect(percent.locator(".miaixz-icon-art-part")).toHaveCount(4);
  await expect(percent.locator("[data-moving]")).toHaveCount(3);
  const droplet = page.locator("svg[data-name='droplet']").first();
  const facet = droplet.locator(".miaixz-icon-art-accent").first();
  await page
    .locator("svg")
    .evaluateAll((nodes) => nodes.forEach((s) => s.setAttribute("data-play", "auto")));
  await expect(facet).not.toHaveCSS("transform", "none");
  await expect(frame.locator('[data-part="0"]')).toHaveCSS("transform", "none");
  await expect(frame.locator('[data-part="1"]')).not.toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(facet).toHaveCSS("transform", "none");
});

test("keeps 12px strokes stable as an interpolated pose settles", async ({ page, browserName }) => {
  await preloadIcon("accordion");
  const html = renderToStaticMarkup(
    createElement(Icon, {
      name: "accordion",
      trigger: "manual",
      variant: "duotone",
      size: 12,
      duration: 320,
    }),
  );
  await page.setViewportSize({ width: 24, height: 24 });
  await page.setContent(
    "<style>" + productionCss + "body{margin:6px;color:#2354d6}</style>" + html,
  );
  const frames = await page.evaluate(() => {
    const part = document.querySelector("svg [data-moving]")!;
    const atRest = getComputedStyle(part).transform;
    part.closest("svg")!.setAttribute("data-play", "auto");
    const animations = document.getAnimations();
    for (const animation of animations) animation.pause();
    const samples = [16, 80, 310].map((t) => {
      for (const animation of animations) animation.currentTime = t;
      return getComputedStyle(part).transform;
    });
    return [atRest, ...samples];
  });
  expect(new Set(frames).size).toBe(4);
  if (browserName === "chromium") {
    const near = PNG.sync.read(await page.screenshot({ scale: "css" })).data;
    await page.evaluate(() => {
      for (const animation of document.getAnimations()) animation.finish();
    });
    const end = PNG.sync.read(await page.screenshot({ scale: "css" })).data;
    let delta = 0;
    for (let i = 0; i < near.length; i += 4) delta += Math.abs(near[i]! - end[i]!);
    expect(delta / 255).toBeLessThan(2);
  }
});

test("keeps the six cabins upright throughout a wheel turn at both optical sizes", async ({
  page,
}) => {
  await preloadIcon("ferris-wheel");
  const html = renderToStaticMarkup(
    createElement(
      "main",
      null,
      ...[12, 48].map((size) =>
        createElement(Icon, {
          name: "ferris-wheel",
          trigger: "manual",
          size,
          variant: "layered",
          duration: 320,
          key: size,
        }),
      ),
    ),
  );
  await page.setContent("<style>" + productionCss + "</style>" + html);
  const samples = await page.evaluate(() => {
    const wheels = [...document.querySelectorAll("svg")];
    const cabins = wheels.flatMap((wheel) =>
      [4, 5, 6, 7, 8, 9].map((i) =>
        wheel.querySelector<SVGPathElement>('[data-part="' + i + '"] .miaixz-icon-art-face')!,
      ),
    );
    const centers = () => cabins.map((c) => c.getBoundingClientRect().left);
    const rest = centers();
    for (const wheel of wheels) wheel.dataset.play = "auto";
    const motions = document.getAnimations();
    for (const motion of motions) motion.pause();
    let tilt = 0;
    for (let i = 0; i <= 24; i++) {
      for (const motion of motions) motion.currentTime = (i * 1000) / 60;
      for (const cabin of cabins) {
        const matrix = cabin.getCTM()!;
        tilt = Math.max(tilt, Math.abs(matrix.b), Math.abs(matrix.c));
      }
    }
    const moved = centers().map((v, i) => Math.abs(v - rest[i]!));
    return { tilt, small: Math.max(...moved.slice(0, 6)), large: Math.max(...moved.slice(6)) };
  });
  expect(samples.tilt).toBeLessThan(0.001);
  expect(samples.small).toBeGreaterThan(0.6);
  expect(samples.large).toBeGreaterThan(3);
});

test("keeps the sliding pane inside its own frame and leaves line artwork unshaded", async ({
  page,
}) => {
  await preloadIcon("panel-left-open");
  const html = renderToStaticMarkup(
    createElement(
      "main",
      null,
      ...(["outline", "filled", "duotone", "layered"] as const).map((variant) =>
        createElement(Icon, {
          name: "panel-left-open",
          trigger: "manual",
          variant,
          key: variant,
          size: 12,
        }),
      ),
    ),
  );
  await page.setContent("<style>" + productionCss + "*{transition:none!important}</style>" + html);
  const surfaces = page.locator(".miaixz-icon-art-paper");
  await expect(surfaces).toHaveCount(2);
  const measured = await surfaces.evaluateAll((nodes) =>
    nodes.map((shade) => {
      const svg = shade.closest("svg")!;
      const clip = shade.parentElement!.getAttribute("clip-path")!.slice(5, -1);
      svg.dataset.play = "auto";
      const rail = svg.querySelector('[data-part="1"]')!;
      const transform = getComputedStyle(shade).transform;
      return (
        document.getElementById(clip)?.closest("svg") === svg &&
        !new DOMMatrixReadOnly(transform).isIdentity &&
        transform === getComputedStyle(rail).transform
      );
    }),
  );
  expect(measured).toEqual([true, true]);
});

test("keeps compact paint active until the last staggered part settles", async ({ page }) => {
  const names = ["remind", "dropper-bottle", "qr-code"] as const;
  await Promise.all(names.map((name) => preloadIcon(name)));
  const grid = renderToStaticMarkup(
    createElement(
      "main",
      null,
      names.flatMap((name) =>
        (["duotone", "layered"] as const).map((variant) =>
          createElement(Icon, {
            name,
            variant,
            size: 12,
            duration: 280,
            trigger: "manual",
            key: name + variant,
          }),
        ),
      ),
    ),
  );
  await page.setContent("<style>" + productionCss + "</style>" + grid);
  for (const play of [true, false]) {
    const times = await page.evaluate((forward) => {
      const icons = Array.from(document.querySelectorAll("svg"));
      for (const svg of icons) {
        svg.getBoundingClientRect();
        if (forward) svg.dataset.play = "active";
        else delete svg.dataset.play;
      }
      const result = icons.map((svg) => {
        const parts = Array.from(svg.querySelectorAll("[data-moving]")).flatMap((part) =>
          part.getAnimations().map((animation) => {
            const { delay, endTime } = animation.effect!.getComputedTiming();
            return { delay, endTime };
          }),
        );
        return {
          name: svg.dataset.name,
          outer: svg.getAnimations()[0]?.effect?.getComputedTiming().endTime,
          parts,
        };
      });
      for (const animation of document.getAnimations()) animation.finish();
      document.body.getBoundingClientRect();
      return result;
    }, play);
    expect(times).toHaveLength(6);
    for (const { name, outer, parts } of times) {
      expect(outer, name).toBeCloseTo(280);
      expect(parts.length, name).toBeGreaterThan(0);
      expect(
        parts.some(({ delay = 0 }) => delay > 0),
        name,
      ).toBe(play);
      for (const part of parts) expect(part.endTime, name).toBeCloseTo(280);
    }
  }
});

for (const [category, neighbour] of [
  ["nature", "haze"],
  ["education", "bookmark"],
] as const) {
  test(`keeps 12px motion identical when neighbouring ${neighbour} also plays`, async ({
    page,
  }) => {
    const size = 12;
    const duration = 320;
    const columns = 64;
    const variants = ["duotone", "layered"] as const;
    const names = (source.icons as { name: IconName; category: string }[])
      .filter((entry) => entry.category === category)
      .slice(0, columns / variants.length)
      .map((entry) => entry.name);
    expect(names.length * variants.length).toBe(columns);
    expect(names).toContain(neighbour);
    await Promise.all(names.map((name) => preloadIcon(name)));
    await page.setViewportSize({ width: columns * size, height: size });
    const grid = renderToStaticMarkup(
      createElement(
        "main",
        null,
        names.flatMap((name) =>
          variants.map((variant) =>
            createElement(Icon, {
              name,
              variant,
              size,
              duration,
              trigger: "manual",
              key: name + variant,
            }),
          ),
        ),
      ),
    );
    const html =
      "<style>" + productionCss + "body{margin:0;color:#194acf}main{display:flex}</style>" + grid;
    const capture = async (together: boolean) => {
      await page.setContent(html);
      await page.screenshot();
      const frames: Buffer[] = [];
      for (const play of [true, false]) {
        await playCompactGrid(page, duration, play, together ? [] : [neighbour], frames);
      }
      return frames;
    };
    const single = await capture(false);
    const together = await capture(true);
    const differences = new Set<string>();
    const moving = new Set<string>();
    for (const [frame, pixels] of together.entries()) {
      const reference = single[frame]!;
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels.readUInt32LE(i) === reference.readUInt32LE(i)) continue;
        const column = Math.floor(i / 4 / size) % columns;
        const name = names[Math.floor(column / variants.length)]!;
        if (name === neighbour) moving.add(variants[column % variants.length]!);
        else differences.add(name + "/" + variants[column % variants.length] + "/" + frame);
      }
    }
    expect(moving).toEqual(new Set(variants));
    expect([...differences]).toEqual([]);
  });
}

test("keeps compact clipped accents in drawing space and preserves inset opacity", async ({
  page,
}) => {
  const names = ["bookmark", "salted-egg", "shield", "play"] as const;
  await Promise.all(names.map((name) => preloadIcon(name)));
  const grid = renderToStaticMarkup(
    createElement(
      "main",
      null,
      names.flatMap((name) =>
        (["duotone", "layered"] as const).flatMap((variant) =>
          [12, 16, 24].map((size) =>
            createElement(Icon, {
              name,
              size,
              variant,
              trigger: "manual",
              key: name + size + variant,
            }),
          ),
        ),
      ),
    ),
  );
  await page.setContent("<style>" + productionCss + "</style>" + grid);
  const samples = await page.evaluate(() => {
    const icons = Array.from(document.querySelectorAll("svg"));
    return icons.map((svg) => {
      const accents = Array.from(svg.querySelectorAll(".miaixz-icon-art-accent"));
      const rest = accents.map((path) => Number(getComputedStyle(path).opacity));
      svg.dataset.play = "active";
      const properties = accents.flatMap((path) =>
        path.getAnimations().map((a) => (a as CSSTransition).transitionProperty),
      );
      for (const a of svg.getAnimations({ subtree: true })) a.finish();
      return {
        name: svg.dataset.name,
        size: svg.width.baseVal.value,
        rest,
        properties,
        end: accents.map((path) => Number(getComputedStyle(path).opacity)),
      };
    });
  });
  expect(samples).toHaveLength(24);
  for (const { name, size, rest, properties, end } of samples) {
    expect(rest.length, name).toBeGreaterThan(0);
    if (size <= 16) {
      expect(properties, name).toContain("--miaixz-icon-art-pose");
      expect(properties, name).not.toContain("transform");
      expect(properties, name).not.toContain("opacity");
    } else expect(properties, name).toContain("transform");
    if (name === "salted-egg") {
      expect(rest).toContain(0.78);
      expect(end.every((value) => value === 1)).toBe(true);
    }
  }
});

test("restores both 12px alert-route variants in a sparse viewport", async ({ page }) => {
  const name = "alert-route";
  const size = 12;
  const duration = 320;
  const columns = 20;
  const cell = size * 2;
  await preloadIcon(name);
  /**
   * Leave the area below the first row empty. A screenshot cropped to the
   * painted row can conceal the partial repaint at the top of the triangle.
   */
  await page.setViewportSize({ width: columns * cell, height: 33 * cell });
  const grid = renderToStaticMarkup(
    createElement(
      "main",
      null,
      Array.from({ length: columns }, (_, i) =>
        createElement(Icon, {
          name,
          size,
          duration,
          trigger: "manual",
          variant: i % 2 ? "layered" : "duotone",
          key: i,
        }),
      ),
    ),
  );
  await page.setContent(
    "<style>" +
      productionCss +
      "body{margin:0;color:#255bdc}main{display:grid;grid-template-columns:repeat(" +
      columns +
      "," +
      cell +
      "px);grid-auto-rows:" +
      cell +
      "px;place-items:center}</style>" +
      grid,
  );
  const capture = async () => PNG.sync.read(await page.screenshot({ scale: "css" })).data;
  const before = await capture();
  await playCompactGrid(page, duration, true);
  expect((await capture()).equals(before)).toBe(false);
  await playCompactGrid(page, duration, false);
  expect((await capture()).equals(before)).toBe(true);
});

test("keeps 12px part edges stable across grid positions", async ({ page }) => {
  const names = [
    "save-plus",
    "dialog",
    "required-field",
    "audio-lines-x",
    "bookmark-x",
    "list-x",
    "map-pin-x-inside",
    "shield-x",
    "sticky-note-x",
    "user-round-x",
    "user-x",
  ] as const;
  const variants = ["duotone", "layered"] as const;
  const size = 12;
  const duration = 320;
  await Promise.all(names.map((name) => preloadIcon(name)));
  /**
   * Place the same artwork in a strip, a category grid and distant grid rows.
   * Each cell holds the two variants vertically, at integral pixel offsets.
   * @param cells - Zero-based grid positions in the order of the tested icons.
   * @param columns - Grid width in cells, including blank cells before distant artwork.
   * @returns Pixel buffers grouped by icon, variant and playback frame.
   */
  const capture = async (cells: readonly number[], columns = 32) => {
    const width = columns * size;
    const height = Math.ceil((Math.max(...cells) + 1) / columns) * size * 2;
    await page.setViewportSize({ width, height });
    const grid = renderToStaticMarkup(
      createElement(
        "main",
        null,
        cells.flatMap((cell, i) =>
          variants.map((variant, row) =>
            createElement(Icon, {
              key: names[i] + variant,
              name: names[i]!,
              variant,
              size,
              duration,
              trigger: "manual",
              style: {
                position: "absolute",
                left: (cell % columns) * size,
                top: (Math.floor(cell / columns) * 2 + row) * size,
              },
            }),
          ),
        ),
      ),
    );
    await page.setContent(
      "<style>" + productionCss + "body{margin:0;color:#194acf}</style>" + grid,
    );
    const still = async (): Promise<Buffer> =>
      PNG.sync.read(await page.screenshot({ scale: "css" })).data;
    const frames: Buffer[] = [await still()];
    for (const play of [true, false]) {
      await playCompactGrid(page, duration, play, undefined, frames);
      frames.push(await still());
    }
    return cells.map((cell) =>
      variants.map((_, row) => {
        const index = cell + (Math.floor(cell / columns) + row) * columns;
        return frames.map(
          (data): Buffer => cropRaster({ data, width, height }, index, size, columns).data,
        );
      }),
    );
  };
  const strip = await capture([1, 14, 15, 2, 5, 8, 11, 18, 21, 24, 27]);
  const grid = await capture([59, 127, 207, 39, 88, 104, 110, 126, 128, 167, 204]);
  const distant = await capture(
    [43, 45, 47, 1, 7, 13, 18, 21, 32, 36, 40].map((column) => 24 * 48 + column),
    48,
  );
  for (const [i, name] of names.entries()) {
    for (const [v, variant] of variants.entries()) {
      const frames = strip[i]![v]!;
      const label = name + " " + variant;
      expect(frames[0]!.equals(frames.at(-1)!), label).toBe(true);
      expect(frames[0]!.equals(frames[(frames.length - 1) / 2]!), label).toBe(false);
      const distinct = new Set(frames.map((frame) => frame.toString("base64")));
      expect.soft(distinct.size, label).toBeGreaterThan(2);
      for (const [position, sample] of Object.entries({ grid, distant })) {
        const differences = frames.flatMap((frame, j) =>
          frame.equals(sample[i]![v]![j]!) ? [] : [j],
        );
        expect.soft(differences, label + " " + position).toEqual([]);
      }
    }
  }
});

for (const dpr of [1, 2]) {
  test.describe(`12px column playback at DPR ${dpr}`, () => {
    test.use({ deviceScaleFactor: dpr });
    test("keeps edges stable across consecutive even and odd column playback", async ({ page }) => {
      const size = 12;
      const columns = 32;
      const width = columns * size;
      const height = 18 * 2 * size;
      const variants = ["duotone", "layered"] as const;
      /**
       * Reproduce the two outside columns of the editing grid. The lower
       * hanging indent extends the odd column's repaint past the folder.
       */
      const cells = [
        ["folder", 0, 3],
        ["folder-archive", 1, 3],
        ["text-align-end", 30, 6],
        ["text-align-justify", 31, 6],
        ["hanging-indent", 1, 11],
      ] as const;
      await Promise.all(cells.map(([name]) => preloadIcon(name)));
      await page.setViewportSize({ width, height });
      const grid = renderToStaticMarkup(
        createElement(
          "main",
          null,
          cells.flatMap(([name, column, row]) =>
            variants.map((variant, offset) =>
              createElement(
                "div",
                {
                  key: name + variant,
                  style: {
                    position: "absolute",
                    display: "flex",
                    left: column * size,
                    top: (row * 2 + offset) * size,
                  },
                },
                createElement(Icon, { name, size, variant, trigger: "manual" }),
              ),
            ),
          ),
        ),
      );
      const html =
        "<style>" + productionCss + "body{margin:0;color:#194acf;line-height:0}</style>" + grid;
      const capture = async (stationary: readonly IconName[]) => {
        const still = async (): Promise<Buffer> => PNG.sync.read(await page.screenshot()).data;
        const frames = [await still()];
        for (const play of [true, false]) {
          await playCompactGrid(page, 320, play, stationary, frames, "device");
          frames.push(await still());
        }
        return cells
          .filter(([name]) => name === "folder" || name === "text-align-justify")
          .flatMap(([name, column, row]) =>
            variants.map((variant, offset) => ({
              name,
              variant,
              pixels: frames.map(
                (data): Buffer =>
                  cropRaster(
                    { data, width: width * dpr, height: height * dpr },
                    (row * 2 + offset) * columns + column,
                    size * dpr,
                    columns,
                  ).data,
              ),
            })),
          );
      };
      await page.setContent(html);
      const together = await capture([]);
      await page.setContent(html);
      for (const parity of [0, 1]) {
        const stationary = cells
          .filter(([, column]) => column % 2 !== parity)
          .map(([name]) => name);
        const actual = await capture(stationary);
        for (const [i, { name, variant, pixels }] of actual.entries()) {
          const reference = together[i]!.pixels;
          const held = stationary.includes(name);
          const label = name + " " + variant + (held ? " at rest" : " in motion");
          const differences = pixels.flatMap((frame, j) =>
            frame.equals(reference[held ? 0 : j]!) ? [] : [j],
          );
          expect.soft(differences, label).toEqual([]);
          expect.soft(pixels[0]!.equals(pixels[(pixels.length - 1) / 2]!), label).toBe(held);
          expect.soft(pixels.at(-1)!.equals(reference[0]!), label).toBe(true);
        }
      }
    });
  });
}
