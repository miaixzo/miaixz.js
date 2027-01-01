"use client";

import {
  type IconName,
  IconScope,
  Icon,
  iconAction,
  type IconVariant,
  type IconTone,
} from "@miaixz/icons";
import { createThemeStyles, loadThemePresets, themePresets } from "@miaixz/ui/theme";
import "@miaixz/ui/theme.css";
import { useEffect, useRef, useState } from "react";
import { variants } from "./catalog-options";
import styles from "./motion-gallery.module.css";

const tones = {
  brand: "品牌",
  success: "成功",
  warning: "警告",
  danger: "危险",
  info: "信息",
  disabled: "禁用",
  custom: "自定义",
};
const samples = [
  "folder",
  "mail",
  "download",
  "clock",
  "diamond-percent",
  "layout-panel-left",
  "biceps-flexed",
  "butterfly",
  "cat",
  "salted-egg",
  "washing-machine",
  "cloud-rain",
  "file-down",
  "helicopter",
  "test-tube",
  "loader",
] as const;

interface GalleryProps {
  readonly animated: boolean;
  readonly initialDark: boolean;
  readonly initialColor: string;
  readonly selected: IconName;
  readonly onSelect: (name: IconName) => void;
  readonly direction: "ltr" | "rtl";
  readonly setDirection: (dir: "ltr" | "rtl") => void;
  readonly variant: IconVariant;
  readonly onVariant: (variant: IconVariant) => void;
}

/** Saves the resting geometry with resolved colors, without the runtime stylesheet. */
function saveSvg(source: SVGSVGElement, filename: string) {
  const copy = source.cloneNode(true) as SVGSVGElement;
  const nodes = [copy, ...copy.querySelectorAll("*")];
  [source, ...source.querySelectorAll("*")].forEach((node, index) => {
    const target = nodes[index]!;
    const computed = getComputedStyle(node);
    if (
      computed.display === "none" ||
      node.classList.contains("miaixz-icon-art-trace") ||
      (source.dataset.variant === "filled" &&
        source.dataset.action === "unseal" &&
        node.matches('.miaixz-icon-art-object [data-part="1"]'))
    ) {
      target.remove();
      return;
    }
    for (const key of ["fill", "stroke", "stop-color"]) {
      const attr = node.getAttribute(key);
      if (attr && !attr.startsWith("url("))
        target.setAttribute(key, computed.getPropertyValue(key));
    }
    if (
      node.classList.contains("miaixz-icon-art-direction") &&
      source.hasAttribute("data-mirror") &&
      source.matches(":dir(rtl)")
    )
      target.setAttribute(
        "transform",
        "translate(" +
          (source.viewBox.baseVal.width + 2 * source.viewBox.baseVal.x) +
          " 0) scale(-1 1)",
      );
    for (const attr of Array.from(target.attributes))
      if (attr.name.startsWith("data-") || ["class", "style", "aria-hidden"].includes(attr.name))
        target.removeAttribute(attr.name);
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" }),
  );
  link.download = filename + ".svg";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/** Compares the same contours and event across materials inside a local UI theme. */
export function MotionGallery({
  animated,
  initialDark,
  initialColor,
  selected,
  onSelect,
  direction,
  setDirection,
  variant,
  onVariant,
}: GalleryProps) {
  const [theme, setTheme] = useState("glacier");
  const [dark, setDark] = useState(initialDark);
  const [color, setColor] = useState(initialColor);
  const [tone, setTone] = useState<IconTone | "custom">("custom");
  const [size, setSize] = useState(56);
  const [width, setWidth] = useState(1.75);
  const [hold, setHold] = useState(false);
  const [frame, setFrame] = useState<number>();
  const grid = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const [motion, setMotion] = useState(animated);
  const [css, setCss] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!play) return;
    let timer: number | undefined;
    const frameId = window.requestAnimationFrame(() => {
      const animations = grid.current?.getAnimations({ subtree: true }) ?? [];
      const times = animations
        .map((a) => Number(a.effect?.getComputedTiming().endTime))
        .filter(Number.isFinite);
      // Pause briefly on the final pose before reversing the transition.
      timer = window.setTimeout(() => setPlay(false), Math.max(0, ...times) + 240);
    });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timer);
    };
  }, [play]);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    void loadThemePresets()
      .then((defs) => setCss(createThemeStyles(defs)))
      .catch(() => {
        setTheme("miaixz");
        setMessage("扩展主题加载失败");
      });
  }, []);
  const action = iconAction(selected);
  useEffect(() => {
    setFrame(undefined);
  }, [selected, size, width, motion, tone]);
  useEffect(() => {
    if (frame === undefined || !grid.current) return;
    const animations = grid.current.getAnimations({ subtree: true });
    if (!animations.length) {
      setFrame(undefined);
      setMessage("暂无可暂停的过渡，请检查系统动态效果设置或等图标加载完成。");
      return;
    }
    for (const animation of animations) {
      animation.pause();
      /**
       * Completed CSS transitions detach from the element. Stay within
       * the final hundredth of a millisecond so seeking back still works.
       */
      const end = Number(animation.effect?.getComputedTiming().endTime ?? Infinity);
      animation.currentTime = Math.min(frame, Math.max(0, end - 0.01));
    }
  }, [frame]);
  const reviewing = frame !== undefined;
  useEffect(() => {
    const container = grid.current;
    if (!reviewing || !container) return;
    return () => {
      for (const animation of container.getAnimations({ subtree: true })) {
        if (animation.playState === "paused") animation.cancel();
      }
    };
  }, [reviewing]);
  const snippet =
    '<Icon name="' +
    selected +
    '" trigger="parent" variant="' +
    variant +
    '" size={' +
    size +
    "} " +
    (tone === "custom" ? 'color="' + color + '"' : 'tone="' + tone + '"') +
    (variant === "outline" ? " strokeWidth={" + width + "}" : "") +
    (motion ? "" : ' motion="none"') +
    " />";
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("已复制");
    } catch {
      setMessage("请手动复制");
    }
  }
  return (
    <section id="motion" aria-label="画法对照">
      {css && <style>{css}</style>}
      <div className={styles.tools}>
        <code>动作 · {action}</code>
        <button
          type="button"
          aria-pressed={motion}
          onClick={() => {
            setMotion(!motion);
            setHold(false);
            setPlay(false);
          }}
        >
          {motion ? "动效开" : "动效关"}
        </button>
        <button
          type="button"
          disabled={frame !== undefined || !motion || hold || play || tone === "disabled"}
          onClick={() => {
            setPlay(true);
          }}
        >
          重播全部
        </button>
        <button
          type="button"
          aria-pressed={hold}
          disabled={frame !== undefined || !motion || tone === "disabled"}
          onClick={() => setHold(!hold)}
        >
          {hold ? "复位" : "停在终点"}
        </button>
        <button
          type="button"
          aria-pressed={frame !== undefined}
          disabled={!motion || play || hold || tone === "disabled"}
          onClick={() => {
            setMessage("");
            setFrame(frame === undefined ? 80 : undefined);
          }}
        >
          {frame === undefined ? "逐帧检查" : "退出逐帧"}
        </button>
        {frame !== undefined && (
          <label>
            进度
            <input
              type="range"
              min="0"
              max={action === "spin" ? 960 : 400}
              step="1"
              value={frame}
              onChange={(e) => setFrame(Number(e.target.value))}
            />
            <output>{frame} ms</output>
          </label>
        )}
      </div>
      <div
        className={styles.stage}
        ref={panel}
        data-miaixz-theme={theme}
        data-miaixz-color-mode={dark ? "dark" : "light"}
      >
        <IconScope
          trigger="parent"
          tone={tone === "custom" ? "brand" : tone}
          {...(tone === "custom" ? { color } : {})}
          motion={motion ? "auto" : "none"}
        >
          <div ref={grid} className={styles.grid}>
            {(Object.keys(variants) as IconVariant[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === variant}
                onClick={() => {
                  onVariant(key);

                  setMessage("");
                }}
              >
                <span dir={direction}>
                  <Icon
                    name={selected}
                    size={size}
                    variant={key}
                    strokeWidth={width}
                    {...((play || hold || frame !== undefined) && tone !== "disabled"
                      ? { active: true }
                      : {})}
                  />
                </span>
                <b>{variants[key]}</b>
                <small>{key}</small>
              </button>
            ))}
          </div>
          <div className={styles.samples}>
            {samples.map((name) => (
              <button
                key={name}
                title={name}
                aria-label={name}
                type="button"
                aria-pressed={selected === name}
                onClick={() => {
                  onSelect(name);
                  setMessage("");
                }}
              >
                <Icon variant={variant} name={name} size={25} />
              </button>
            ))}
          </div>
        </IconScope>
      </div>
      <div className={styles.tools}>
        <label>
          主题
          <select
            value={theme}
            onChange={(e) => {
              setTheme(e.target.value);
              if (tone === "custom") setTone("brand");
            }}
          >
            {themePresets.map((item) => (
              <option value={item.name} key={item.name}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          色调
          <select value={tone} onChange={(e) => setTone(e.target.value as typeof tone)}>
            {Object.entries(tones).map(([value, label]) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <input
          type="color"
          aria-label="自定义颜色"
          value={color}
          onChange={(e) => {
            setTone("custom");
            setColor(e.target.value);
          }}
        />
        <button type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>
          深色
        </button>
        <button
          type="button"
          aria-pressed={direction === "rtl"}
          onClick={() => setDirection(direction === "ltr" ? "rtl" : "ltr")}
        >
          RTL
        </button>
        <label>
          尺寸
          <input
            type="range"
            min="12"
            max="96"
            value={size}
            onChange={(e) => setSize(+e.target.value)}
          />
          <output>{size}px</output>
        </label>
        <label>
          线宽
          <input
            type="range"
            min="1"
            max="3"
            step=".25"
            value={width}
            onChange={(e) => setWidth(+e.target.value)}
          />
          <output>{width}</output>
        </label>
      </div>
      <div className={styles.code}>
        <code>{snippet}</code>
        <span role="status">{message}</span>
        <button type="button" onClick={() => void copy(selected)}>
          复制名称
        </button>
        <button
          type="button"
          onClick={() =>
            void copy(
              'import "@miaixz/icons/styles.css";\nimport { Icon } from "@miaixz/icons";\n\n' +
                snippet,
            )
          }
        >
          复制代码
        </button>
        <button
          type="button"
          onClick={() =>
            void copy(
              location.origin +
                location.pathname +
                "?icon=" +
                selected +
                "&tab=" +
                (motion ? "dynamic" : "static") +
                "#motion",
            )
          }
        >
          复制链接
        </button>
        <button
          type="button"
          onClick={() => {
            const svg = panel.current?.querySelector<SVGSVGElement>(
              'svg[data-name="' + selected + '"][data-variant="' + variant + '"]',
            );
            if (svg) saveSvg(svg, selected + "-" + variant);
            else setMessage("图标加载中");
          }}
        >
          下载静态 SVG
        </button>
      </div>
    </section>
  );
}
