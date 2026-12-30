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
 * Owns icon presentation, accessibility, sizing, and motion behavior.
 */

"use client";
import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
  forwardRef,
  Suspense,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactElement,
} from "react";

import type { IconName } from "../values/icons.js";
import { ICON_APPEARANCE, ICON_AXES, ICON_SIZES, type IconSize } from "../values/design.js";
import { readIcon, iconFailure, parseIconName } from "../runtime/font.js";
import type { IconTrigger } from "./motion.js";
import { Paint, type IconVariant, type PaintProps } from "./paint.js";

export type { IconTrigger, IconVariant };

export type { IconSize } from "../values/design.js";
/**
 * Controls whether CSS icon motion follows user preferences or is disabled.
 */
export type IconMotion = "auto" | "none";
export type IconTone = "brand" | "success" | "warning" | "danger" | "info" | "disabled";

/**
 * Defaults inherited by icons within an optional scope.
 */
export interface IconDefaults {
  readonly variant?: IconVariant;
  readonly tone?: IconTone;
  readonly color?: string | undefined;
  readonly secondary?: string;
  readonly motion?: IconMotion;
  readonly trigger?: IconTrigger;
  readonly duration?: number;
}

const Defaults = createContext<IconDefaults>({});

/**
 * Shares themes without requiring a DOM wrapper or a UI package.
 * @param props - The scope defaults and its child controls.
 * @returns The nested theme provider.
 */
export function IconScope({ children, ...scope }: IconDefaults & { readonly children: ReactNode }) {
  const parent = useContext(Defaults);
  const value = { ...parent, ...scope };
  if (scope.tone && !scope.color) delete value.color;
  if (parent.motion === "none") value.motion = "none";
  return <Defaults.Provider value={value}>{children}</Defaults.Provider>;
}

/**
 * Configures an icon and its accessible label; children and ARIA roles are owned by the component.
 */
export interface IconProps
  extends
    IconDefaults,
    Omit<
      ComponentPropsWithoutRef<"span">,
      "children" | "role" | "aria-label" | "aria-hidden" | "name" | "color"
    > {
  /**
   * Canonical or compatible name from the generated mapping.
   */
  readonly name: IconName;
  /**
   * Controlled pose. Takes precedence over interaction triggers.
   */
  readonly active?: boolean;
  /**
   * Suppress interaction without changing the selected style.
   */
  readonly disabled?: boolean;
  /**
   * Outline width in the 24-unit drawing.
   */
  readonly strokeWidth?: number;
  /**
   * Reports resource failures after the placeholder mounts.
   */
  readonly onLoadError?: (error: unknown) => void;
  /**
   * Continuous FILL-axis override from zero through one, taking precedence over variant.
   */
  readonly fill?: number;
  /**
   * Semantic size token or positive CSS pixel size; numeric values clamp opsz to its bounds.
   */
  readonly size?: IconSize | number;
  /**
   * Accessible image name; omission marks the icon decorative, while blank labels are rejected.
   */
  readonly label?: string;
}

/**
 * Resolved CSS pixel size and clamped opsz-axis value used to render an icon.
 */
interface IconMetrics {
  readonly pixels: number;
  readonly opticalSize: number;
}

/**
 * Resolves and validates semantic or numeric icon metrics.
 *
 * @param size - Semantic token or CSS pixel size.
 * @returns Pixel and optical size values.
 */
function resolveMetrics(size: IconSize | number): IconMetrics {
  if (typeof size === "string") return ICON_SIZES[size];
  if (!Number.isFinite(size) || size <= 0) {
    throw new TypeError("[miaixz] Icon size must be a finite number greater than zero.");
  }
  return {
    pixels: size,
    opticalSize: Math.min(ICON_AXES.opsz.maximum, Math.max(ICON_AXES.opsz.minimum, size)),
  };
}

/**
 * Resolves and validates the continuous fill value.
 *
 * @param fill - Explicit fill override.
 * @param variant - Discrete default variant.
 * @returns A normalized FILL axis value.
 */
function resolveFill(fill: number | undefined, variant: IconVariant): number {
  if (fill === undefined)
    return variant === "outline" ? ICON_AXES.FILL.default : ICON_AXES.FILL.maximum;
  if (!Number.isFinite(fill) || fill < ICON_AXES.FILL.minimum || fill > ICON_AXES.FILL.maximum) {
    throw new TypeError("[miaixz] Icon fill must be a finite number from zero through one.");
  }
  return fill;
}

/**
 * Validated icon settings passed to the Suspense-backed glyph renderer.
 */
interface ResolvedIconProps extends PaintProps {
  readonly parts: boolean;
  readonly onLoadError: IconProps["onLoadError"];
}

/**
 * Reads one glyph and binds errors only after the failed state commits.
 * @param props - Resolved glyph presentation and data.
 * @returns A glyph or a stable failure placeholder.
 */
function ResolvedIcon({ parts, onLoadError, ...props }: ResolvedIconProps): ReactElement {
  const definition = readIcon(props.name, parts);
  const failed = definition === null;
  useEffect(() => {
    if (failed) onLoadError?.(iconFailure(props.name, parts));
  }, [failed, onLoadError, props.name, parts]);
  if (!definition)
    return <span aria-hidden="true" className="miaixz-icon-placeholder" data-state="failed" />;
  if (definition.parts)
    return <Paint {...props} data={definition.parts} mirror={definition.rtl === "mirror"} />;
  return (
    <span
      aria-hidden="true"
      className="miaixz-icon-glyph"
      data-miaixz-icon-glyph={definition.glyph}
      data-miaixz-icon-mirror={definition.rtl === "mirror" ? "true" : undefined}
    />
  );
}

/**
 * Renders one Miaixz icon through the motion and accessibility contract.
 */
export const Icon = forwardRef<HTMLSpanElement, IconProps>(function Icon(
  {
    name,
    variant: requestedVariant,
    fill,
    size = "inline",
    motion: policy,
    trigger: requestedTrigger,
    active,
    disabled,
    duration: timing,
    strokeWidth,
    onLoadError,
    color: primary,
    tone: requestedTone,
    secondary: accent,
    label,
    className,
    style,
    ...properties
  },
  reference,
) {
  const scope = useContext(Defaults);
  const canonical = parseIconName(name);
  const variant = requestedVariant ?? scope.variant ?? "outline";
  const trigger = requestedTrigger ?? scope.trigger;
  const tone = requestedTone ?? scope.tone;
  const color =
    primary ??
    (requestedTone ? undefined : scope.color) ??
    (tone
      ? "var(--miaixz-color-" + (tone === "disabled" ? "text-disabled" : tone) + ",currentColor)"
      : undefined);
  const secondary = accent ?? scope.secondary;
  const duration = timing ?? scope.duration ?? ICON_APPEARANCE.duration;
  if (!Number.isFinite(duration) || duration < 0) throw new TypeError("Invalid icon duration");
  if (
    strokeWidth !== undefined &&
    (!Number.isFinite(strokeWidth) || strokeWidth < 1 || strokeWidth > 3)
  )
    throw new TypeError("Icon strokeWidth must be between 1 and 3");
  const motion =
    duration === 0 ||
    scope.motion === "none" ||
    policy === "none" ||
    disabled ||
    tone === "disabled"
      ? "none"
      : "auto";
  const parts =
    variant === "duotone" ||
    variant === "layered" ||
    trigger !== undefined ||
    active !== undefined ||
    strokeWidth !== undefined;
  const metrics = resolveMetrics(size);
  const resolvedFill = resolveFill(fill, variant);
  const trimmedLabel = label?.trim();
  if (label !== undefined && trimmedLabel === "") {
    throw new TypeError("[miaixz] Icon label cannot be empty or whitespace.");
  }

  const customStyle: CSSProperties & Record<`--miaixz-icon-${string}`, string | number> = {
    ...(color ? { color } : {}),
    ...(secondary ? { "--miaixz-icon-secondary": secondary } : {}),
    ...style,
    "--miaixz-icon-fill": resolvedFill,
    "--miaixz-icon-opsz": metrics.opticalSize,
    "--miaixz-icon-size": `${String(metrics.pixels)}px`,
  };
  const accessibility =
    trimmedLabel === undefined
      ? ({ "aria-hidden": true } as const)
      : ({ "aria-label": trimmedLabel, role: "img" } as const);

  return (
    <span
      {...properties}
      {...accessibility}
      className={["miaixz-icon", className].filter(Boolean).join(" ")}
      data-name={canonical}
      data-motion={motion}
      data-size={typeof size === "string" ? size : undefined}
      data-variant={variant}
      ref={reference}
      style={customStyle}
    >
      <Suspense
        fallback={
          <span aria-hidden="true" className="miaixz-icon-placeholder" data-state="loading" />
        }
      >
        <ResolvedIcon
          parts={parts}
          name={canonical}
          variant={variant}
          pixels={metrics.pixels}
          opticalSize={metrics.opticalSize}
          fill={resolvedFill}
          motion={motion === "auto"}
          trigger={trigger ?? "manual"}
          duration={duration}
          active={active}
          strokeWidth={strokeWidth ?? 1.75}
          onLoadError={onLoadError}
        />
      </Suspense>
    </span>
  );
});
