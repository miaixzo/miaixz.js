"use client";

import { Icon, preloadIcon, type IconVariant, type IconName } from "@miaixz/icons";
import type { IconCatalogEntry } from "@miaixz/icons/catalog";

import { useEffect, useState } from "react";

import styles from "./icons-guide.module.css";

interface GridProps {
  readonly records: readonly IconCatalogEntry[];
  readonly animated: boolean;
  readonly variant: IconVariant;
  readonly color: string;
  readonly size: number;
  readonly direction: "ltr" | "rtl";
  readonly inspect: (name: IconName) => void;
}

/** Observe the loaded artwork, so slow downloads cannot miss the initial preview. */
function Preview({
  name,
  animated,
  variant,
  size,
  replay,
  onError,
}: Pick<GridProps, "variant" | "animated" | "size"> & {
  readonly name: IconName;
  readonly replay: number;
  readonly onError: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [artwork, setArtwork] = useState<HTMLSpanElement | null>(null);
  useEffect(() => {
    if (!artwork || !animated || !("IntersectionObserver" in window)) return;
    let timer: number;
    let live = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void preloadIcon(name).then(
          () => {
            if (!live) return;
            timer = window.setTimeout(() => {
              setPlaying(true);
              timer = window.setTimeout(() => setPlaying(false), 680);
            }, 100);
          },
          () => {
            /* Icon reports the load error. */
          },
        );
      },
      { threshold: 0.5 },
    );
    observer.observe(artwork);
    return () => {
      live = false;
      observer.disconnect();
      window.clearTimeout(timer);
      setPlaying(false);
    };
  }, [artwork, animated, replay, name]);
  return (
    <Icon
      ref={setArtwork}
      name={name}
      variant={variant}
      size={size}
      trigger="parent"
      motion={animated ? "auto" : "none"}
      active={playing || undefined}
      onLoadError={onError}
    />
  );
}

/** Play the visible artwork once, then return control to pointer and keyboard triggers. */
export function IconGrid({
  records,
  animated,
  variant,
  color,
  size,
  direction,
  inspect,
}: GridProps) {
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [replay, setReplay] = useState(0);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    if (!animated) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setReduced(preference.matches);
    }
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, [animated]);

  return (
    <>
      {animated && (
        <div className={styles.playback}>
          <span>{reduced ? "已按系统设置减少动态效果" : "悬停或用键盘聚焦图标，预览动效"}</span>
          <button type="button" disabled={reduced} onClick={() => setReplay(replay + 1)}>
            <Icon name="refresh-cw" size={15} /> 重播
          </button>
        </div>
      )}
      {failed && (
        <div className={styles.playback} role="alert">
          部分图标未能加载
          <button
            type="button"
            onClick={() => {
              setFailed(false);
              void Promise.all(records.map(({ name }) => preloadIcon(name))).then(
                () => setAttempt((value) => value + 1),
                () => setFailed(true),
              );
            }}
          >
            重新加载
          </button>
        </div>
      )}
      <div className={styles.catalog} style={{ color }} dir={direction}>
        {records.map(({ name }) => (
          <button
            key={name}
            className={styles.iconItem}
            type="button"
            aria-haspopup="dialog"
            title={name}
            onClick={(event) => {
              // WebKit does not focus buttons on pointer activation. Set the dialog return target.
              event.currentTarget.focus({ preventScroll: true });
              inspect(name);
            }}
          >
            <Preview
              key={attempt}
              name={name}
              animated={animated && !reduced}
              variant={variant}
              size={size}
              replay={replay}
              onError={() => setFailed(true)}
            />
            <span dir="ltr">{name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
