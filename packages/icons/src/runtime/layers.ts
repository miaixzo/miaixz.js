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
 * Resolves paint and motion for each icon layer. All distances use the same
 * 24-unit coordinate system as the contours, including pivots outside a part.
 */
import type { Shape } from "./geometry.js";
import { ICON_APPEARANCE } from "../values/design.js";
export type Pose = {
  x?: number;
  y?: number;
  angle?: number;
  sx?: number;
  sy?: number;
  pivot?: readonly [number, number];
  fade?: number;
  order?: number;
  compact?: number;
  /**
   * Counter-rotate a suspended cabin about its center as its carrier turns.
   */
  level?: boolean;
  /**
   * Keep the full angular travel of a pointer aiming at a fixed target.
   */
  sweep?: boolean;
};

/**
 * Part numbers refer to paint order after holes are joined to their outlines.
 * Each group moves as one, with an optional shared pivot in drawing space.
 * Without an ink list, all moving parts share the foreground pigment.
 */
export type Drawing = {
  /**
   * Optical corrections and local surfaces authored alongside the poses.
   */
  detail?: {
    facet?: readonly [region: string, dx: number, dy: number, cavity?: number];
    indicators?: Readonly<Record<number, string>>;
    pips?: readonly number[];
    tint?: number;
    alignment?: boolean;
    interior?: boolean;
    cutout?: boolean;
    silhouette?: boolean;
    open?: boolean;
    housing?: boolean;
    tinted?: boolean;
    fine?: boolean;
    cover?: boolean;
    flap?: boolean;
    expand?: boolean;
    inset?: boolean;
    noSignal?: boolean;
    keepSignal?: boolean;
    divider?: boolean;
    /**
     * Align compact diagonals to a quarter pixel for stable rest and reset rasters.
     */
    snap?: boolean;
    /**
     * Rasterize color artwork locally when grid offsets change compact edge coverage.
     */
    localRaster?: boolean;
  };
  groups: [parts: number[], pose: Omit<Pose, "compact">][];
  ink?: number[];
  /**
   * Inactive bars that must remain visible in a strength indicator.
   */
  faint?: number[];
  /**
   * Housing whose outer loop receives a translucent interior.
   */
  wash?: number;
  /**
   * Shared highlight and shadow endpoints in the 24-unit artwork.
   */
  beam?: readonly [number, number, number, number];
  /**
   * Edge occupied by a sliding pane behind the divider.
   */
  pane?: "left" | "right" | "top" | "bottom";
};

type Box = {
  x: number;
  y: number;
  w: number;
  h: number;
};
type Point = readonly [number, number];

/**
 * Follow the actual ink, including the interior of counters. Sampling the
 * curves avoids treating a handle, triangular pointer or arc as a solid box.
 * @param commands - Absolute M, L, Q and C segments from the paired SVG decoder.
 * @returns Points along the filled outline, in viewport units.
 */
function boundary(commands: number[][]): Point[] {
  const points: Point[] = [];
  let x = 0,
    y = 0;
  for (const [index, values] of commands.entries()) {
    const ex = values.at(-2)!,
      ey = values.at(-1)!;
    const count =
      index === 0 ? 1 : Math.max(values.length / 2, Math.ceil(Math.hypot(ex - x, ey - y)));
    for (let k = 1; k <= count; k++) {
      const t = k / count,
        u = 1 - t;
      const at = (a: number, i: number, b: number) =>
        values.length === 2
          ? u * a + t * b
          : values.length === 4
            ? u * u * a + 2 * u * t * values[i]! + t * t * b
            : u * u * u * a +
              3 * u * u * t * values[i]! +
              3 * u * t * t * values[i + 2]! +
              t * t * t * b;
      points.push([at(x, 0, ex), at(y, 1, ey)]);
    }
    x = ex;
    y = ey;
  }
  return points;
}

/**
 * Estimate loss of negative space through each gesture. A linked assembly
 * must keep the same time and travel on both sides of a joint. Intersections
 * already present in the source (spokes, stems, crossbars) are intentional.
 * @param boxes - Parts in paint order.
 * @param edges - Sampled ink boundaries, including holes.
 * @param moves - Selected motions. Only the compact travel is adjusted.
 * @returns Distance to the nearest other part for optical weight and relief.
 */
function fit(boxes: Box[], edges: Point[][], moves: (Pose | undefined)[]) {
  let travel = 0,
    limit = 1,
    sum = 0,
    samples = 0;
  const gaps = boxes.map(() => 4);
  const shifts = edges.map((edge, i) => {
    const m = moves[i],
      b = boxes[i]!;
    const [cx, cy] = m?.pivot ?? [b.x, b.y],
      r = ((m?.angle ?? 0) * Math.PI) / 180;
    const cos = Math.cos(r),
      sin = Math.sin(r);
    return edge.map(([x, y]) => {
      const u = m?.level ? b.x : x,
        v = m?.level ? b.y : y;
      const a = (u - cx) * (m?.sx ?? 1),
        d = (v - cy) * (m?.sy ?? 1);
      const dx = cx + a * cos - d * sin + (m?.x ?? 0) - u,
        dy = cy + a * sin + d * cos + (m?.y ?? 0) - v;
      if (m) {
        samples++;
        sum += dx * dx + dy * dy;
        travel = Math.max(travel, Math.hypot(dx, dy));
      }
      for (const [start, shift] of [
        [x, dx],
        [y, dy],
      ] as const) {
        if (shift < 0) limit = Math.min(limit, (start - 0.3) / -shift);
        if (shift > 0) limit = Math.min(limit, (23.7 - start) / shift);
      }
      return [dx, dy] as const;
    });
  });
  for (let i = 0; i < edges.length; i++) {
    const a = edges[i]!;
    for (let j = 0; j < i; j++) {
      const b = edges[j]!;
      let nearest = 16,
        closing = 0;
      for (let p = 0; p < a.length; p++) {
        const [x, y] = a[p]!;
        for (let q = 0; q < b.length; q++) {
          const [u, v] = b[q]!,
            dx = u - x,
            dy = v - y,
            sq = dx * dx + dy * dy;
          if (sq >= nearest) continue;
          nearest = sq;
          const l = shifts[i]![p]!,
            r = shifts[j]![q]!;
          closing = dx * (l[0] - r[0]) + dy * (l[1] - r[1]);
        }
      }
      const gap = Math.sqrt(nearest);
      gaps[i] = Math.min(gaps[i]!, gap);
      gaps[j] = Math.min(gaps[j]!, gap);
      if (gap > 0.55 && gap < 4 && closing > 0)
        limit = Math.min(limit, (Math.max(0.28, gap - 0.76) * gap) / closing);
    }
  }
  const rms = Math.sqrt(sum / Math.max(1, samples));
  const reach = Math.min(
    0.99,
    Math.max(0.54, 1.06 - 0.085 * rms, Math.min(0.94, 1.1 / Math.max(0.5, rms))),
    3.6 / Math.max(1, travel),
  );
  const amount = Math.round(1000 * Math.max(0.48, Math.min(reach, limit * 0.94))) / 1000;
  for (const pose of moves) if (pose) pose.compact = pose.sweep ? 1 : amount;
  return gaps;
}

/**
 * Resolves paint attributes and fits motion to the interpolated geometry of each part.
 * @param drawing - Part assignments from the same page as the geometry.
 * @param paths - Paired outline and filled geometry.
 * @returns Independent foreground, depth, pivot, direction and timing per part.
 */
export function resolveLayers(drawing: Drawing, paths: readonly Shape[]) {
  const boxes = paths.map(({ rings }) => {
    const filled = rings[1]!;
    const l = Math.min(...filled.map((c) => c.l)),
      r = Math.max(...filled.map((c) => c.r)),
      t = Math.min(...filled.map((c) => c.t)),
      b = Math.max(...filled.map((c) => c.b));
    return { x: (l + r) / 2, y: (t + b) / 2, w: r - l, h: b - t };
  });
  const edges = paths.map(({ rings }) => rings[1]!.flatMap((c) => boundary(c.commands)));
  const moves: (Pose | undefined)[] = Array.from({ length: boxes.length });
  /**
   * Fitting annotates the poses. Never mutate the catalog or share fitted state across drawings.
   */
  for (const [parts, pose] of drawing.groups) {
    for (const index of parts) moves[index] = { ...pose };
  }
  const gaps = fit(boxes, edges, moves);
  return boxes.map((b, i) => ({
    motion: moves[i],
    beam: drawing.beam,
    pane: drawing.pane,
    small: b.w * b.h < 10 || Math.min(b.w, b.h) < 1.8,
    gap: gaps[i]!,
    light:
      Math.round((100 * (b.x * ICON_APPEARANCE.light[0] + b.y * ICON_APPEARANCE.light[1])) / 24) /
      100,
    dense: boxes.length >= 8,
    front: drawing.ink ? drawing.ink.includes(i) : !!moves[i],
    wash: drawing.wash === i,
    faint: drawing.faint?.includes(i),
  }));
}

/**
 * Resolves one pose without reading the DOM. A 12px icon reserves enough
 * negative space for fine detail by shortening excursions and rotations.
 * @param motion - Rest-relative feature motion.
 * @param compact - Whether this is an indicator-sized drawing.
 * @returns Inline custom properties consumed by the reversible CSS transition.
 */
export function poseStyle(motion: Pose, compact: boolean) {
  const amount = compact ? (motion.compact ?? 0.78) : 1;
  const { x = 0, y = 0, angle = 0, sx = 1, sy = 1, pivot, order = 0, fade = 1 } = motion;
  const scaled = (v: number) => Math.round(v * amount * 1000) / 1000;
  /**
   * A reflection crosses a hinge. Interpolating its target toward positive
   * identity would leave the mail flap on the closed side at small sizes.
   * @param v - Target scale on one axis.
   * @returns Signed scale for the current optical size.
   */
  const scale = (v: number) => (v < 0 ? v : 1 + scaled(v - 1));
  return {
    "--miaixz-icon-art-move":
      "translate(" +
      scaled(x) +
      "px," +
      scaled(y) +
      "px) rotate(" +
      scaled(angle) +
      "deg) scale(" +
      scale(sx) +
      "," +
      scale(sy) +
      ")",
    "--miaixz-icon-art-order": order,
    ...(fade !== 1 ? { "--miaixz-icon-art-fade": compact ? 0.76 : fade } : {}),
    ...(pivot
      ? { transformBox: "view-box", transformOrigin: pivot[0] + "px " + pivot[1] + "px" }
      : {}),
  };
}
