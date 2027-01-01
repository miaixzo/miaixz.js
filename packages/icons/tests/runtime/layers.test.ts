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
 * Exercises reviewed assignments against the real filled master, including
 * shapes where a symbol sits inside the negative space of another contour.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { expect, it } from "vitest";
import type { Drawing } from "../../src/runtime/layers.js";
import { resolveParts, ring, rectangle, panel, sheets } from "../../src/runtime/geometry.js";
import { resolveLayers, poseStyle } from "../../src/runtime/layers.js";
import { ICON_NAMES } from "../../src/values/icons.js";

/**
 * Loads the source tooling from the icon workspace.
 * @param file - Module relative to the icon tooling directory.
 * @returns Source helpers.
 */
const load = async (file: string) =>
  import(
    pathToFileURL(resolve(process.cwd(), "../../.github/scripts/modules/icons", file + ".mjs")).href
  );
const { compileParts, landmarks, locate, partition } = await load("codegen/compile-glyphs");
const { loadIconSource } = await load("source");
const { icons, design } = await loadIconSource();
const { parseGlif } = await load("fonts/read-font-source");
const { contourSegments } = await load("fonts/font-geometry");
const definitions = new Map<string, Drawing>();
const actions = new Map<string, string>();
const assignments = new Map<string, number[][]>();
for (const icon of icons) {
  const { name, action } = icon;
  const { contours } = parseGlif(
    readFileSync(
      resolve("src/assets/fonts/filled-standard.ufo/glyphs/miaixz." + name + ".glif"),
      "utf8",
    ),
  );
  const { groups, drawing } = compileParts(icon, contours, design.directions);
  definitions.set(name, drawing);
  assignments.set(name, groups);
  actions.set(name, action);
}
/**
 * Lookup the resolved part assignments in source order.
 * @param name - Canonical icon name.
 * @returns Movement and paint intent for the selected glyph.
 */
const drawingFor = (name: string) => definitions.get(name);

it("follows spatial features across contour permutations and rejects ties", () => {
  const left = [3, 5, 2, 2],
    right = [19, 5, 2, 2];
  expect(locate([left, right], "right")).toBe(1);
  expect(locate([right, left], "right")).toBe(0);
  expect(() => locate([left, right], "top")).toThrow(/ambiguous/u);
  expect(() => locate([left, right], "near 10 5")).toThrow(/Missing/u);
  const ring = (size: number) => ({
    closed: true,
    points: [
      [-size, -size],
      [size, -size],
      [size, size],
      [-size, size],
    ].map(([x, y]) => ({ x, y, type: "line" })),
  });
  const hole = ring(8);
  hole.points.reverse();
  expect(partition([hole, ring(10), ring(4)])).toEqual([[1, 0], [2]]);
});
/**
 * Reads the source design fixture.
 * @param name - Canonical name or published spelling.
 * @returns Local pigment region.
 */
const facetFor = (name: string) => drawingFor(name)?.detail?.facet;
/**
 * Reads the source design fixture.
 * @param name - Canonical name or published spelling.
 * @param i - Index in paint order.
 * @param path - Fallback master path.
 * @returns Adjusted or original path.
 */
const indicatorPath = (name: string, i: number, path: string) =>
  drawingFor(name)?.detail?.indicators?.[i] ?? path;
/**
 * Mirrors the production part boundaries without requiring generated dist files.
 * @param name - Existing icon with project-owned glyph contours.
 * @returns The feature plan in paint order.
 */
function inspect(name: string) {
  const xml = readFileSync(
    resolve(process.cwd(), "src/assets/fonts/filled-standard.ufo/glyphs/miaixz." + name + ".glif"),
    "utf8",
  );
  const { contours } = parseGlif(xml);
  const parts = assignments.get(name)!;
  const pairs = parts.map((indices) => {
    const set = indices.map((i) => {
      const segments = contourSegments(contours[i]) as number[][][];
      return ring(
        segments
          .map((seg, j) => seg.slice(j ? 1 : 0).flatMap(([x, y]) => [x! / 40, 20 - y! / 40]))
          .flatMap((v, j) => (j ? [v] : [v.slice(0, 2), v.slice(2)])),
      );
    });
    return [set, set, set];
  });
  return resolveLayers(drawingFor(name)!, resolveParts(!!drawingFor(name)?.detail?.divider, pairs));
}

it("requires every name to have a deliberate gesture and a finite small-size pose", () => {
  expect([...actions.keys()].sort()).toEqual(Object.keys(ICON_NAMES).sort());
  expect(Object.keys(ICON_NAMES).filter((name) => !drawingFor(name))).toEqual([]);
  const errors = [];
  for (const name of actions.keys()) {
    const plan = inspect(name);
    const drawing = drawingFor(name);
    if (drawing) {
      if (drawing.wash !== undefined && !plan[drawing.wash]) errors.push(name);
      for (const id of drawing.faint ?? [])
        if (!plan[id]?.faint || plan[id]?.front || plan[id]?.motion) errors.push(name);
      const ids = drawing.groups.flatMap(([parts]) => parts);
      const front = drawing.ink ?? ids;
      if (new Set(ids).size !== ids.length || !ids.length || !front.length) errors.push(name);
      for (const id of [...ids, ...front]) if (!plan[id]) errors.push(name);
      for (const [i, part] of plan.entries()) {
        if (!!part.motion !== ids.includes(i) || part.front !== front.includes(i))
          errors.push(name);
      }
      for (const [parts, pose] of drawing.groups) {
        if (!parts.length || !Object.keys(pose).length || "compact" in pose) errors.push(name);
        for (const i of parts) {
          if (plan[i]?.motion === pose || !plan[i]?.motion?.compact) errors.push(name);
        }
      }
    }
    if (plan.length === 1 && !facetFor(name)) errors.push(name);
    if (plan.length > 1 && plan.every((part) => part.front === plan[0]?.front)) errors.push(name);
    for (const { motion } of plan)
      if (motion) {
        for (const compact of [true, false])
          if (/NaN|Infinity/u.test(JSON.stringify(poseStyle(motion, compact)))) errors.push(name);
      }
  }
  expect(errors).toEqual([]);
}, 90000);

it("keeps diagonal arrowheads joined to their shafts throughout a resize", () => {
  const expand = inspect("maximize-diagonal");
  expect(expand.map((part) => part.front)).toEqual([false, true, true]);
  expect(expand[0]?.motion?.sx).toBeGreaterThan(1);
  for (const part of expand) expect(part.motion).toEqual(expand[0]?.motion);
  const shrink = inspect("minimize-diagonal");
  expect(shrink[0]?.motion?.x).toBeLessThan(0);
  expect(shrink[1]?.motion?.x).toBeGreaterThan(0);
  expect(shrink[2]?.motion).toEqual(shrink[0]?.motion);
  expect(shrink[3]?.motion).toEqual(shrink[1]?.motion);
});

it("slides the complete direction mark without pulling the swiping hand apart", () => {
  for (const side of ["left", "right"]) {
    const parts = inspect("swipe-" + side);
    const moving = parts.flatMap((part, index) => (part.motion ? [index] : []));
    expect(moving).toEqual(side === "left" ? [0, 4, 6] : [0, 5, 9]);
    for (const index of moving) expect(parts[index]?.motion).toEqual(parts[0]?.motion);
  }
});

it("presses the archive lid against its rim without crossing the label", () => {
  const parts = inspect("archive");
  expect(parts[1]?.motion?.sy).toBeLessThan(1);
  expect(parts[1]?.motion?.y ?? 0).toBe(0);
  expect(parts[2]?.motion).toBeUndefined();
});

it("keeps the crane standing while it lowers its neck and bill", () => {
  const crane = inspect("red-crowned-crane");
  expect(crane[1]?.motion?.angle).toBeGreaterThan(0);
  for (const index of [3, 6, 7]) expect(crane[index]?.motion).toEqual(crane[1]?.motion);
  for (const index of [0, 2, 4, 5]) expect(crane[index]?.motion).toBeUndefined();
});

it("keeps the save badges inside the lower label", () => {
  for (const name of ["save-plus", "save-check"]) {
    const parts = inspect(name);
    expect(parts[3]?.motion?.sy).toBeLessThan(1);
    expect(parts[3]?.motion).toEqual(parts[4]?.motion);
    expect(parts[3]?.motion?.y ?? 0).toBe(0);
  }
});

it("isolates arrow ink from document counters and keeps neighboring parts still", () => {
  for (const name of [
    "file-down",
    "file-up",
    "folder-up",
    "circle-arrow-left",
    "square-plus",
    "calendar-plus",
  ]) {
    const plan = inspect(name);
    expect(plan[0]?.motion, name).toBeUndefined();
    expect(
      plan.some((part) => !!part.motion),
      name,
    ).toBe(true);
  }
  expect(inspect("file-down").filter((p) => p.motion?.y)).toHaveLength(2);
  expect(inspect("file-up").some((p) => (p.motion?.y ?? 0) < 0)).toBe(true);
});
it("anchors moving parts to their own physical pivots", () => {
  const butterfly = inspect("butterfly");
  expect(butterfly[3]?.motion).toBeUndefined();
  expect(butterfly[0]?.motion?.angle).toBe(-(butterfly[1]?.motion?.angle ?? 0));
  expect(inspect("cat").filter((p) => p.motion?.sy === 0.22)).toHaveLength(2);
  expect(inspect("fish")[1]?.motion?.angle).toBeLessThan(0);
  expect(inspect("volume-high")[0]?.motion).toBeUndefined();
  expect(inspect("clock-hour-1")[0]?.motion).toBeUndefined();
  expect(inspect("cloud-rain").filter((p) => p.motion)).toHaveLength(3);
});

it("moves only the diagonal cancellation stroke even when it spans the full viewport", () => {
  for (const name of ["eye-off", "wifi-off", "volume-off", "camera-off", "alarm-clock-off"]) {
    const plan = inspect(name);
    const strike = plan.filter((p) => p.motion);
    expect(strike, name).toHaveLength(1);
    expect(strike[0]?.front, name).toBe(true);
  }
});

it("leaves the housing fixed while operating a mechanism", () => {
  for (const [name, moving] of [
    ["abacus", [5, 6, 7]],
    ["standing-fan", [1, 2, 4, 5, 6, 7]],
    ["fan", [1, 2, 3]],
    ["helicopter", [1, 6]],
    ["test-tube", [2]],
    ["file-pen", [2, 3]],
    ["panda", [1, 2, 8, 9]],
  ] as const) {
    expect(
      inspect(name).flatMap((p, i) => (p.motion ? [i] : [])),
      name,
    ).toEqual(moving);
  }
});

it("distinguishes a temperature symbol and vehicle wheels from an inset dial", () => {
  const temperature = inspect("celsius");
  expect(temperature.filter((p) => p.motion)).toHaveLength(1);
  expect(temperature[1]?.motion?.sx).toBeGreaterThan(1);
  const delivery = inspect("delivery-window");
  expect(delivery[1]?.motion).toBeUndefined();
  expect(delivery[2]?.motion).toBeUndefined();
  const badge = inspect("attendance-history");
  expect(badge[0]?.motion).toBeUndefined();
  expect(badge[5]?.motion?.pivot).toEqual(badge[6]?.motion?.pivot);
  expect(badge[5]?.motion?.angle).toBeGreaterThan(0);
});

it("keeps check-list rules and hourglass edges stable during playback", () => {
  const checklist = inspect("list-check");
  expect(checklist.flatMap((p, i) => (p.motion ? [i] : []))).toEqual([3, 4]);
  const sand = inspect("hourglass");
  expect(sand.slice(0, 4).every((p) => !p.motion)).toBe(true);
  expect(sand[4]?.motion?.sy).toBeGreaterThan(1);
  expect(sand[5]?.motion?.y).toBeGreaterThan(0);
});

it("keeps sync arrows, the drum and the percentage inside their own supports", () => {
  for (const [name, indices] of [
    ["diamond-percent", [1, 2, 3]],
    ["file-chart-pie", [1, 3]],
    ["washing-machine", [1, 3]],
    ["calendar-sync", [4, 5, 6, 7, 8, 9]],
    ["cloud-sync", [1, 2, 3, 4]],
    ["power", [1]],
    ["thermometer", [2]],
    ["battery-low", [1]],
    ["battery-full", [1]],
  ] as const) {
    const parts = inspect(name);
    expect(
      parts.flatMap(({ motion }, i) => (motion ? [i] : [])),
      name,
    ).toEqual(indices);
    expect(parts[0]?.motion, name).toBeUndefined();
  }
  expect(inspect("washing-machine")[3]?.motion?.pivot).toEqual([12, 14]);
  expect(inspect("calendar-sync")[4]?.motion?.pivot).toEqual([18, 17]);
});

it("draws different paint boundaries for related shapes and protects counters", () => {
  expect(facetFor("triangle-right")).not.toEqual(facetFor("play"));
  expect(facetFor("check-line")).not.toEqual(facetFor("confirm"));
  expect(facetFor("shield-half")?.[0]).toBe(facetFor("star-half")?.[0]);
  expect(facetFor("biceps-flexed")?.[2]).toBeLessThan(0);
  expect(facetFor("constructor")).toBeUndefined();
  expect(indicatorPath("layout-panel-left", 1, "")).toBe("M8 4H10V20H8Z");
  expect(indicatorPath("diamond-percent", 2, "")).not.toBe(indicatorPath("diamond-percent", 3, ""));
  expect(indicatorPath("diamond-percent", 9, "M0 0Z")).toBe("M0 0Z");
  expect(indicatorPath("shield", 0, "M1 1Z")).toBe("M1 1Z");
});

it("preserves signal strength, anchors the source and keeps each dashed wave aligned", () => {
  for (const [name, dot, count] of [
    ["wifi", 3, 3],
    ["wifi-high", 7, 3],
    ["wifi-low", 6, 2],
    ["wifi-zero", 5, 1],
  ] as const) {
    const waves = inspect(name);
    expect(waves[dot]?.motion).toBeUndefined();
    expect(waves[dot]?.front).toBe(true);
    expect(waves.filter((p) => p.front)).toHaveLength(count);
    expect(waves.filter((p) => p.motion?.order === 2)).toHaveLength(name === "wifi" ? 1 : 5);
    for (const wave of waves) if (wave.motion) expect(wave.motion.pivot).toEqual([12, 18]);
  }
  const radio = inspect("radio");
  expect(radio.flatMap((part, i) => (part.motion ? [i] : []))).toEqual([1, 2]);
  expect(radio[2]?.motion?.pivot).toEqual([5, 8.6]);
});

it("keeps the tape housing, the wheel stand and the swing beam at rest", () => {
  const tape = inspect("cassette-tape");
  expect(tape.slice(0, 2).every((p) => !p.motion)).toBe(true);
  expect(tape[2]?.motion?.pivot?.[0]).toBeLessThan(9);
  expect(tape[3]?.motion?.pivot?.[0]).toBeGreaterThan(15);
  const wheel = inspect("ferris-wheel");
  expect(wheel.slice(1, 4).every((p) => !p.motion)).toBe(true);
  for (const part of wheel.slice(4)) expect(part.motion?.pivot).toEqual(wheel[0]?.motion?.pivot);
  const swing = inspect("swing");
  expect(swing[0]?.motion).toBeUndefined();
  expect(swing[1]?.motion?.pivot).not.toEqual(swing[2]?.motion?.pivot);
  expect(swing[3]?.motion).toEqual(swing[4]?.motion);
});

it("keeps currency, sorting, and time cues independent of their supports", () => {
  for (const name of [
    "receipt-chf",
    "receipt-inr",
    "folder-cog",
    "circle-play",
    "image",
    "speaker",
    "scan-text",
  ]) {
    const plan = inspect(name);
    expect(plan[0]?.motion, name).toBeUndefined();
    expect(
      plan.some((p) => p.front && p.motion),
      name,
    ).toBe(true);
  }
  expect(inspect("arrow-up-a-z")[0]?.motion?.y).toBeLessThan(0);
  expect(inspect("sort-num-desc-down")[0]?.motion?.y).toBeGreaterThan(0);
  const noon = inspect("clock-hour-12");
  expect(noon[1]?.motion?.angle).toBeUndefined();
  expect(noon[1]?.motion?.sx).toBeGreaterThan(1);
  expect(noon[2]?.motion).toBeUndefined();
  expect(inspect("clock-hour-1")[1]?.motion?.angle).toBeLessThan(0);
  expect(inspect("clock-hour-11")[1]?.motion?.angle).toBeGreaterThan(0);
});

it("separates open and close arrowheads while preserving the frame and divider", () => {
  const arrows = new Set<string>();
  for (const edge of ["left", "right", "top", "bottom"]) {
    const axis = edge === "left" || edge === "right" ? "x" : "y";
    for (const action of ["open", "close"]) {
      const name = "panel-" + edge + "-" + action;
      const parts = inspect(name);
      const direction =
        (edge === "left" || edge === "top" ? 1 : -1) * (action === "close" ? -1 : 1);
      expect(parts[0]?.motion).toBeUndefined();
      expect(parts[1]?.motion?.[axis]).toEqual(parts[2]?.motion?.[axis]);
      expect(Math.sign(parts[2]?.motion?.[axis] ?? 0)).toBe(direction);
      expect(indicatorPath(name, 0, "master")).toBe("master");
      expect(indicatorPath(name, 1, "master")).toBe(
        edge === "left"
          ? "M6.2 4H7.8V20H6.2Z"
          : edge === "right"
            ? "M16.2 4H17.8V20H16.2Z"
            : "master",
      );
      arrows.add(indicatorPath(name, 2, "master"));
    }
  }
  expect(arrows.has("master")).toBe(false);
  expect(arrows.size).toBe(8);
});

it("animates only active bars, keeping the empty state on the baseline", () => {
  for (const [level, name] of [
    "signal-zero",
    "signal-low",
    "signal-medium",
    "signal-high",
    "signal",
  ].entries()) {
    const parts = inspect(name);
    expect(
      parts.filter((p) => p.faint),
      name,
    ).toHaveLength(4 - level);
    expect(
      parts.filter((p) => p.faint).every((p) => !p.front && !p.motion),
      name,
    ).toBe(true);
    expect(
      parts.filter((p) => p.front && p.motion),
      name,
    ).toHaveLength(Math.max(1, level));
    expect(!!parts[3]?.motion, name).toBe(level === 0);
  }
});

it("keeps paired triangle edges together and the pivot table grid still", () => {
  const star = inspect("hexagram");
  for (const [a, b, c] of [
    [0, 3, 4],
    [1, 2, 5],
  ] as const) {
    expect(star[a]?.motion).toEqual(star[b]?.motion);
    expect(star[a]?.motion).toEqual(star[c]?.motion);
    expect(star[a]?.front).toEqual(star[c]?.front);
  }
  expect(star[0]?.motion?.y).toBeLessThan(0);
  expect(star[1]?.motion?.y).toBeGreaterThan(0);
  const table = inspect("table-pivot");
  expect(table.slice(0, 4).every((p) => !p.motion)).toBe(true);
  expect(table.slice(4).every((p) => p.motion?.angle === -24)).toBe(true);
  expect(inspect("bug-play").flatMap((part, i) => (part.motion ? [i] : []))).toEqual([2]);
});

it("keeps each mechanism on the correct side of its bearing", () => {
  for (const [name, active] of [
    ["watermill", [3, 4]],
    ["pulley", [2, 3, 5]],
    ["drawbridge", [3, 4]],
    ["robot-arm", [2, 5, 6, 7]],
    ["drill", [2, 3, 4]],
    ["wind-turbine", [0, 1, 3]],
    ["cable-car", [0, 2, 3, 4, 5, 6]],
    ["webcam", [1]],
    ["instant-camera", [2, 3, 4, 5]],
    ["dashcam", [1]],
    ["ct-scanner", [2, 4]],
    ["file-search", [1, 3]],
    ["user-search", [2, 3]],
    ["zoom-in", [2, 3]],
    ["zoom-out", [2]],
    ["monitor-pause", [3, 4]],
    ["monitor-stop", [1]],
    ["monitor-check", [2, 4]],
    ["monitor-play", [1]],
    ["list-plus", [3, 4]],
    ["calendar-x", [2, 3]],
    ["file-lock", [3]],
    ["book-minus", [3]],
    ["face-nerd", [1, 2, 3]],
    ["face-angry", [1, 2, 3]],
    ["face-silly", [4, 5]],
    ["face-blush", [1, 2, 3]],
    ["beaker", [1]],
    ["test-tubes", [7, 8]],
    ["flask-conical", [2, 3]],
    ["factory", [1, 2, 3]],
    ["tally-5", [0]],
    ["git-merge-conflict", [5, 6]],
    ["qr-code", [3, 4, 5, 6, 7, 8, 9, 10, 11]],
  ] as const) {
    const parts = inspect(name);
    expect(
      parts.flatMap((p, i) => (p.motion ? [i] : [])),
      name,
    ).toEqual(active);
    expect(
      parts.some((p) => p.front && p.motion),
      name,
    ).toBe(true);
  }
  expect(inspect("watermill")[3]?.motion?.pivot).toEqual([16, 14]);
  expect(inspect("wind-turbine")[1]?.motion?.pivot).toEqual([12, 11]);
  const bridge = inspect("drawbridge");
  expect(bridge[3]?.motion?.pivot).toEqual([5, 16]);
  expect(bridge[4]?.motion?.pivot).toEqual([19, 16]);
  expect(bridge[3]?.motion?.angle).toBe(-(bridge[4]?.motion?.angle ?? 0));
  expect(inspect("test-tubes")[8]?.motion?.order).toBe(2);
  expect(inspect("face-nerd")[1]?.motion?.y).toBeLessThan(0);
  const angry = inspect("face-angry");
  expect(angry[1]?.motion?.sy).toBeGreaterThan(1);
  expect(angry[2]?.motion?.angle).toBeGreaterThan(0);
  expect(angry[3]?.motion?.angle).toBe(-angry[2]!.motion!.angle!);
  expect(angry[4]?.motion).toBeUndefined();
  expect(angry[5]?.motion).toBeUndefined();
});

it("preserves matching transforms through compact and standard playback", () => {
  for (const [name, a, b] of [
    ["drill-through", 1, 4],
    ["drill-through", 1, 5],
    ["door-open", 1, 3],
    ["plane-takeoff", 1, 6],
    ["notification-push", 3, 5],
    ["screen-share", 2, 3],
    ["monitor-check", 2, 4],
    ["calendar-search", 2, 5],
    ["ticket-x", 1, 2],
    ["database-plus", 4, 5],
    ["git-pr", 4, 7],
    ["arrow-down-to-line", 0, 2],
    ["cooking-pot", 1, 4],
    ["face-nerd", 1, 3],
    ["clapperboard", 1, 5],
    ["badge-euro", 1, 5],
    ["chart-line", 0, 3],
    ["chart-candlestick", 2, 5],
    ["chart-candlestick", 3, 6],
    ["chart-candlestick", 4, 7],
    ["music-notes-staff", 0, 4],
    ["calendar-exception", 3, 4],
    ["suspension-strap", 1, 3],
    ["suspension-strap", 2, 4],
    ["card-fan", 0, 6],
    ["card-fan", 4, 7],
    ["test-report", 4, 5],
    ["book-return", 3, 10],
    ["cloud-hail", 2, 5],
    ["mail-attachment", 0, 8],
    ["file-pen", 2, 3],
  ] as const) {
    const parts = inspect(name);
    for (const compact of [true, false]) {
      expect(poseStyle(parts[a]!.motion!, compact), name).toEqual(
        poseStyle(parts[b]!.motion!, compact),
      );
    }
  }
  for (const name of ["badge-euro", "circle-dollar-sign", "badge-japanese-yen"]) {
    const parts = inspect(name);
    expect(parts[0]?.motion).toBeUndefined();
    expect(parts.slice(1).every((p) => p.front && p.motion?.sx)).toBe(true);
  }
});

it("keeps arrows and stems on their signed travel axes", () => {
  for (const [name, i, x, y] of [
    ["square-arrow-out-ne", 1, 1, -1],
    ["square-arrow-out-nw", 1, -1, -1],
    ["arrow-down-left", 0, -1, 1],
    ["drill-through", 1, 1, 1],
    ["arrow-down-right", 0, 1, 1],
    ["circle-chevron-left", 1, -1, 0],
    ["book-down", 3, 0, 1],
    ["corner-left-down", 1, 0, 1],
    ["chevrons-right-left", 0, -1, 0],
    ["chevrons-down-up", 0, 0, -1],
  ] as const) {
    const move = inspect(name)[i]?.motion;
    expect([Math.sign(move?.x ?? 0), Math.sign(move?.y ?? 0)], name).toEqual([x, y]);
  }
});

it("fits the same motion to the actual gap inside equal-sized frames", () => {
  const box = [rectangle(2, 2, 22, 22), rectangle(4, 4, 20, 20)];
  const sample = (x: number) => {
    const path = [rectangle(x, 9, x + 4, 15)];
    return resolveLayers(
      drawingFor("circle-chevron-right")!,
      resolveParts(false, [
        [box, box],
        [path, path],
      ]),
    )[1]!;
  };
  const narrow = sample(15),
    open = sample(10);
  expect(narrow.gap).toBeLessThan(open.gap);
  expect(narrow.motion?.compact).toBeLessThan(open.motion!.compact!);
  expect(poseStyle(narrow.motion!, false)).toEqual(poseStyle(open.motion!, false));
  expect(poseStyle(narrow.motion!, true)).not.toEqual(poseStyle(open.motion!, true));
});

it("moves the rows or columns toward a fixed alignment guide", () => {
  for (const [name, axis, sign] of [
    ["align-h-start", "x", -1],
    ["align-h-end", "x", 1],
    ["align-v-start", "y", -1],
    ["align-v-end", "y", 1],
    ["align-h-just-start", "x", -1],
    ["align-h-just-end", "x", 1],
    ["align-v-just-start", "y", -1],
    ["align-v-just-end", "y", 1],
  ] as const) {
    const parts = inspect(name);
    expect(parts.at(-1)?.motion, name).toBeUndefined();
    expect(parts.at(-1)?.front, name).toBe(false);
    for (const [index, row] of parts.slice(0, -1).entries()) {
      expect(Math.sign(row.motion?.[axis] ?? 0), name).toBe(sign);
      expect(row.motion?.[axis === "x" ? "y" : "x"], name).toBeUndefined();
      expect(row.front, name + " " + index).toBe(true);
    }
  }
});

it("keeps small dials on their own axes and rain below the clouds", () => {
  for (const [name, rim, needle, center] of [
    ["mail-clock", 2, 3, [12, 15.4]],
    ["calendar-clock", 1, 5, [18, 16.75]],
    ["time-trial", 0, 2, [10, 13]],
    ["file-clock", 1, 3, [12, 14]],
    ["folder-clock", 1, 2, [12, 13]],
  ] as const) {
    const plan = inspect(name);
    expect(plan[needle]?.motion?.pivot, name).toEqual(center);
    expect(plan[rim]?.motion?.angle, name).toBeUndefined();
    expect(plan[0]?.motion, name).toBeUndefined();
  }
  const rain = inspect("cloud-moon-rain");
  expect(rain.slice(0, 2).every((part) => !part.motion)).toBe(true);
  expect(rain.slice(2).every((part) => (part.motion?.y ?? 0) > 0)).toBe(true);
  expect(rain[3]!.motion!.y).toBeLessThan(rain[4]!.motion!.y!);
});

it("keeps the housing still while the working assembly moves", () => {
  for (const [name, fixed, active] of [
    ["hydraulic-press", [0, 1, 2, 3, 4], [5, 6]],
    ["water-meter", [0, 1, 3, 4], [2]],
    ["door-open", [0, 2], [1, 3]],
    ["time-zone", [0, 1, 2, 3], [4, 5]],
    ["drill-through", [0, 2, 3], [1, 4, 5]],
    ["lamp", [0, 1, 2], [3, 4]],
    ["screen-share", [0, 1, 4], [2, 3]],
  ] as const) {
    const parts = inspect(name);
    expect(
      parts.flatMap((p, i) => (p.motion ? [] : [i])),
      name,
    ).toEqual(fixed);
    expect(
      parts.flatMap((p, i) => (p.motion ? [i] : [])),
      name,
    ).toEqual(active);
  }
  expect(actions.get("drill-through")).toBe("se");
  expect(inspect("hydraulic-press")[5]?.motion?.y).toBeGreaterThan(0);
  expect(inspect("hydraulic-press")[6]?.motion?.sy).toBeGreaterThan(1);
});

it("keeps the housing, supports and ground still while the working parts move", () => {
  for (const [name, moving] of [
    ["coffee-table", [0]],
    ["mouse", [1, 2]],
    ["monitor", [0]],
    ["plunger", [1, 2, 3, 4]],
    ["lungs", [0, 1, 2, 3]],
    ["voicemail", [0, 1]],
    ["stamp", [0, 1]],
    ["smartphone", [2]],
  ] as const) {
    const plan = inspect(name);
    expect(
      plan.flatMap((part, i) => (part.motion ? [i] : [])),
      name,
    ).toEqual(moving);
    expect(plan.filter((part) => part.front && part.motion).length, name).toBeGreaterThan(0);
  }
  const lungs = inspect("lungs");
  expect(lungs[0]?.motion).toEqual(lungs[2]?.motion);
  expect(lungs[1]?.motion).toEqual(lungs[3]?.motion);
  expect(lungs[0]?.motion?.pivot?.[0]).toBeGreaterThan(lungs[1]!.motion!.pivot![0]);
  expect(inspect("mouse")[2]!.motion!.y).toBeGreaterThan(0);
  expect(inspect("mouse")[1]?.motion).toEqual(inspect("mouse")[2]?.motion);
  expect(inspect("stamp")[1]!.motion!.y).toBeGreaterThan(0);
});

it("rolls each wheel around its own hub without pulling it away from the chassis", () => {
  for (const [name, rear, front] of [
    ["car", 2, 3],
    ["tractor", 1, 2],
    ["tricycle", 1, 0],
  ] as const) {
    const parts = inspect(name);
    const left = parts[rear]!.motion!,
      right = parts[front]!.motion!;
    expect(left.pivot![0], name).toBeLessThan(right.pivot![0]);
    expect(left.x, name).toBeGreaterThan(0);
    expect(
      parts.every(({ motion }) => motion?.x === left.x && motion?.compact === left.compact),
      name,
    ).toBe(true);
    expect(
      parts.filter(({ motion }) => motion?.angle),
      name,
    ).toHaveLength(2);
  }
  const tractor = inspect("tractor");
  expect(tractor[1]!.motion!.angle).toBeLessThan(tractor[2]!.motion!.angle!);
});

it("turns clock hands together and checks the list in reading order", () => {
  const clock = inspect("clock-tower");
  expect(clock[7]?.motion?.pivot).toEqual([12, 11]);
  expect(clock[7]?.motion).toEqual(clock[8]?.motion);
  expect(clock.slice(0, 7).every((p) => !p.motion)).toBe(true);
  const checks = inspect("list-checks");
  for (const [index, pair, order] of [
    [3, 8, 0],
    [5, 6, 1],
    [4, 7, 2],
  ] as const) {
    expect(checks[index]?.motion?.order ?? 0).toBe(order);
    expect(checks[index]?.motion).toEqual(checks[pair]?.motion);
  }
  expect(checks.slice(0, 3).every((p) => !p.motion)).toBe(true);
});

it("keeps arrows, vents and radio waves anchored to their own structures", () => {
  const key = inspect("key-page-up");
  expect(key[2]?.motion?.y).toBeLessThan(0);
  for (const i of [5, 6]) expect(key[i]?.motion).toEqual(key[2]?.motion);
  for (const i of [0, 1, 3, 4]) expect(key[i]?.motion).toBeUndefined();
  const vent = inspect("air-vent");
  expect(vent[0]?.motion).toBeUndefined();
  expect([3, 2, 1].map((i) => vent[i]?.motion?.order ?? 0)).toEqual([0, 1, 2]);
  const radio = inspect("radio-tower");
  expect(radio[1]?.motion).toEqual(radio[2]?.motion);
  expect(radio[4]?.motion).toEqual(radio[5]?.motion);
  expect(radio[1]?.motion?.order).toBe(1);
  for (const i of [0, 3, 6, 7]) expect(radio[i]?.motion).toBeUndefined();
  const hop = inspect("network-hop");
  expect(hop[4]?.motion?.y).toBeLessThan(0);
  expect(hop[3]?.motion?.order).toBe(1);
});

it("keeps a loaded tank upright and rolls only the two wheels", () => {
  const truck = inspect("tanker-truck");
  expect(truck.filter(({ motion }) => motion?.angle)).toHaveLength(2);
  expect(truck[0]?.motion?.angle).toBeUndefined();
  expect(truck[1]?.motion?.angle).toBeUndefined();
  expect(truck[4]?.motion?.pivot?.[0]).toBeGreaterThan(truck[3]!.motion!.pivot![0]);
  expect(truck.every(({ motion }) => motion?.x === truck[0]?.motion?.x)).toBe(true);
});

it("keeps the housing steady when ticking, lifting a lid or sliding a button", () => {
  for (const name of ["clock", "trash-bin-empty", "toggle-left", "toggle-right", "eye"]) {
    const parts = inspect(name);
    expect(parts[0]?.motion, name).toBeUndefined();
    expect(parts[1]?.motion, name).toBeDefined();
  }
  expect(inspect("clock")[1]?.motion?.pivot).toEqual([12, 12]);
  expect(inspect("toggle-left")[1]?.motion?.x).toBeGreaterThan(0);
  expect(inspect("toggle-right")[1]?.motion?.x).toBeLessThan(0);
});

it("keeps each magnifying glass intact and each alarm mark independent", () => {
  for (const [name, lens, handle] of [
    ["book-search", 1, 4],
    ["map-pin-search", 1, 3],
    ["scan-search", 0, 5],
  ] as const) {
    const parts = inspect(name);
    expect(parts[lens]?.motion, name).toBeDefined();
    expect(parts[lens]?.motion, name).toEqual(parts[handle]?.motion);
  }
  expect(inspect("alarm-clock-minus").flatMap((p, i) => (p.motion ? [i] : []))).toEqual([5]);
});

it("rejects missing part assignments instead of guessing from the gesture", () => {
  expect(drawingFor("unknown")).toBeUndefined();
});
it("keeps the QR finder dots centered instead of scaling them around a common pivot", () => {
  const qr = inspect("scan-qr-code");
  for (const i of [4, 5, 6]) expect(qr[i]?.motion).toBeUndefined();
  for (const i of [11, 12, 13]) {
    expect(qr[i]?.motion?.sx).toBeGreaterThan(1);
    expect(qr[i]?.motion?.pivot).toBeUndefined();
  }
  expect(qr[7]?.motion?.order).toBeGreaterThan(qr[12]!.motion!.order!);
});

it("opens the mail flap above its hinge and keeps a horizontal alarm minus at both sizes", () => {
  const flap = inspect("mail")[1]!.motion!;
  const minus = inspect("alarm-clock-minus")[5]!.motion!;
  for (const compact of [true, false]) {
    expect(poseStyle(flap, compact)["--miaixz-icon-art-move"]).toContain("scale(1,-");
    const transform = poseStyle(minus, compact)["--miaixz-icon-art-move"];
    const ratio = transform.match(/scale\(([\d.]+),([\d.]+)\)/u)!;
    expect(5.5 * Number(ratio[1])).toBeGreaterThan(2 * 1.6 * Number(ratio[2]));
  }
});

it("keeps suspended cabins level while rotating the wheel around its hub", () => {
  const wheel = inspect("ferris-wheel");
  for (const c of wheel.slice(4, 10)) {
    expect(c.motion?.level).toBe(true);
    expect(c.motion?.angle).toBe(wheel[0]?.motion?.angle);
    expect(c.motion?.compact).toBe(wheel[0]?.motion?.compact);
  }
  for (const spoke of wheel.slice(10)) expect(spoke.motion?.level).toBeUndefined();
});

it("pulls the exposed audio tape toward the winding hub and winds the video reel back", () => {
  const audio = inspect("cassette-tape"),
    video = inspect("videotape");
  expect(audio[4]?.motion?.sx).toBeGreaterThan(1);
  expect(audio[2]?.motion?.sx).toBeLessThan(1);
  expect(video[2]?.motion?.sx).toBeGreaterThan(1);
  expect(video[3]?.motion?.sx).toBeLessThan(1);
});

it("keeps hour and minute travel proportional and preserves the third axis on the page", () => {
  const clock = inspect("clock-hour-9");
  expect(clock[1]?.motion?.angle).toBe(12 * clock[2]!.motion!.angle!);
  expect(inspect("file-axis-3d")[2]?.motion).toBeUndefined();
  const [left, right] = inspect("file-axis-3d").slice(3);
  expect(left?.motion?.pivot).toEqual(right?.motion?.pivot);
  expect(left?.motion?.sx).not.toEqual(right?.motion?.sx);
});

it("holds the paper still while crossing out a print and then retracts it", () => {
  const printer = inspect("printer-x");
  expect(printer[0]?.motion).toBeUndefined();
  expect(printer[1]?.motion?.y).toBeLessThan(0);
  expect(printer[1]?.motion?.order).toBeGreaterThan(0);
  expect(printer[3]?.motion).toEqual(printer[4]?.motion);
});

it("lights a single connected surface across the spokes and the reader head", () => {
  for (const name of [
    "ferris-wheel",
    "turntable",
    "sliders-vertical",
    "scan-barcode",
    "midi-port",
  ]) {
    expect(drawingFor(name)?.beam, name).toHaveLength(4);
  }
});

it("sweeps through the upper-left radar echo even in the 12px drawing", () => {
  const parts = inspect("radar");
  const beam = parts[3]!.motion!;
  for (const compact of [true, false]) {
    const pose = poseStyle(beam, compact)["--miaixz-icon-art-move"];
    const degrees = Number(pose.match(/rotate\(([-.\d]+)deg/u)![1]);
    expect(degrees).toBeLessThan(-96);
    expect(degrees).toBeGreaterThan(-110);
  }
  expect(parts[4]?.motion?.order).toBeGreaterThan(2);
});

it("derives sheets and rails from moved edges and reordered counters", () => {
  const outer = rectangle(1, 2, 22, 22),
    left = rectangle(3, 4, 9, 20),
    right = rectangle(11, 4, 20, 20);
  const frame = (edge = outer, second = right) =>
    resolveParts(true, [
      [
        [edge, left, second],
        [second, edge, left],
        [left, second, edge],
      ],
    ]);
  const [body, bar] = frame();
  expect(new Set(bar).size).toBe(1);
  expect(bar![2]).toBe(rectangle(9, 4, 11, 20).path);
  const [wider, shift] = frame(rectangle(0, 2, 23, 22), rectangle(13, 4, 20, 20));
  expect(sheets(wider!).cover).not.toEqual(sheets(body!).cover);
  expect(panel(body!, bar!, "left").paper).not.toEqual(panel(body!, shift!, "left").paper);
  expect(() => frame(outer, left)).toThrow(/aperture/u);
});

it("moves complete exit and time arrows without shifting the surrounding frames", () => {
  for (const name of [
    "clock-arrow-up",
    "clock-arrow-down",
    "clock-arrow-left",
    "clock-arrow-right",
  ]) {
    const [dial, hands, tip, shaft] = inspect(name);
    expect(dial?.motion, name).toBeUndefined();
    expect(hands?.motion, name).toBeUndefined();
    expect(tip?.motion, name).toBeDefined();
    expect(shaft?.motion?.x, name).toBe(tip?.motion?.x);
    expect(shaft?.motion?.y, name).toBe(tip?.motion?.y);
  }
  const exit = inspect("emergency-exit");
  expect(exit[3]?.motion).toBeUndefined();
  expect(exit[2]?.motion?.x).toBeGreaterThan(0);
  expect(exit[5]?.motion?.x).toBe(exit[2]?.motion?.x);
  expect(exit[6]?.motion?.x).toBe(exit[2]?.motion?.x);
});

it("keeps both hands together on the bar and both feet grounded in a squat", () => {
  const pull = inspect("pullup");
  expect(pull[0]?.motion).toBeUndefined();
  expect(pull[1]?.motion?.y).toBeLessThan(0);
  expect(pull[3]?.motion?.y).toBe(pull[4]?.motion?.y);
  const squat = inspect("squat");
  expect(squat[0]?.motion?.y).toBeGreaterThan(0);
  expect(squat[1]?.motion?.sy).toBeLessThan(1);
  expect(squat[2]?.motion?.pivot).toEqual(squat[1]?.motion?.pivot);
});

it("keeps the two sides of each redo tip together and leaves history dots fixed", () => {
  for (const name of ["redo-circular", "redo-dot", "redo-forward"]) {
    const [, first, second] = inspect(name);
    expect(first?.motion, name).toBeDefined();
    expect(second?.motion, name).toEqual(first?.motion);
    expect(first?.front && second?.front, name).toBe(true);
  }
  for (const name of ["redo-dot", "undo-dot"]) {
    const dot = inspect(name).at(-1);
    expect(dot?.motion, name).toBeUndefined();
    expect(dot?.front, name).toBe(true);
  }
});

it("pivots the woodpecker's eye and beak with the head while the wing rests", () => {
  const [body, perch, head, wing, beak, , eye] = inspect("woodpecker");
  expect(head?.motion?.angle).toBeGreaterThan(0);
  expect(eye?.motion).toEqual(head?.motion);
  expect(beak?.motion).toEqual(head?.motion);
  for (const fixed of [body, perch, wing]) expect(fixed?.motion).toBeUndefined();
});

it("moves the scroll thumb and fork carriage without lifting their supports", () => {
  const [thumb, left, right] = inspect("scroll-thumb");
  expect(thumb?.motion?.y).toBeGreaterThan(0);
  expect(left?.motion).toBeUndefined();
  expect(right?.motion).toBeUndefined();

  const truck = inspect("forklift");
  expect(truck[2]?.motion?.y).toBeLessThan(0);
  expect(truck[5]?.motion).toEqual(truck[2]?.motion);
  for (const i of [0, 1, 3, 4]) expect(truck[i]?.motion).toBeUndefined();
});

it("keeps each edge marker in one piece while the waveform stays fixed", () => {
  for (const name of ["rising-edge", "falling-edge"]) {
    const parts = inspect(name);
    for (const i of [0, 1, 2]) expect(parts[i]?.motion, name).toBeUndefined();
    expect(parts[3]?.motion?.y, name).toBeDefined();
    expect(parts[4]?.motion, name).toEqual(parts[3]?.motion);
    expect(Math.sign(parts[3]!.motion!.y!), name).toBe(name === "rising-edge" ? -1 : 1);
  }
});

it("raises the arms from opposite shoulders and keeps the lifter grounded", () => {
  const parts = inspect("person-lift");
  for (const i of [0, 2, 3, 5]) expect(parts[i]?.motion).toBeUndefined();
  expect(parts[1]?.motion?.angle).toBeGreaterThan(0);
  expect(parts[4]?.motion?.angle).toBeLessThan(0);
  expect(parts[6]?.motion).toEqual(parts[1]?.motion);
  expect(parts[7]?.motion).toEqual(parts[4]?.motion);
});

it("turns both tangent circles together while preserving separate pigments", () => {
  const [first, second] = inspect("tangent-circles");
  expect(first?.motion?.angle).toBeDefined();
  expect(first?.motion?.pivot).toEqual([12, 12]);
  expect(second?.motion).toEqual(first?.motion);
  expect(second?.front).not.toBe(first?.front);
});

it("turns all urchin spines together and keeps the shell still", () => {
  const [shell, spine, ...others] = inspect("urchin");
  expect(shell?.motion).toBeUndefined();
  expect(spine?.motion?.angle).toBeDefined();
  for (const part of others) expect(part.motion).toEqual(spine?.motion);
});

it("pulses the share endpoints in place without pulling them off their links", () => {
  const [lower, upper, source, top, bottom] = inspect("share-nodes");
  for (const fixed of [lower, upper, source]) expect(fixed?.motion).toBeUndefined();
  expect(top?.motion?.sy).toBeGreaterThan(1);
  expect(bottom?.motion?.sy).toBeGreaterThan(1);
  expect(top?.motion?.pivot?.[1]).toBeLessThan(8);
  expect(bottom?.motion?.pivot?.[1]).toBeGreaterThan(16);
});

it("moves the package lens with its handle while leaving the carton seam in place", () => {
  const [box, lid, lens, seam, handle] = inspect("package-search");
  for (const fixed of [box, lid, seam]) expect(fixed?.motion).toBeUndefined();
  expect(lens?.motion?.sx).toBeGreaterThan(1);
  expect(handle?.motion).toEqual(lens?.motion);
});

it("keeps the divider hinge and measuring arc fixed as the legs spread", () => {
  const [arc, left, right, cap] = inspect("divider-compass");
  expect(arc?.motion).toBeUndefined();
  expect(cap?.motion).toBeUndefined();
  expect(left?.motion?.angle).toBeGreaterThan(0);
  expect(right?.motion?.angle).toBeLessThan(0);
  expect(left?.motion?.pivot).toEqual([11, 5.8]);
  expect(right?.motion?.pivot).toEqual(left?.motion?.pivot);
});

it("preserves the normal angle and keeps the two lines visually distinct", () => {
  const [surface, normal] = inspect("normal-line");
  expect(normal?.motion?.angle).toBeDefined();
  expect(surface?.motion).toEqual(normal?.motion);
  expect(normal?.front).not.toBe(surface?.front);
});

it("keeps the reminder dots inside the frame as the center dot leads the pulse", () => {
  const [frame, stem, hand, right, left, center] = inspect("remind");
  for (const fixed of [frame, stem, hand]) expect(fixed?.motion).toBeUndefined();
  expect(center?.motion?.y).toBeGreaterThan(0);
  expect(left?.motion?.y).toBeGreaterThan(0);
  expect(left?.motion?.y).toBeLessThan(center!.motion!.y!);
  expect(right?.motion).toEqual(left?.motion);
  expect(left?.motion?.order).toBeGreaterThan(center?.motion?.order ?? 0);
});

it("presses the dropper without moving the neck and spreads the liquid above the floor", () => {
  const [bottle, neck, collar, stem, liquid] = inspect("dropper-bottle");
  expect(bottle?.motion).toBeUndefined();
  expect(neck?.motion).toBeUndefined();
  expect(stem?.motion?.y).toBeGreaterThan(0);
  expect(collar?.motion).toEqual(stem?.motion);
  expect(liquid?.motion?.order).toBeGreaterThan(0);
  expect(liquid?.motion?.sx).toBeGreaterThan(1);
  expect(liquid?.motion?.y).toBeLessThan(0);
});

it("moves all eight sun rays around the fixed disk while the thermometer rises", () => {
  const [tube, bulb, sun, column, first, ...rays] = inspect("thermometer-sun");
  for (const fixed of [tube, bulb, sun]) expect(fixed?.motion).toBeUndefined();
  expect(column?.motion?.sy).toBeGreaterThan(1);
  expect(first?.motion?.angle).toBeDefined();
  expect(rays).toHaveLength(7);
  for (const ray of rays) expect(ray.motion).toEqual(first?.motion);
});

it("keeps each curl with its own wind line", () => {
  const [middle, top, bottom, lowerCurl, upperCurl, middleCurl] = inspect("wind");
  expect(middle?.motion?.x).toBeGreaterThan(0);
  expect(middleCurl?.motion).toEqual(middle?.motion);
  expect(upperCurl?.motion).toEqual(top?.motion);
  expect(lowerCurl?.motion).toEqual(bottom?.motion);
  expect(top?.motion?.pivot).not.toEqual(bottom?.motion?.pivot);
});

it("keeps the quote heads and tails together as they fan apart", () => {
  const [bubble, left, right, tailLeft, tailRight] = inspect("msg-square-quote");
  expect(bubble?.motion).toBeUndefined();
  expect(left?.motion?.x).toBeLessThan(0);
  expect(right?.motion?.x).toBeGreaterThan(0);
  expect(tailLeft?.motion).toEqual(left?.motion);
  expect(tailRight?.motion).toEqual(right?.motion);
});

it("lifts the complete backup arrow without tilting a database tier", () => {
  const [body, lid, upper, lower, rim, tip, stem] = inspect("database-backup");
  for (const fixed of [body, lid, upper, lower, rim]) expect(fixed?.motion).toBeUndefined();
  expect(tip?.motion?.y).toBeLessThan(0);
  expect(stem?.motion).toEqual(tip?.motion);
  expect(tip?.front && stem?.front).toBe(true);
});

it("slides only the column knobs along their own rails", () => {
  const [frame, divider, lower, upper, left, right] = inspect("columns-settings");
  for (const fixed of [frame, divider, lower, upper]) expect(fixed?.motion).toBeUndefined();
  expect(right?.motion?.x).toBeLessThan(0);
  expect(left?.motion?.x).toBeGreaterThan(0);
});

it("advances a film frame between stationary perforations", () => {
  const [frame, left, right, divider, ...holes] = inspect("film");
  for (const fixed of [frame, left, right, ...holes]) expect(fixed?.motion).toBeUndefined();
  expect(divider?.motion?.y).toBeDefined();
  expect(divider?.motion?.x).toBeUndefined();
});

it("turns the entire cam around its bearing and leaves the axle fixed", () => {
  const [bearing, first, second, third] = inspect("cam");
  expect(bearing?.motion).toBeUndefined();
  expect(first?.motion?.pivot).toEqual([11.1, 12.95]);
  expect(second?.motion).toEqual(first?.motion);
  expect(third?.motion).toEqual(first?.motion);
});

it("keeps the Swiss currency letters intact as they turn", () => {
  const [first, ...others] = inspect("swiss-franc");
  expect(first?.motion?.sx).toBeLessThan(1);
  for (const letter of others) expect(letter.motion).toEqual(first?.motion);
});

it("rewinds the clock hands around their dial without shifting the arrow", () => {
  const [arrow, dial, left, right, hand] = inspect("rotate-ccw-clock");
  for (const part of [arrow, left, right]) expect(part?.motion).toBeUndefined();
  expect(hand?.motion?.angle).toBeLessThan(0);
  expect(dial?.motion).toBeUndefined();
  expect(hand?.motion?.pivot).toEqual([13.35, 11.25]);
});

it("keeps the mesh connected while changing its perspective", () => {
  const [left, right, base, stem, line, diagonal, edge] = inspect("triangulate-face");
  for (const side of [left, right, base]) expect(side?.motion).toEqual(stem?.motion);
  expect(stem?.motion?.pivot).toBeDefined();
  expect(line?.motion).toEqual(stem?.motion);
  expect(diagonal?.motion).toEqual(stem?.motion);
  expect(edge?.motion).toEqual(stem?.motion);
});

it("turns the lion's eyes and muzzle together inside its stationary mane", () => {
  const lion = inspect("lion");
  for (const part of lion.slice(0, 9)) expect(part.motion).toBeUndefined();
  const face = lion.slice(9);
  expect(face).toHaveLength(4);
  expect(face[0]?.motion?.pivot).toEqual([12, 12]);
  for (const part of face) expect(part.motion).toEqual(face[0]?.motion);
});

it("lights the barrier stripes in sequence without retracting either leg", () => {
  const [bar, right, left, end, middle, start] = inspect("construction");
  for (const part of [bar, right, left]) expect(part?.motion).toBeUndefined();
  expect(start?.motion?.sx).toBeLessThan(1);
  expect(middle?.motion?.order).toBeGreaterThan(start?.motion?.order ?? 0);
  expect(end?.motion?.order).toBeGreaterThan(middle!.motion!.order!);
});

it("sweeps the DVI contacts by column inside the stationary socket", () => {
  const [socket, slot, lower, upper, first, last, topLast, bottomFirst] = inspect("dvi");
  expect(socket?.motion).toBeUndefined();
  expect(slot?.motion).toBeUndefined();
  for (const [a, b] of [
    [first, bottomFirst],
    [upper, lower],
    [topLast, last],
  ]) {
    expect(a?.motion?.sx).toBeLessThan(1);
    expect(a?.motion?.order).toEqual(b?.motion?.order);
    expect(a?.motion?.pivot?.[0]).toBeCloseTo(b!.motion!.pivot![0]!);
    expect(a?.motion?.pivot?.[1]).toBeLessThan(b!.motion!.pivot![1]!);
  }
});

it("expands all four safe-area brackets without moving the content", () => {
  const [body, upper, lower, ...corners] = inspect("layout-safe-area");
  for (const part of [body, upper, lower]) expect(part?.motion).toBeUndefined();
  expect(corners).toHaveLength(8);
  expect(corners[0]?.motion?.sx).toBeGreaterThan(1);
  for (const part of corners) expect(part.motion).toEqual(corners[0]?.motion);
});

it("opens the cave from the ground without separating the walls from the roof", () => {
  const [floor, opening, ...walls] = inspect("cave");
  for (const part of [floor, ...walls]) expect(part?.motion).toBeUndefined();
  expect(opening?.motion?.sy).toBeGreaterThan(1);
  expect(opening?.motion?.pivot?.[1]).toBeGreaterThan(19);
});

it("splits grid rows and widens grid-2x2 columns inside their original frame", () => {
  const [frame, column, row] = inspect("grid");
  const [square, vertical, horizontal] = inspect("grid-2x2");
  expect(frame?.motion).toBeUndefined();
  expect(square?.motion).toBeUndefined();
  expect(column?.motion).toBeUndefined();
  expect(horizontal?.motion).toBeUndefined();
  expect(row?.front).toBe(true);
  expect(vertical?.front).toBe(true);
  expect(row?.motion?.y).toBeLessThan(0);
  expect(vertical?.motion?.x).toBeGreaterThan(0);
});

it("redistributes votes above a stationary meeting stand", () => {
  const poll = inspect("meeting-poll");
  for (const i of [6, 0, 1]) {
    const bar = poll[i]!;
    expect(bar.front).toBe(true);
    expect(bar.motion?.pivot?.[1]).toBeCloseTo(14, 0);
    if (i === 0) expect(bar.motion?.sy).toBeLessThan(1);
    else expect(bar.motion?.sy).toBeGreaterThan(1);
  }
  for (const i of [2, 3, 4, 5]) expect(poll[i]?.motion).toBeUndefined();
});

it("keeps the cross table cell connected to its moving column", () => {
  const [frame, column, header, cell] = inspect("table-cross");
  expect(frame?.motion).toBeUndefined();
  expect(column?.motion?.x).toBeLessThan(0);
  expect(header?.motion?.y).toBeLessThan(0);
  expect(cell?.motion?.pivot?.[0]).toBeGreaterThan(18);
  expect(cell?.motion?.sx).toBeGreaterThan(1);
});

it("swings both ends of the soda straw around the stationary lid", () => {
  const [cup, lid, bend, stem] = inspect("cup-soda");
  expect(cup?.motion).toBeUndefined();
  expect(lid?.motion).toBeUndefined();
  expect(bend?.motion?.pivot?.[1]).toBeCloseTo(7, 0);
  expect(bend?.motion?.angle).toBeLessThan(0);
  expect(stem?.motion).toEqual(bend?.motion);
});

it("raises the display split without lifting the monitor or its stand", () => {
  const [frame, split, base, neck, button] = inspect("all-in-one");
  for (const fixed of [frame, base, neck, button]) expect(fixed?.motion).toBeUndefined();
  expect(split?.motion?.y).toBeLessThan(-2);
  expect(split?.motion?.sx).toBeLessThan(1);
});

it("sweeps the charge indicator above the extending power reserve", () => {
  const [body, port, reserve, mark] = inspect("power-bank");
  for (const fixed of [body, port]) expect(fixed?.motion).toBeUndefined();
  expect(mark?.motion?.angle).toBeGreaterThan(0);
  expect(mark?.motion?.pivot?.[1]).toBeCloseTo(15, 0);
  expect(reserve?.motion?.sx).toBeGreaterThan(1);
  expect(reserve?.motion?.pivot?.[0]).toBeGreaterThan(15);
});

it("slides both handles with the wardrobe seam and leaves the shelf level", () => {
  const [frame, shelf, seam, left, leg, foot, right] = inspect("wardrobe");
  for (const fixed of [frame, shelf, leg, foot]) expect(fixed?.motion).toBeUndefined();
  expect(seam?.motion?.x).toBeGreaterThan(0);
  expect(left?.motion).toEqual(seam?.motion);
  expect(right?.motion).toEqual(seam?.motion);
});

it("raises the paired height marks along a fixed measurement axis", () => {
  const [axis, bar, cap, tick, tip, shaft] = inspect("benchmark-height");
  for (const fixed of [axis, cap, tip, shaft]) expect(fixed?.motion).toBeUndefined();
  expect(bar?.motion?.y).toBeLessThan(0);
  expect(tick?.motion?.y).toBe(bar?.motion?.y);
  expect(tick?.motion?.sx).toBeLessThan(1);
});

it("sweeps the vest reflectors from opposite edges in sequence", () => {
  const vest = inspect("safety-vest");
  expect(vest.filter((part) => part.motion)).toHaveLength(2);
  const upper = vest[2]?.motion,
    lower = vest[3]?.motion;
  expect(upper?.pivot?.[0]).toBeLessThan(5);
  expect(lower?.pivot?.[0]).toBeGreaterThan(19);
  expect(upper?.sx).toBeLessThan(1);
  expect(lower?.sx).toBeLessThan(1);
  expect(lower?.order).toBeGreaterThan(0);
});

it("opens the cylinder rim from the rear edge without translating the shell", () => {
  const [shell, rim] = inspect("cylinder");
  expect(shell?.motion).toBeUndefined();
  expect(rim?.motion?.sy).toBeGreaterThan(1);
  expect(rim?.motion?.pivot?.[1]).toBeLessThan(4);
  expect(rim?.motion?.y).toBeUndefined();
});

it("draws up the blind from below while the cord extends from its guide", () => {
  const [frame, bottom, lower, upper, top, cord, pull, guide, elbow] = inspect("blinds");
  for (const fixed of [frame, guide, elbow]) expect(fixed?.motion).toBeUndefined();
  expect(cord?.motion?.pivot?.[1]).toBeCloseTo(4.5);
  expect(cord?.motion?.sy).toBeGreaterThan(1);
  expect(pull?.motion).toEqual(cord?.motion);
  const slats = [top, upper, lower, bottom];
  for (const [i, slat] of slats.entries()) {
    expect(slat?.front).toBe(true);
    expect(slat?.motion?.sy).toBeLessThan(1);
    expect(slat?.motion?.y).toBeLessThan(i ? slats[i - 1]!.motion!.y! : 0);
  }
});

it("retracts the inner stroke toward its left tip inside the stationary outline", () => {
  const [base, slope, stroke, right, left] = inspect("stroke-outline");
  for (const side of [base, slope, right, left]) expect(side?.motion).toBeUndefined();
  expect(stroke?.motion?.pivot?.[0]).toBeCloseTo(5.5, 0);
  expect(stroke?.motion?.sx).toBeLessThan(0.7);
  expect(stroke?.motion?.angle).toBeLessThan(0);
});

it("lowers the drainage level along the receiver wall without dragging the tube", () => {
  const [receiver, tube, level, bend] = inspect("drainage");
  for (const fixed of [receiver, tube, bend]) expect(fixed?.motion).toBeUndefined();
  expect(level?.front).toBe(true);
  expect(level?.motion?.y).toBeGreaterThan(3);
  expect(level?.motion?.pivot?.[0]).toBeCloseTo(6.3, 0);
  expect(level?.motion?.sx).toBeLessThan(1);
});

it("advances the wizard fields from opposite edges without splitting the bottom row", () => {
  const [frame, header, field, lower, first, next, tail] = inspect("form-wizard");
  for (const fixed of [frame, header, first, next]) expect(fixed?.motion).toBeUndefined();
  expect(field?.motion?.pivot?.[0]).toBeLessThan(5);
  expect(field?.motion?.sx).toBeLessThan(1);
  expect(lower?.motion?.pivot?.[0]).toBeGreaterThan(19);
  expect(lower?.motion?.order).toBeGreaterThan(0);
  expect(lower?.motion?.y).toBeLessThan(0);
  expect(tail?.motion).toEqual(lower?.motion);
});

it("tilts the camera at its lens mount and closes the aperture clear of the page fold", () => {
  const [page, camera, fold, lens] = inspect("file-video-camera");
  for (const fixed of [page, fold]) expect(fixed?.motion).toBeUndefined();
  expect(camera?.motion?.pivot?.[0]).toBeCloseTo(13.4);
  expect(camera?.motion?.angle).toBeGreaterThan(0);
  expect(lens?.motion?.angle).toEqual(camera?.motion?.angle);
  expect(lens?.motion?.pivot).toEqual(camera?.motion?.pivot);
  expect(lens?.motion?.y).toEqual(camera?.motion?.y);
  expect(lens?.motion?.sy).toBeLessThan(1);
});

it("depresses the register keys in order before the offset confirmation button settles", () => {
  const parts = inspect("point-of-sale");
  for (const shell of parts.slice(0, 8)) expect(shell.motion).toBeUndefined();
  const [first, second, confirm] = parts.slice(8);
  for (const key of [first, second, confirm]) {
    expect(key?.motion?.y).toBeGreaterThan(1);
    expect(key?.front).toBe(true);
  }
  expect(first?.motion?.order).toBeUndefined();
  expect(second?.motion?.order).toBeGreaterThan(0);
  expect(confirm?.motion?.order).toBeGreaterThan(second!.motion!.order!);
  expect(confirm?.motion?.x).toBeLessThan(0);
});

it("seats the disk shutter before the two check strokes settle together", () => {
  const [disk, label, shutter, arm, tip] = inspect("save-check");
  expect(disk?.motion).toBeUndefined();
  expect(label?.motion).toBeUndefined();
  expect(shutter?.motion?.sy).toBeGreaterThan(1);
  expect(arm?.motion?.order).toBeGreaterThan(0);
  expect(tip?.motion).toEqual(arm?.motion);
});

it("withdraws the shutter while the plus opens inside the fixed disk label", () => {
  const [disk, label, shutter, stem, bar] = inspect("save-plus");
  expect(disk?.motion).toBeUndefined();
  expect(label?.motion).toBeUndefined();
  expect(shutter?.motion?.sy).toBeLessThan(1);
  expect(stem?.motion?.sx).toBeGreaterThan(1);
  expect(bar?.motion).toEqual(stem?.motion);
});

it("folds the cubicle partition inward without pulling apart the walls", () => {
  const parts = inspect("cubicle");
  for (const part of parts.slice(0, 6)) expect(part.motion).toBeUndefined();
  expect(parts[6]?.motion?.angle).toBeGreaterThan(0);
  expect(parts[6]?.motion?.pivot?.[0]).toBeCloseTo(11.1, 0);
  expect(parts[7]?.motion?.x).toBeGreaterThan(0);
});

it("delivers the second item over its own marker and keeps the first in place", () => {
  const [first, gift, join, left, right] = inspect("buy-one-get-one");
  for (const part of [first, join, left]) expect(part?.motion).toBeUndefined();
  expect(gift?.motion?.y).toBeGreaterThan(1);
  expect(right?.motion?.order).toBeGreaterThan(0);
});

it("seats the escrow shackle inside an unbroken hexagon", () => {
  const [lock, shackle, ...rim] = inspect("escrow");
  for (const part of [lock, ...rim]) expect(part?.motion).toBeUndefined();
  expect(shackle?.motion?.sy).toBeLessThan(1);
  expect(shackle?.motion?.pivot?.[1]).toBeCloseTo(11, 0);
});

it("erases the whiteboard stroke toward the writing edge without moving the stand", () => {
  const [board, right, left, stroke, support] = inspect("whiteboard");
  expect(drawingFor("whiteboard")?.detail?.snap).toBe(true);
  for (const part of [board, right, left, support]) expect(part?.motion).toBeUndefined();
  expect(stroke?.motion?.sx).toBeLessThan(0.7);
  expect(stroke?.motion?.pivot?.[0]).toBeLessThan(8);
});

it("pulls a legible minus away from the stationary database rim", () => {
  const parts = inspect("database-minus");
  for (const part of parts.slice(0, 4)) expect(part.motion).toBeUndefined();
  expect(parts[4]?.motion?.x).toBeGreaterThan(1);
  expect(parts[4]?.motion?.sx).toBeGreaterThan(0.7);
});

it("retracts the combo columns to their baseline under a fixed trend line", () => {
  const parts = inspect("combo-chart");
  for (const index of [0, 1, 3, 4, 6]) expect(parts[index]?.motion).toBeUndefined();
  for (const index of [5, 2, 7]) {
    expect(parts[index]?.motion?.sy).toBeLessThan(1);
    expect(parts[index]?.motion?.pivot?.[1]).toBeCloseTo(20.2, 0);
  }
});

it("draws the USB-C tongue into the fixed port without closing its opening", () => {
  const [port, tongue] = inspect("usb-c-port");
  expect(port?.motion).toBeUndefined();
  expect(tongue?.motion?.sx).toBeLessThan(0.85);
  expect(tongue?.motion?.pivot?.[0]).toBeCloseTo(12, 0);
});

it("presses the file seal toward the ribbon while holding the folded corner", () => {
  const [page, seal, fold] = inspect("file-badge");
  for (const part of [page, fold]) expect(part?.motion).toBeUndefined();
  expect(seal?.motion?.sy).toBeLessThan(1);
  expect(seal?.motion?.pivot?.[1]).toBeGreaterThan(16);
});

it("clears the middle row for the list arrow and preserves the end stop", () => {
  const [bottom, line, top, stop, head, shaft, ...dots] = inspect("list-end");
  for (const part of [bottom, top, stop, ...dots]) expect(part?.motion).toBeUndefined();
  expect(line?.motion?.sx).toBeLessThan(1);
  expect(head?.motion?.x).toBeLessThan(-2);
  expect(shaft?.motion).toEqual(head?.motion);
});

it("separates the overline from the cap without moving the letter", () => {
  const [cap, rule, stem] = inspect("overline");
  expect(rule?.motion?.y).toBeLessThan(-1);
  for (const part of [cap, stem]) expect(part?.motion).toBeUndefined();
});

it("keeps a horizontal bar at the center of the dimming star", () => {
  const [star, minus] = inspect("star-minus");
  expect(star?.motion?.fade).toBeLessThan(1);
  expect(minus?.motion?.sx).toBeGreaterThan(1);
  expect(minus?.front).toBe(true);
});

it("breaks the fuse filament from one contact while both leads stay fixed", () => {
  const [shell, left, right, wire] = inspect("fuse");
  for (const part of [left, right]) expect(part?.motion).toBeUndefined();
  expect(shell?.motion?.sy).toBeGreaterThan(1);
  expect(wire?.motion?.order).toBeGreaterThan(0);
  expect(wire?.motion?.pivot?.[0]).toBeLessThan(9);
  expect(wire?.motion?.sx).toBeLessThan(0.6);
});

it("blinks the dialog title before the message contracts from the other end", () => {
  const [frame, message, title, foot] = inspect("dialog");
  for (const part of [frame, foot]) expect(part?.motion).toBeUndefined();
  expect(title?.motion?.pivot?.[0]).toBeLessThan(7);
  expect(message?.motion?.pivot?.[0]).toBeGreaterThan(17);
  expect(message?.motion?.order).toBeGreaterThan(0);
});

it("keeps the required mark assembled as the field makes room for it", () => {
  const [box, line, stem, bar, slash] = inspect("required-field");
  expect(box?.motion).toBeUndefined();
  expect(line?.motion?.sx).toBeLessThan(1);
  expect(stem?.motion?.angle).toBeDefined();
  expect(bar?.motion).toEqual(stem?.motion);
  expect(slash?.motion).toEqual(stem?.motion);
});

it("redistributes the crowd dots without shifting any map boundary", () => {
  const parts = inspect("crowd-density");
  for (const [i, part] of parts.entries()) {
    if (i >= 4 && i <= 7) expect(part.motion?.y).toBeDefined();
    else expect(part.motion).toBeUndefined();
  }
});

it("turns the BMI needle at the top of the scale while leaving the height ruler still", () => {
  const parts = inspect("bmi");
  for (const i of [0, 1, 2, 3, 5]) expect(parts[i]?.motion).toBeUndefined();
  const needle = parts[4]!;
  expect(needle.front).toBe(true);
  expect(needle.motion?.angle).toBeGreaterThan(40);
  expect(needle.motion?.pivot?.[1]).toBeCloseTo(13, 0);
});

it("meters the two signal contacts without stretching the sound card bracket", () => {
  const parts = inspect("sound-card");
  for (const part of parts.slice(0, 5)) expect(part.motion).toBeUndefined();
  expect(parts[5]?.motion?.sy).toBeGreaterThan(1);
  expect(parts[6]?.motion?.order).toBeGreaterThan(0);
  expect(parts[6]?.motion?.sy).toBeGreaterThan(parts[5]!.motion!.sy!);
});

it("keeps the floor lamp seated as its shade tilts about the neck", () => {
  const [shade, base, stem] = inspect("lamp-floor");
  expect(base?.motion).toBeUndefined();
  expect(stem?.motion).toBeUndefined();
  expect(shade?.motion?.pivot?.[1]).toBeCloseTo(11, 0);
  expect(shade?.motion?.angle).toBeDefined();
});

it("slides the section cut along the posts with its direction mark intact", () => {
  const [right, cut, left, arrow, end] = inspect("section-line");
  for (const post of [left, right]) expect(post?.motion).toBeUndefined();
  expect(cut?.motion?.y).toBeGreaterThan(2);
  expect(arrow?.motion).toEqual(cut?.motion);
  expect(end?.motion).toEqual(cut?.motion);
});

it("keeps the fracture continuous while the side branch grows from its root", () => {
  const parts = inspect("surface-crack");
  const branch = parts[5]!;
  expect(branch.motion?.pivot?.[0]).toBeCloseTo(11, 0);
  expect(branch.motion?.sx).toBeLessThan(0.7);
  for (const i of [3, 4, 8, 9]) {
    expect(parts[i]?.front).toBe(true);
    expect(parts[i]?.motion).toBeUndefined();
  }
});

it("moves the pen barrel, nib and clip together along a fixed baseline", () => {
  const [body, line, clip, nib] = inspect("pen-line");
  expect(line?.motion).toBeUndefined();
  expect(body?.motion?.x).toBeGreaterThan(2);
  expect(clip?.motion).toEqual(body?.motion);
  expect(nib?.motion).toEqual(body?.motion);
});

it("keeps both earpieces attached throughout hang-up", () => {
  const parts = inspect("call-end");
  expect(parts[0]?.motion?.y).toBeGreaterThan(2);
  for (const part of parts) expect(part.motion).toEqual(parts[0]?.motion);
});

it("extends the heat exchanger coil without distorting its enclosure or inlet", () => {
  const parts = inspect("heat-exchanger");
  for (const i of [0, 2, 4, 7]) expect(parts[i]?.motion).toBeUndefined();
  expect(parts[1]?.motion?.sy).toBeGreaterThan(1);
  for (const i of [3, 5, 6]) expect(parts[i]?.motion).toEqual(parts[1]?.motion);
});

it("opens all eight strokes of the page frame together around a stationary sheet", () => {
  const [page, ...corners] = inspect("fit-page");
  expect(page?.motion).toBeUndefined();
  expect(corners).toHaveLength(8);
  expect(corners[0]?.motion?.sx).toBeGreaterThan(1);
  for (const part of corners) expect(part.motion).toEqual(corners[0]?.motion);
});

it("focuses the selection lens and handle together inside fixed corner guides", () => {
  const [lens, handle, ...guides] = inspect("fit-selection");
  expect(lens?.motion?.sx).toBeGreaterThan(1);
  expect(handle?.motion).toEqual(lens?.motion);
  for (const guide of guides) expect(guide.motion).toBeUndefined();
});

it("keeps both arrowheads clear of the fit guides at full extension", () => {
  for (const [name, axis] of [
    ["fit-width", "sx"],
    ["fit-height", "sy"],
  ] as const) {
    const [start, end, shaft, ...tips] = inspect(name);
    expect(start?.motion).toBeUndefined();
    expect(end?.motion).toBeUndefined();
    expect(shaft?.motion?.[axis]).toBeGreaterThan(1);
    expect(shaft?.motion?.[axis]).toBeLessThan(1.2);
    for (const tip of tips) expect(tip.motion).toEqual(shaft?.motion);
  }
});

it("widens both strokes of the equals sign without closing the gap", () => {
  const [lower, upper] = inspect("equal");
  expect(lower?.motion?.sx).toBeGreaterThan(1);
  expect(lower?.motion?.y ?? 0).toBe(0);
  expect(upper?.motion).toEqual(lower?.motion);
});

it("keeps the road sign readable as it turns around the fixed post", () => {
  const [sign, post] = inspect("signpost-big");
  expect(post?.motion).toBeUndefined();
  expect(sign?.motion?.sx).toBeGreaterThan(0.75);
  expect(sign?.motion?.sx).toBeLessThan(1);
  expect(sign?.motion?.pivot?.[0]).toBeCloseTo(12.3, 0);
});

it("keeps all three vent blades visible while they close in sequence", () => {
  for (const blade of inspect("air-vent").slice(1)) {
    expect(blade.motion?.sy).toBeGreaterThan(0.6);
    expect(blade.motion?.sy).toBeLessThan(1);
  }
});

it("extends the outlet of the funnel from its fixed rim", () => {
  const [funnel] = inspect("funnel");
  expect(funnel?.motion?.pivot?.[1]).toBeCloseTo(3, 0);
  expect(funnel?.motion?.sy).toBeGreaterThan(1);
  expect(funnel?.motion?.sx ?? 1).toBe(1);
});

it("keeps the slats distinct across the bindings of the rolled bamboo scroll", () => {
  const parts = inspect("scroll-bamboo");
  expect(parts[0]?.motion?.sx).toBeGreaterThan(0.8);
  expect(parts[0]?.motion?.sx).toBeLessThan(1);
  for (const part of parts) expect(part.motion).toEqual(parts[0]?.motion);
});

it.each([
  ["book-minus", 3],
  ["bookmark-minus", 1],
  ["clipboard-minus", 2],
  ["copy-minus", 2],
  ["diamond-minus", 1],
  ["file-minus", 2],
  ["sticky-note-minus", 2],
  ["ticket-minus", 1],
  ["bell-minus", 1],
  ["mail-minus", 2],
  ["user-minus", 2],
  ["user-round-minus", 2],
  ["git-branch-minus", 5],
] as const)("retains a horizontal stroke of at least 2.5 pixels for %s at 12px", (name, index) => {
  const parts = inspect(name);
  const mark = parts[index]!;
  expect(mark.front).toBe(true);
  expect(mark.motion).toBeDefined();
  const { contours } = parseGlif(
    readFileSync(
      resolve("src/assets/fonts/filled-compact.ufo/glyphs/miaixz." + name + ".glif"),
      "utf8",
    ),
  );
  const width = landmarks(contours, assignments.get(name)!)[index][2] as number;
  const scale = 1 + ((mark.motion?.sx ?? 1) - 1) * (mark.motion?.compact ?? 1);
  expect((width * scale) / 2).toBeGreaterThanOrEqual(2.5);
  for (const part of parts) if (part !== mark) expect(part.motion).toBeUndefined();
});

it.each(Object.keys(ICON_NAMES).filter((name) => name.endsWith("-x")))(
  "keeps both cancellation strokes of %s diagonal and centered on one pivot",
  (name) => {
    expect(drawingFor(name)?.detail?.indicators?.[0]).toBeUndefined();
    const strokes = inspect(name).filter((part) => part.front);
    expect(strokes).toHaveLength(2);
    const [a, b] = strokes.map((part) => part.motion!);
    expect(a?.pivot).toBeDefined();
    expect(a).toEqual(b);
    expect(Math.abs(a!.angle ?? 0)).toBeLessThanOrEqual(10);
    expect(Math.min(a!.sx ?? 1, a!.sy ?? 1)).toBeGreaterThanOrEqual(0.85);
  },
);

it("keeps the compact warning clear of the envelope flap", () => {
  const [envelope, flap, stem, dot] = inspect("mail-warning");
  expect(envelope?.motion).toBeUndefined();
  expect(flap?.motion).toBeUndefined();
  expect(stem?.motion?.y ?? 0).toBeGreaterThanOrEqual(0);
  expect(dot?.motion?.order).toBe(1);
  expect(dot?.motion?.sx).toBeLessThan(1.5);
});

it.each(["circle-ellipsis", "rectangle-ellipsis", "shield-ellipsis"])(
  "keeps three separate compact dots in %s with a staggered return",
  (name) => {
    const parts = inspect(name).filter((part) => part.front);
    expect(parts.map((part) => part.motion?.order ?? 0).sort()).toEqual([0, 1, 2]);
    const paths = Object.values(drawingFor(name)?.detail?.indicators ?? {});
    expect(new Set(paths).size).toBe(3);
    for (const part of parts) expect(part.motion?.y).toBeLessThan(0);
  },
);

it("lifts the castle gate from its sill without moving the towers", () => {
  const gate = inspect("castle").filter((part) => part.motion);
  expect(gate).toHaveLength(1);
  expect(gate[0]?.motion?.sy).toBeLessThan(1);
  expect(gate[0]?.motion?.pivot?.[1]).toBeCloseTo(13.5, 0);
});

it("keeps the T joined below the folded corner and off the page baseline", () => {
  const [page, fold, stem, bar] = inspect("file-type-corner");
  expect(page?.motion).toBeUndefined();
  expect(fold?.motion).toBeUndefined();
  expect(stem?.motion).toEqual(bar?.motion);
  expect(stem?.motion?.sy).toBeLessThan(1);
  expect(stem?.motion?.y).toBeGreaterThan(0);
});

it("nods the meeting host above the stationary shoulders", () => {
  const parts = inspect("meeting-host");
  expect(parts[1]?.motion?.y).toBeGreaterThan(0);
  expect(parts.filter((part) => part.motion)).toHaveLength(1);
});
