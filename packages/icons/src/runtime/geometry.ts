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
 * Decodes compatible outline and fill endpoints at the requested optical size.
 */

import { ICON_AXES } from "../values/design.js";

const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

/**
 * Expands one paired endpoint path. Coordinates are relative to the previous point.
 * @param contour - Compact coordinates produced by the artwork compiler.
 * @param optical - Clamped optical size.
 * @param fill - Normalized weight.
 * @param snap - Quantize indicator coordinates to quarter pixels.
 * @returns Outline and filled paths in a 24 unit viewport.
 */
function decode(contour: string, optical: number, fill: number, snap: boolean) {
  const [base, weight, compact, compactFill, display, displayFill] = contour.split(".");
  const { minimum, default: normal, maximum } = ICON_AXES.opsz;
  const streams = [
    base!,
    weight,
    optical < normal ? compact : display,
    optical < normal ? compactFill : displayFill,
  ];
  const ratio =
    optical < normal
      ? (normal - optical) / (normal - minimum)
      : (optical - normal) / (maximum - normal);
  const paths: number[][][] = [[], [], []],
    point = [0, 0],
    cursor = [0, 0, 0, 0];
  /**
   * Reads a signed, little-endian variable length value.
   * @param stream - Outline or fill-delta stream.
   * @returns Design units.
   */
  function read(stream: number) {
    const encoded = streams[stream];
    if (!encoded) return 0;
    let value = 0,
      shift = 0,
      chunk;
    do {
      const pos = cursor[stream]!;
      chunk = alphabet.indexOf(encoded[pos]!);
      if (chunk < 0 || shift > 20) throw new Error("Malformed SVG coordinates");
      cursor[stream] = pos + 1;
      value |= (chunk & 31) << shift;
      shift += 5;
    } while (chunk >= 32);
    return (value >>> 1) ^ -(value & 1);
  }
  while (cursor[0]! < base!.length) {
    const cmd = contour[cursor[0]!]!;
    const token = cmd === ":" ? "L" : cmd === "@" ? "Q" : cmd === "!" ? "C" : "";
    if (token) cursor[0] = cursor[0]! + 1;
    if (token || !paths[0]!.length) for (const path of paths) path.push([]);
    for (const axis of [0, 1]) {
      const v = point[axis]! + read(0);
      point[axis] = v;
      const w = v + read(1);
      const outline = v + ratio * 3 * read(2),
        solid = w + ratio * 3 * read(3);
      for (const [i, n] of [outline, solid, outline + (solid - outline) * fill].entries()) {
        paths[i]!.at(-1)!.push(snap ? Math.round(n / 10) / 2 : Math.round(n * 50) / 1000);
      }
    }
  }
  return paths;
}

/**
 * Retain numeric commands for clipping, illumination and collision tests.
 * @param commands - A move followed by line, quadratic or cubic segments.
 * @returns Closed path with extrema of the control polygon.
 */
export function ring(commands: number[][]) {
  const xs: number[] = [],
    ys: number[] = [];
  const path =
    commands
      .map((v, i) => {
        for (let j = 0; j < v.length; j += 2) {
          xs.push(v[j]!);
          ys.push(v[j + 1]!);
        }
        return (i === 0 ? "M" : v.length === 2 ? "L" : v.length === 4 ? "Q" : "C") + v.join(" ");
      })
      .join("") + "Z";
  const l = Math.min(...xs),
    r = Math.max(...xs),
    t = Math.min(...ys),
    b = Math.max(...ys);
  return { commands, path, l, r, t, b, area: (r - l) * (b - t) };
}
type Ring = ReturnType<typeof ring>;

/**
 * Keep counter winding opposite the frame.
 * @param l - Left edge.
 * @param t - Top edge.
 * @param r - Right edge.
 * @param b - Bottom edge.
 * @returns Closed rectangular contour.
 */
export function rectangle(l: number, t: number, r: number, b: number) {
  return ring([
    [l, b],
    [l, t],
    [r, t],
    [r, b],
  ]);
}

/**
 * Join the outer ring and its apertures, independent of their start points.
 * @param weights - Contours at the two masters and selected fill.
 * @returns Renderable paths and the structured geometry they describe.
 */
function part(weights: Ring[][]) {
  const rings = weights.map((set) => set.slice().sort((a, b) => b.area - a.area));
  return Object.assign(
    rings.map((set) => set.map((v) => v.path).join("")),
    { rings },
  );
}
export type Shape = ReturnType<typeof part>;

/**
 * Separate a movable rail between two rectangular openings.
 * @param divider - Whether the frame has a movable internal divider.
 * @param groups - Parts with compound contours for each weight.
 * @returns Visible components with independent counter geometry.
 */
export function resolveParts(divider: boolean, groups: Ring[][][]) {
  if (!divider) return groups.map(part);
  if (groups.length !== 1) throw new Error("Ambiguous split frame");
  const frame: Ring[][] = [],
    rail: Ring[][] = [];
  for (const set of groups[0]!) {
    const [outer, ...holes] = set.slice().sort((a, b) => b.area - a.area);
    const [left, right] = holes.sort((a, b) => a.l - b.l);
    if (
      !outer ||
      holes.length !== 2 ||
      !left ||
      !right ||
      left.r >= right.l ||
      left.t !== right.t ||
      left.b !== right.b
    )
      throw new Error("Ambiguous split aperture");
    frame.push([outer, rectangle(left.l, left.t, right.r, left.b)]);
    rail.push([rectangle(left.r, left.t, right.l, left.b)]);
  }
  return [part(frame), part(rail)];
}

/**
 * Interpolates both optical masters before applying the continuous weight.
 * @param divider - Whether two counters share a movable rail.
 * @param parts - Encoded compound contours.
 * @param optical - Clamped optical size in CSS pixels.
 * @param fill - Normalized weight between the two endpoints.
 * @param snap - Preserve pixel alignment on small diagonal features.
 * @returns Outline, filled and interpolated paths for each part.
 */
export function artwork(
  divider: boolean,
  parts: readonly string[],
  optical: number,
  fill: number,
  snap = false,
) {
  return resolveParts(
    divider,
    parts.map((part) => {
      const contours = part
        .split(";")
        .map((c) => decode(c, optical, fill, snap && optical === ICON_AXES.opsz.minimum));
      return [0, 1, 2].map((i) => contours.map((c) => ring(c[i]!)));
    }),
  );
}

/**
 * Build front sheets relative to the tabbed housing and its opening.
 * @param shape - Current interpolated compound housing.
 * @returns Sheet and cover paths following the interpolated edges.
 */
export function sheets(shape: Shape) {
  const [outer, inner] = shape.rings[2]!;
  if (!outer || !inner) throw new Error("Missing cover aperture");
  const { l, r, t, b } = outer;
  const h = b - t,
    fold = t + h * 0.34;
  const radius = Math.min((r - l) / 12, h / 12);
  const sheet = (a: number, y: number, z: number, end: number, round: number) =>
    "M" +
    a +
    " " +
    (y + radius) +
    "Q" +
    a +
    " " +
    y +
    " " +
    (a + radius) +
    " " +
    y +
    "H" +
    (z - radius) +
    "Q" +
    z +
    " " +
    y +
    " " +
    z +
    " " +
    (y + radius) +
    "V" +
    (end - round) +
    "Q" +
    z +
    " " +
    end +
    " " +
    (z - round) +
    " " +
    end +
    "H" +
    (a + round) +
    "Q" +
    a +
    " " +
    end +
    " " +
    a +
    " " +
    (end - round) +
    "Z";
  return {
    paper: sheet(inner.l, fold - h / 10, inner.r, inner.b, 0),
    cover: sheet(l, fold, r, b, radius),
  };
}

/**
 * Extend a pane from the moving rail to the outside edge of its fixed frame.
 * @param housing - Current panel.
 * @param rail - Movable separator.
 * @param side - Which side is covered.
 * @returns Clip and paper contours.
 */
export function panel(housing: Shape, rail: Shape, side: string) {
  const [outer, inside] = housing.rings[2]!,
    bar = rail.rings[2]![0]!;
  if (!outer || !inside) throw new Error("Missing panel aperture");
  const x = (bar.l + bar.r) / 2,
    y = (bar.t + bar.b) / 2;
  return {
    clip: inside.path,
    paper: rectangle(
      side === "right" ? x : outer.l,
      side === "bottom" ? y : outer.t,
      side === "left" ? x : outer.r,
      side === "top" ? y : outer.b,
    ).path,
  };
}
