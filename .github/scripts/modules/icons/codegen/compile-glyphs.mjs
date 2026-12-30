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
 * Builds SVG artwork from the original, topology-compatible UFO contours.
 * Emits private pages in published codepoint order, with no component exports.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fontsRoot, packageRoot } from "../source.mjs";
import { inspectFontSource } from "../fonts/read-font-source.mjs";
import { compatibleSourceContours, contourSignedArea } from "../fonts/interpolate-icon-source.mjs";
import { contourSegments, flattenGlyphContours } from "../fonts/font-geometry.mjs";

const digits = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
/**
 * Number of consecutive codepoints in a private resource page.
 */
export const pageSize = 64;

/**
 * Encodes signed design units as five-bit groups with a continuation flag.
 * @param {number} value Rounded coordinate or axis delta.
 * @returns {string} Compact ASCII number.
 */
function encode(value) {
  let n = value < 0 ? -2 * value - 1 : 2 * value,
    text = "";
  while (n >= 32) {
    text += digits[32 + (n % 32)];
    n >>= 5;
  }
  return text + digits[n];
}

/**
 * Encodes positions and FILL deltas at 1/20 of a viewport unit. The four
 * optical deltas use three steps per value, with at most 0.075 units of
 * endpoint rounding. Keep the decoder in runtime/geometry.ts in sync.
 * @param {object} line One original outline contour.
 * @param {object} solid Corresponding filled contour.
 * @param {object[]} optical Compact and display pairs in weight order.
 * @returns {string} Closed path with a shared command sequence.
 */
function packContour(line, solid, optical) {
  const sizes = optical.map(contourSegments);
  const offsets = sizes.map(() => "");
  const previous = [0, 0],
    ends = contourSegments(solid);
  let data = "",
    changes = "";
  for (const [s, segment] of contourSegments(line).entries()) {
    for (let i = s === 0 ? 0 : 1; i < segment.length; i++) {
      if (i === 1) data += ["", "", ":", "@", "!"][segment.length];
      for (const axis of [0, 1]) {
        const value = Math.round((axis ? 800 - segment[i][axis] : segment[i][axis]) / 2);
        const end = Math.round((axis ? 800 - ends[s][i][axis] : ends[s][i][axis]) / 2);
        data += encode(value - previous[axis]);
        previous[axis] = value;
        changes += encode(end - value);
        for (const [k, segments] of sizes.entries()) {
          const coordinate = segments[s][i][axis];
          offsets[k] += encode(
            Math.round(((axis ? 800 - coordinate : coordinate) / 2 - (k % 2 ? end : value)) / 3),
          );
        }
      }
    }
  }
  return [data, ...[changes, ...offsets].map((v) => (/^0+$/u.test(v) ? "" : v))]
    .join(".")
    .replace(/\.+$/u, "");
}

/**
 * Keeps counters on the same nonzero path as their enclosing shape.
 * @param {object[]} contours Standard source contours.
 * @returns {number[][]} Ordered group of contour indices per moving part.
 */
export function partition(contours) {
  const polygons = flattenGlyphContours(contours, 0.65).contours;
  const shapes = contours
    .map((contour, i) => {
      const x = contour.points.map((p) => p.x),
        y = contour.points.map((p) => p.y);
      return {
        i,
        area: contourSignedArea(contour),
        x0: Math.min(...x),
        x1: Math.max(...x),
        y0: Math.min(...y),
        y1: Math.max(...y),
      };
    })
    .sort((a, b) => Math.abs(b.area) - Math.abs(a.area));
  const parts = [];
  for (const c of shapes) {
    const candidates = shapes.filter(
      (o) =>
        Math.abs(o.area) > Math.abs(c.area) &&
        o.x0 <= c.x0 &&
        o.y0 <= c.y0 &&
        o.x1 >= c.x1 &&
        o.y1 >= c.y1,
    );
    /**
     * An arrow inside a document counter is a new island of ink. Keeping it
     * attached to the border would animate the sheet instead of the arrow.
     */
    const container = candidates.reverse().find((o) => {
      const polygon = polygons[o.i];
      const samples = polygons[c.i];
      return (
        samples.filter(([x, y]) => {
          let inside = false;
          for (let k = 1; k < polygon.length; k++) {
            const [ax, ay] = polygon[k - 1],
              [bx, by] = polygon[k];
            if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
          }
          return inside;
        }).length >=
        samples.length * 0.75
      );
    });
    const owner =
      container && parts.find(({ outer }) => outer === container && c.area * outer.area < 0);
    if (owner) owner.items.push(c.i);
    else parts.push({ outer: c, items: [c.i] });
  }
  return parts.map((p) => p.items);
}

/**
 * Locate a feature geometrically on the standard master. Its compatible point
 * order carries the selection across sizes and weights, even for touching parts.
 * @param {object[]} contours Original contours.
 * @param {number[][]} groups Compound paths including their counters.
 * @returns {number[][]} Centers and spans in the 24-unit design space.
 */
export function landmarks(contours, groups) {
  return groups.map((group) => {
    const points = group.flatMap((i) => contours[i].points);
    const extents = ["x", "y"].map((key) => points.map((p) => p[key]));
    const [[l, r], [b, t]] = extents.map((v) => [Math.min(...v), Math.max(...v)]);
    const slope = points.reduce((sum, p) => sum + (p.x - (l + r) / 2) * (p.y - (b + t) / 2), 0);
    return [
      (l + r) / 80,
      20 - (b + t) / 80,
      (r - l) / 40,
      (t - b) / 40,
      Math.abs(slope) < 0.01 ? 0 : Math.sign(slope),
    ];
  });
}

/**
 * Resolve a role or an authored point of interest. Ties cannot depend on the
 * order in which the contours happened to appear in the source file.
 * @param {number[][]} boxes Feature landmarks.
 * @param {string} role Role or spatial selector.
 * @returns {number} Unambiguous part index.
 */
export function locate(boxes, role) {
  if (role === "body") return 0;
  const [kind, ...coords] = role.split(" ");
  const at = coords.map(Number);
  const scores = boxes.map(([x, y, w, h, slope]) => {
    switch (kind) {
      case "rising":
        return -slope;
      case "falling":
        return slope;
      case "left":
        return x;
      case "right":
        return -x;
      case "top":
        return y;
      case "bottom":
        return -y;
      case "smallest":
        return w * h;
      case "widest":
        return -w;
      case "tallest":
        return -h;
      case "center":
        return Math.hypot(x - 12, y - 12);
      case "ascending":
      case "descending":
      case "near":
        if (kind !== "near" && slope !== (kind === "ascending" ? 1 : -1)) return Infinity;
        return Math.hypot(x - at[0], y - at[1], ...at.slice(2).map((n, j) => n - [w, h][j]));
      default:
        throw new Error("Unknown feature " + role);
    }
  });
  const best = Math.min(...scores);
  if (
    !Number.isFinite(best) ||
    scores.filter((v) => Math.abs(v - best) < 1e-6).length !== 1 ||
    (kind === "near" && best > 2)
  )
    throw new Error("Missing or ambiguous feature " + role);
  return scores.indexOf(best);
}

/**
 * Compile a clipped highlight from local control points. These define only
 * a color boundary, always clipped by the original glyph's silhouette.
 * @param {object} cut Local light region and displacement.
 * @returns {Array} Clip and translation in the runtime format.
 */
function highlight({ regions, shift, opacity }) {
  const path = regions
    .map((region) => {
      if (region.length === 4 && typeof region[0] === "number") {
        const [x, y, r, b] = region;
        return "M" + x + " " + y + "H" + r + "V" + b + "H" + x + "Z";
      }
      return (
        region.map((v, i) => (i === 0 ? "M" : v.length === 4 ? "Q" : "L") + v.join(" ")).join("") +
        "Z"
      );
    })
    .join("");
  return [path, ...shift, ...(opacity === undefined ? [] : [opacity])];
}

/**
 * Compile a small-size mark from optical bounds. Shared symbols use a
 * single parametric primitive, independent of the surrounding glyph.
 * @param {object} mark Optical correction for a feature.
 * @param {object[]} contours Source compact outlines.
 * @returns {string} Path in the indicator viewport.
 */
function indicator({ box, kind }, contours) {
  const [x, y, r, b] = box;
  const cx = (x + r) / 2,
    cy = (y + b) / 2;
  if (kind === "fit") {
    const [[a, c], [d, e]] = ["x", "y"].map((key) => {
      const values = contours.flatMap((line) => line.points.map((p) => p[key]));
      return [Math.min(...values), Math.max(...values)];
    });
    if (a === c || d === e) throw new Error("Empty compact feature");
    const position = ([px, py]) =>
      [x + ((r - x) * (px - a)) / (c - a), b - ((b - y) * (py - d)) / (e - d)]
        .map((v) => Number(v.toFixed(2)))
        .join(" ");
    return contours
      .map((line) => {
        const segments = contourSegments(line);
        return (
          "M" +
          position(segments[0][0]) +
          segments
            .map(
              (seg) => ["", "", "L", "Q", "C"][seg.length] + seg.slice(1).map(position).join(" "),
            )
            .join("") +
          "Z"
        );
      })
      .join("");
  }
  if (kind === "window") {
    return (
      "M" +
      (x + 1) +
      " " +
      b +
      "H" +
      (r - 1) +
      "Q" +
      r +
      " " +
      b +
      " " +
      r +
      " " +
      (b - 1) +
      "V" +
      (y + 1) +
      "Q" +
      r +
      " " +
      y +
      " " +
      (r - 1) +
      " " +
      y +
      "H" +
      (x + 1) +
      "Q" +
      x +
      " " +
      y +
      " " +
      x +
      " " +
      (y + 1) +
      "V" +
      (b - 1) +
      "Q" +
      x +
      " " +
      b +
      " " +
      (x + 1) +
      " " +
      b +
      "ZM" +
      (x + 2) +
      " " +
      (b - 2) +
      "V" +
      (y + 2) +
      "H" +
      (r - 2) +
      "V" +
      (b - 2) +
      "Z"
    );
  }
  if (kind === "dot") {
    const a = (r - x) / 2;
    return (
      "M" +
      r +
      " " +
      cy +
      "A" +
      a +
      " " +
      a +
      " 0 1 1 " +
      x +
      " " +
      cy +
      "A" +
      a +
      " " +
      a +
      " 0 1 1 " +
      r +
      " " +
      cy +
      "Z"
    );
  }
  if (kind === "frame")
    return (
      indicator({ box }) +
      "M" +
      (x + 1) +
      " " +
      (y + 1) +
      "V" +
      (b - 1) +
      "H" +
      (r - 1) +
      "V" +
      (y + 1) +
      "Z"
    );
  if (kind === "diamond")
    return (
      "M" +
      cx +
      " " +
      y +
      "L" +
      r +
      " " +
      cy +
      "L" +
      cx +
      " " +
      b +
      "L" +
      x +
      " " +
      cy +
      "ZM" +
      (x + 3) +
      " " +
      cy +
      "L" +
      cx +
      " " +
      (b - 3) +
      "L" +
      (r - 3) +
      " " +
      cy +
      "L" +
      cx +
      " " +
      (y + 3) +
      "Z"
    );
  if (kind === "right" || kind === "left" || kind === "up" || kind === "down") {
    const [u, v] = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] }[kind];
    const reach = (u ? r - x : b - y) / 2;
    return (
      [
        [-reach, -1],
        [reach - 4, -1],
        [reach - 4, -4],
        [reach, 0],
        [reach - 4, 4],
        [reach - 4, 1],
        [-reach, 1],
      ]
        .map(([a, c], i) => (i ? "L" : "M") + (cx + u * a - v * c) + " " + (cy + v * a + u * c))
        .join("") + "Z"
    );
  }
  return "M" + x + " " + y + "H" + r + "V" + b + "H" + x + "Z";
}

/**
 * Bind semantic artwork to fresh outlines. No part IDs from the catalog
 * survive a rebuild. A deliberate assembly re-groups islands by landmarks.
 * @param {object} icon Canonical record with motion and paint intent.
 * @param {object[]} contours Standard filled master.
 * @param {object} directions Shared directions for recurring gestures.
 * @param {object[]} compact Compact outlines for optical corrections.
 * @returns {{groups:number[][],drawing:object}} Part order and runtime design.
 */
export function compileParts(icon, contours, directions, compact = contours) {
  const { action, motion, paint = {} } = icon;
  const { join, ink, wash, faint, pips, beam, pane, light, marks, ...detail } = paint;
  const raw =
    join &&
    landmarks(
      contours,
      contours.map((_, i) => [i]),
    );
  const groups = join
    ? join.map((row) => row.map((role) => locate(raw, role)))
    : partition(contours);
  if (groups.flat().length !== contours.length || new Set(groups.flat()).size !== contours.length)
    throw new Error("Invalid contour assembly");
  const boxes = landmarks(contours, groups);
  if (detail.divider) boxes.push([boxes[0][0], boxes[0][1], 0, boxes[0][3]]);
  const resolveTarget = (target) => {
    if (target === "all") return boxes.map((_, i) => i);
    if (target === "details") return boxes.slice(1).map((_, i) => i + 1);
    return [target].flat().map((role) => locate(boxes, role));
  };
  const axis = directions?.[action];
  const recipe =
    typeof motion === "number"
      ? { left: { x: -motion }, right: { x: motion }, up: { y: -motion }, down: { y: motion } }[
          axis
        ]
      : motion;
  if (!action || !recipe) throw new Error("Missing action or movement");
  const moves = [recipe].flat().map(({ target, origin, scale, delay, ...pose }) => {
    if (scale !== undefined) pose.sx = pose.sy = scale;

    if (delay !== undefined) pose.order = delay;
    const ids = resolveTarget(target ?? (boxes.length === 1 ? "all" : "details"));
    if (origin) {
      const [x, y, w, h] = boxes[ids[0]];
      const anchors = {
        feature: [x, y],
        base: [x, y + h / 2],
        cap: [x, y - h / 2],
        start: [x - w / 2, y],
        end: [x + w / 2, y],
        center: [12, 12],
      };
      pose.pivot = Array.isArray(origin)
        ? origin
        : anchors[origin].map((v) => Number(v.toFixed(3)));
    }
    if (!ids.length || !Object.keys(pose).length) throw new Error("Empty gesture");
    return [ids, pose];
  });
  const moving = moves.flatMap(([ids]) => ids);
  if (new Set(moving).size !== moving.length) throw new Error("Duplicate moving part");
  if (light) detail.facet = highlight(light);
  if (marks) {
    detail.indicators = {};
    for (const mark of marks) {
      const i = locate(boxes, mark.target);
      if (detail.indicators[i]) throw new Error("Repeated compact indicator");
      detail.indicators[i] = indicator(
        mark,
        groups[i]?.map((j) => compact[j]),
      );
    }
  }
  if (pips) detail.pips = resolveTarget(pips);
  const drawing = { groups: moves };
  if (ink) drawing.ink = resolveTarget(ink);
  if (wash) drawing.wash = locate(boxes, wash);
  if (faint) drawing.faint = resolveTarget(faint);
  if (beam) drawing.beam = beam;
  if (pane) drawing.pane = pane;
  if (Object.keys(detail).length) drawing.detail = detail;
  return { groups, drawing };
}

/**
 * Writes one import per bounded page. A part and its pose always travel together.
 * @param {object} source Validated catalog and font design.
 * @param {{input?:string,root?:string}} options Isolated font inputs and runtime output for fixture builds.
 * @returns {Promise<void>} Completed private page graph.
 */
export async function generateArtwork(
  source,
  { input = fontsRoot, root = resolve(packageRoot, "dist/runtime") } = {},
) {
  const font = await inspectFontSource({ fontsRoot: input });
  await mkdir(resolve(root, "pages"), { recursive: true });
  const routes = [],
    actions = [],
    batches = [],
    frequency = new Map();
  for (let start = 0; start < source.icons.length; start += pageSize) {
    const page = [];
    for (const icon of source.icons.slice(start, start + pageSize)) {
      const { name, action } = icon;
      try {
        const master = compatibleSourceContours({ source: font, glyphName: "miaixz." + name });
        const outline = master.get("outline-standard"),
          filled = master.get("filled-standard");
        const optical = [
          "outline-compact",
          "filled-compact",
          "outline-display",
          "filled-display",
        ].map((k) => master.get(k));
        const { groups, drawing } = compileParts(
          icon,
          filled,
          source.design.directions,
          optical[0],
        );
        const parts = groups.map((indices) =>
          indices
            .map((i) =>
              packContour(
                outline[i],
                filled[i],
                optical.map((group) => group[i]),
              ),
            )
            .join(";"),
        );
        actions.push(action);
        page.push([parts, drawing]);
        for (const part of parts)
          for (const contour of part.split(";")) {
            const key = contour.slice(contour.search(/[:!@]/u));
            frequency.set(key, (frequency.get(key) ?? 0) + 1);
          }
      } catch (cause) {
        throw new Error(name + " U+" + icon.codepoint.toString(16) + ": " + cause.message, {
          cause,
        });
      }
    }
    batches.push(page);
  }
  /**
   * Reuse translated contours without moving an icon's pose or origin into the dictionary.
   */
  const shared = [...frequency]
    .filter(([, count]) => count > 1)
    .map(([key]) => key)
    .sort();
  const lookup = new Map(shared.map((key, i) => [key, i]));
  await writeFile(resolve(root, "contours.js"), "export default " + JSON.stringify(shared) + ";\n");
  for (const page of batches) {
    for (const entry of page) {
      entry[0] = entry[0].map((part) =>
        part
          .split(";")
          .map((contour) => {
            const i = contour.search(/[:!@]/u);
            const ref = lookup.get(contour.slice(i));
            return ref === undefined ? contour : contour.slice(0, i) + "~" + ref.toString(36);
          })
          .join(";"),
      );
    }
    const file = "./pages/" + routes.length + ".js";
    await writeFile(
      resolve(root, file),
      'import contours from "../contours.js";\nconst page=' +
        JSON.stringify(page) +
        ";\nfor(const [parts] of page)for(let i=0;i<parts.length;i++)parts[i]=parts[i].replace(/~([0-9a-z]+)/g,(_,id)=>contours[parseInt(id,36)]);\nexport default page;\n",
    );
    routes.push('()=>import("' + file + '")');
  }
  const keys = [...new Set(actions)];
  const index = actions.map((action) => keys.indexOf(action));
  await writeFile(
    resolve(root, "routes.js"),
    [
      "export const pageSize=" + pageSize + ";",
      "export const pages=[" + routes.join(",") + "];",
      "const keys=" + JSON.stringify(keys) + ";",
      "export const actions=" + JSON.stringify(index) + ".map(i=>keys[i]);",
      "",
    ].join("\n"),
  );
}
