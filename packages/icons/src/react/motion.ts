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
 * Observes interaction and visibility only for icons with a motion request.
 */
import { useState, useEffect } from "react";

/**
 * Selects the source of interactive motion or leaves playback to the caller.
 */
export type IconTrigger = "auto" | "self" | "parent" | "manual";

const interactive =
  'button,a[href],summary,label,input,select,textarea,[role="button"],[role="link"],[role="tab"],[data-miaixz-trigger]';
const blocked = ':disabled,[aria-disabled="true"],[inert]';

/**
 * Binds the nearest trigger, with no extra tab stop or global pointer handlers.
 * @param root - Mounted SVG element.
 * @param trigger - How the control is selected.
 * @param enabled - Whether interactive motion is allowed.
 * @returns True while hovered, keyboard focused, or pressed.
 */
export function useTrigger(
  root: { current: SVGSVGElement | null },
  trigger: IconTrigger,
  enabled: boolean,
) {
  const [engaged, setEngaged] = useState(false);
  useEffect(() => {
    const box = root.current?.parentElement;
    if (!box || !enabled || trigger === "manual") return;
    const owner = box.parentElement?.closest<HTMLElement>(interactive);
    const target: Element =
      trigger === "self"
        ? box
        : (owner ?? (trigger === "parent" ? (box.parentElement ?? box) : box));
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let hovered = false,
      pressed = false,
      focused = false;
    /**
     * A disabled control may stop dispatching pointer events immediately.
     * Watch just the active trigger's ancestor chain until the gesture ends.
     */
    let observer: MutationObserver | undefined;
    const update = () => {
      if (box.closest(blocked)) hovered = pressed = focused = false;
      const playing = !query?.matches && (hovered || pressed || focused);
      if (!playing) {
        observer?.disconnect();
        observer = undefined;
      } else if (!observer) {
        observer = new MutationObserver(update);
        for (let node: HTMLElement | null = box; node; node = node.parentElement) {
          observer.observe(node, { attributeFilter: ["disabled", "aria-disabled", "inert"] });
        }
      }
      setEngaged(playing);
    };
    const events: Record<string, EventListener> = {
      pointerenter: (e) => {
        hovered = (e as PointerEvent).pointerType !== "touch";
        update();
      },
      pointerleave: () => {
        hovered = pressed = false;
        update();
      },
      pointerdown: () => {
        pressed = true;
        update();
      },
      pointerup: () => {
        pressed = false;
        update();
      },
      pointercancel: () => {
        hovered = pressed = false;
        update();
      },
      focusin: () => {
        focused = target.matches(":focus-visible");
        update();
      },
      focusout: () => {
        focused = false;
        update();
      },
    };
    for (const [event, handler] of Object.entries(events)) target.addEventListener(event, handler);
    query?.addEventListener("change", update);
    return () => {
      for (const [event, handler] of Object.entries(events))
        target.removeEventListener(event, handler);
      query?.removeEventListener("change", update);
      observer?.disconnect();
      setEngaged(false);
    };
  }, [root, enabled, trigger]);
  return enabled && trigger !== "manual" && engaged;
}

/**
 * Suspends continuous progress motion while the icon cannot be seen.
 * @param root - Mounted SVG element.
 * @param run - Whether a controlled progress task is running.
 * @returns True for a visible running task.
 */
export function useProgress(root: { current: SVGSVGElement | null }, run: boolean) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!run || !root.current) return;
    let inView = typeof IntersectionObserver === "undefined";
    const refresh = () => setVisible(inView && !document.hidden);
    const observer = inView
      ? null
      : new IntersectionObserver(([entry]) => {
          inView = !!entry?.isIntersecting;
          refresh();
        });
    observer?.observe(root.current);
    document.addEventListener("visibilitychange", refresh);
    refresh();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [run, root]);
  return run && visible;
}
