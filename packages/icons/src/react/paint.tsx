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
 * Paints the selected parts inside the shared accessible icon box.
 */
import { useId, useMemo, useRef, type CSSProperties } from "react";
import type { ICON_NAMES } from "../values/icons.js";
import { iconAction } from "../runtime/font.js";
import type { GlyphParts } from "../runtime/routes.js";
import { ICON_AXES, ICON_APPEARANCE } from "../values/design.js";
import { artwork, sheets, panel } from "../runtime/geometry.js";

import { resolveLayers, poseStyle } from "../runtime/layers.js";
import { useTrigger, useProgress, type IconTrigger } from "./motion.js";

/**
 * Available visual treatments of one glyph.
 */
export type IconVariant = "outline" | "filled" | "duotone" | "layered";

export interface PaintProps {
  readonly name: keyof typeof ICON_NAMES;
  readonly variant: IconVariant;
  readonly trigger: IconTrigger;
  readonly duration: number;
  readonly active: boolean | undefined;
  readonly motion: boolean;
  readonly pixels: number;
  readonly opticalSize: number;
  readonly strokeWidth: number;
  readonly fill: number;
}

/**
 * Paints a pose without owning labels, theme defaults or public refs.
 * @param props - Resolved glyph presentation and data.
 * @returns Decorative contours with local paint references.
 */
export function Paint({
  name,
  variant,
  trigger,
  duration,
  active,
  motion,
  pixels,
  opticalSize,
  fill,
  strokeWidth: width,
  data,
  mirror,
}: PaintProps & { readonly data: GlyphParts; readonly mirror: boolean }) {
  const action = iconAction(name);

  const root = useRef<SVGSVGElement | null>(null);
  const engaged = useTrigger(root, trigger, motion && active === undefined);
  const loop = useProgress(root, action === "spin" && active === true && motion);
  const id = "mx" + useId().replace(/[^a-z0-9_-]/giu, "");
  const line = variant === "outline",
    depth = variant === "layered",
    duo = variant === "duotone";
  const { shapes, layers, detail } = useMemo(() => {
    const shapes = artwork(
      !!data[1].detail?.divider,
      data[0],
      opticalSize,
      fill,
      data[1].detail?.snap,
    );
    return { shapes, layers: resolveLayers(data[1], shapes), detail: data[1].detail ?? {} };
  }, [data, opticalSize, fill]);
  const compact = pixels <= ICON_APPEARANCE.compact;
  const beam = layers[0]?.beam;
  const pane = (duo || depth) && layers[0]?.pane;
  const rail = pane && layers[1]?.motion;
  const surface = detail.cover ? sheets(shapes[0]!) : undefined;
  const sliding = pane && rail && panel(shapes[0]!, shapes[1]!, pane);
  /**
   * The solid alignment bars already carry their full weight. A second
   * antialiased outline narrows the guide gap and can round differently
   * on the first repaint of an indicator.
   */
  const alignment = detail.alignment;
  const facet = (depth || duo) && shapes.length === 1 ? detail.facet : undefined;
  const interior = facet && detail.interior;
  const subject = layers.filter((p) => p.front);
  const horizon = subject.reduce((v, p) => v + p.light, 0) / Math.max(1, subject.length);
  const pigment = depth ? "url(#" + id + "-face)" : "currentColor";
  const basePaint = depth ? "url(#" + id + "-body)" : "var(--miaixz-icon-art-light)";

  /**
   * Cut moving details out of a solid silhouette so the background shows through.
   */
  const cutout = fill === 1 && variant === "filled" && detail.cutout;
  const silhouette = cutout || (fill === 1 && variant === "filled" && detail.silhouette);
  const thin = line && width < 1.75;
  const styles: CSSProperties & Record<string, unknown> = {
    ...(compact && subject.length && (depth || duo)
      ? {
          "--miaixz-icon-art-light":
            "var(--miaixz-icon-secondary,color-mix(in srgb,currentColor " +
            Math.round(56 + 9 * horizon + (subject.length === 1 ? 0 : 3)) +
            "%,var(--miaixz-icon-art-tint,white)))",
        }
      : {}),
    "--miaixz-icon-art-speed": duration + "ms",
  };
  /**
   * Cover and paper already animate separately. Isolate their viewport but
   * keep the backing in drawing space: filtering the moving stack together
   * rounds its edges differently during reset. Other marked parts need a
   * fixed filter region for WebKit to paint each intermediate transform.
   */
  const raster =
    (duo || depth) && pixels === ICON_AXES.opsz.minimum && detail.localRaster
      ? surface
        ? "surface"
        : "filter"
      : undefined;
  const rasterId = raster === "filter" ? id + "-raster" : undefined;
  const paint = (i: number) =>
    facet
      ? basePaint
      : depth
        ? "url(#" + id + (layers[i]!.front ? "-face" : "-body") + ")"
        : duo
          ? layers[i]!.front
            ? "currentColor"
            : "var(--miaixz-icon-art-light)"
          : "currentColor";
  return (
    <svg
      ref={root}
      className="miaixz-icon-art"
      style={styles}
      width={pixels}
      height={pixels}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden="true"
      data-variant={variant}
      data-action={action}
      data-name={name}
      data-motion={motion ? "auto" : "none"}
      data-play={
        active === undefined ? (engaged ? "auto" : undefined) : active ? "active" : undefined
      }
      data-loop={loop || undefined}
      data-small={pixels < 20 || undefined}
      data-compact={compact || undefined}
      data-local-raster={raster}
      data-mirror={mirror || undefined}
    >
      {depth && (
        <defs>
          <linearGradient id={id + "-body"} x1="0" y1="0" x2=".56" y2="1">
            <stop stopColor="var(--miaixz-icon-art-shine)" />
            <stop offset={0.36 + horizon * 0.3} stopColor="var(--miaixz-icon-art-light)" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
          <linearGradient
            id={id + "-face"}
            gradientUnits={facet || beam ? "userSpaceOnUse" : undefined}
            x1={beam?.[0] ?? 0}
            y1={beam?.[1] ?? 0}
            x2={beam?.[2] ?? (facet ? "7.68" : ".32")}
            y2={beam?.[3] ?? (facet ? "24" : "1")}
          >
            <stop stopColor="var(--miaixz-icon-art-glow)" />
            <stop offset={0.29 + horizon * 0.28} stopColor="currentColor" />
            <stop offset="1" stopColor="var(--miaixz-icon-art-deep)" />
          </linearGradient>
        </defs>
      )}
      {facet && (
        <defs>
          <clipPath id={id + "-ink"} clipPathUnits="userSpaceOnUse">
            <path d={shapes[0]![1]} />
          </clipPath>
          {interior && (
            <clipPath id={id + "-inside"} clipPathUnits="userSpaceOnUse">
              <path d={shapes[0]!.rings[1]![1]!.path} />
            </clipPath>
          )}
        </defs>
      )}
      {cutout && (
        <mask id={id + "-detail"} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <g
            className="miaixz-icon-art-part"
            data-part="1"
            data-moving="true"
            style={poseStyle(layers[1]!.motion!, compact) as CSSProperties}
          >
            <path d={shapes[1]![1]} fill="black" />
          </g>
        </mask>
      )}
      {rasterId && (
        <defs>
          <filter
            id={rasterId}
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="24"
            height="24"
            colorInterpolationFilters="sRGB"
          >
            <feMerge>
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      <g
        className="miaixz-icon-art-direction"
        filter={rasterId ? "url(#" + rasterId + ")" : undefined}
      >
        <g className="miaixz-icon-art-object">
          {sliding && rail && (
            <>
              <clipPath id={id + "-pane"}>
                <path d={sliding.clip} />
              </clipPath>
              <g clipPath={"url(#" + id + "-pane)"} opacity={compact ? 0.34 : 0.53}>
                <path
                  className="miaixz-icon-art-part miaixz-icon-art-paper"
                  data-moving="true"
                  d={sliding.paper}
                  fill={basePaint}
                  style={poseStyle(rail, compact) as CSSProperties}
                />
              </g>
            </>
          )}
          {shapes.map((pair, i) => {
            if (cutout && i === 1 && !detail.flap) return null;
            const { motion, small, dense, wash, front, faint, gap, light } = layers[i]!;
            const path =
              silhouette && i === 0
                ? pair.rings[1]![0]!.path
                : pixels === ICON_AXES.opsz.minimum && (depth || duo)
                  ? (detail.indicators?.[i] ?? pair[2]!)
                  : pair[2]!;
            const rim = Math.min(gap * 0.36, front ? 0.55 : 0.29);
            const signal = action === "broadcast" && !detail.noSignal;
            const pip = detail.pips?.includes(i);
            const strengthen = variant === "filled" && pair[0] === pair[1];
            const body =
              (depth || duo) &&
              !facet &&
              !(compact && detail.open) &&
              (wash || (i === 0 && detail.housing));
            const surface = (
              <>
                {thin && (
                  <mask
                    id={id + "-width-" + i}
                    maskUnits="userSpaceOnUse"
                    x="-1"
                    y="-1"
                    width="26"
                    height="26"
                  >
                    <path
                      d={path}
                      fill="white"
                      stroke="black"
                      strokeWidth={1.75 - width}
                      strokeLinejoin="round"
                    />
                  </mask>
                )}
                {facet?.[3] && (
                  <path d={pair.rings[2]![0]!.path} fill={basePaint} opacity={facet[3]} />
                )}
                {interior && facet && (
                  <g clipPath={"url(#" + id + "-inside)"} opacity={compact ? 0.28 : 0.42}>
                    <path
                      className="miaixz-icon-art-accent"
                      d={facet[0]}
                      fill={pigment}
                      style={
                        poseStyle(
                          {
                            x: facet[1],
                            y: facet[2],
                            sy: detail.expand ? 1.3 : 1,
                            pivot: [12, 18],
                          },
                          compact,
                        ) as CSSProperties
                      }
                    />
                  </g>
                )}
                {facet && detail.inset && (
                  <g transform="translate(2.2 2.2) scale(.8)">
                    <path
                      className="miaixz-icon-art-accent"
                      d={pair.rings[2]!.at(-1)!.path}
                      fill={pigment}
                      data-inset="true"
                      style={
                        poseStyle(
                          { sx: 0.89, sy: 0.9, x: 1.9, pivot: [11, 11] },
                          compact,
                        ) as CSSProperties
                      }
                    />
                  </g>
                )}
                {body && (
                  <path
                    d={pair.rings[2]![0]!.path}
                    fill={depth ? "url(#" + id + "-body)" : "var(--miaixz-icon-art-light)"}
                    opacity={
                      compact && detail.tint !== undefined
                        ? detail.tint
                        : wash && !detail.tinted
                          ? compact
                            ? dense
                              ? 0.08
                              : Math.min(0.22, 0.1 + gap * 0.08)
                            : dense
                              ? 0.25
                              : 0.38
                          : depth
                            ? 1
                            : 0.72
                    }
                  />
                )}
                {depth && (
                  <path
                    className="miaixz-icon-art-side"
                    d={path}
                    fill="var(--miaixz-icon-art-deep)"
                    transform={
                      "translate(" + (front ? ".1" : "0") + " " + (0.12 + rim).toFixed(2) + ")"
                    }
                  />
                )}
                <path
                  className="miaixz-icon-art-face"
                  mask={
                    thin
                      ? "url(#" + id + "-width-" + i + ")"
                      : cutout && i === 0
                        ? "url(#" + id + "-detail)"
                        : undefined
                  }
                  d={path}
                  fill={
                    body && duo && !wash
                      ? detail.cover
                        ? "var(--miaixz-icon-art-light)"
                        : "currentColor"
                      : paint(i)
                  }
                  stroke={
                    compact && (depth || duo)
                      ? facet && detail.fine
                        ? basePaint
                        : pip ||
                            (!alignment &&
                              (small || signal || (motion && !dense && gap > 0.5)) &&
                              front)
                          ? "currentColor"
                          : "none"
                      : depth
                        ? "var(--miaixz-icon-art-edge)"
                        : strengthen || (line && width !== 1.75)
                          ? "currentColor"
                          : "none"
                  }
                  strokeWidth={
                    compact && (depth || duo)
                      ? pip
                        ? 0.75
                        : signal && front
                          ? 0.5
                          : Math.min(dense ? 0.18 : 0.42, 0.13 + gap * 0.19).toFixed(2)
                      : depth
                        ? dense
                          ? 0.15
                          : 0.26
                        : strengthen
                          ? 0.38
                          : Math.max(0, width - 1.75)
                  }
                  strokeLinejoin="round"
                />
                {facet && (
                  <g clipPath={"url(#" + id + "-ink)"}>
                    <path
                      className="miaixz-icon-art-accent"
                      d={facet[0]}
                      fill={pigment}
                      style={poseStyle({ x: facet[1], y: facet[2] }, compact) as CSSProperties}
                    />
                  </g>
                )}
                {(action === "trace" || (action === "draw" && motion)) && (
                  <path
                    className="miaixz-icon-art-trace"
                    d={path}
                    pathLength={1}
                    strokeWidth=".72"
                    strokeLinecap="round"
                    stroke="var(--miaixz-icon-art-shine)"
                    fill="none"
                  />
                )}
                {depth && (
                  <path
                    className="miaixz-icon-art-highlight"
                    d={path}
                    transform="translate(-.09 -.13)"
                    fill="none"
                    stroke="var(--miaixz-icon-art-shine)"
                    strokeWidth={dense ? ".10" : (0.23 - 0.12 * light).toFixed(2)}
                  />
                )}
              </>
            );
            return (
              <g
                key={i}
                className="miaixz-icon-art-part"
                data-part={i}
                data-moving={motion ? true : undefined}
                data-plane={front ? "front" : "back"}
                opacity={
                  (depth || duo) && (faint || (signal && !front && !detail.keepSignal))
                    ? 0.55
                    : undefined
                }
                style={
                  (motion
                    ? poseStyle(motion, compact)
                    : { "--miaixz-icon-art-order": i % 5 }) as CSSProperties
                }
              >
                {motion?.level ? (
                  <g
                    className="miaixz-icon-art-part"
                    data-moving="true"
                    style={
                      poseStyle(
                        {
                          angle: -(motion.angle ?? 0),
                          compact: motion.compact!,
                          order: motion.order ?? 0,
                        },
                        compact,
                      ) as CSSProperties
                    }
                  >
                    {surface}
                  </g>
                ) : (
                  surface
                )}
              </g>
            );
          })}
          {surface && (
            <>
              <path
                className="miaixz-icon-art-paper"
                d={surface.paper}
                fill={
                  depth
                    ? "var(--miaixz-icon-art-shine)"
                    : duo
                      ? "var(--miaixz-icon-art-light)"
                      : "currentColor"
                }
                opacity={depth ? 1 : line ? 0 : duo ? 1 : 0.42}
              />
              <path
                className="miaixz-icon-art-cover"
                d={surface.cover}
                fill={depth ? "url(#" + id + "-face)" : line ? "none" : "currentColor"}
                stroke={depth ? "var(--miaixz-icon-art-edge)" : "currentColor"}
                strokeWidth={line ? width * 0.74 : 0.28}
              />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}
