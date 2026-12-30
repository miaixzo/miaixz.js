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
 * Covers synchronous geometry, asynchronous selection and local user interaction.
 */

import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  Icon,
  IconScope,
  iconAction,
  preloadIcon,
  type IconName,
  type IconProps,
} from "../../src/index.js";
import { readIcon, resetIconFontLoads } from "../../src/runtime/font.js";
import { artwork } from "../../src/runtime/geometry.js";
import { pages } from "../../src/runtime/routes.js";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { ICON_NAMES } from "../../src/values/icons.js";
vi.mock("../../src/runtime/routes.js", async () => {
  const { pathToFileURL } = await import("node:url");
  const { resolve } = await import("node:path");
  const routes = await import(pathToFileURL(resolve(process.cwd(), "dist/runtime/routes.js")).href);
  return { ...routes, pages: routes.pages.map((fn: () => Promise<unknown>) => vi.fn(fn)) };
});
beforeEach(async () => {
  resetIconFontLoads();
  await Promise.all(
    (
      [
        "activity",
        "folder",
        "loader",
        "mail",
        "clock",
        "shield-check",
        "heart",
        "google-workspace",
        "microsoft-entra",
      ] as const
    ).map(preloadIcon),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  [undefined, "red"],
  ["purple", "purple"],
] as const)("accepts optional color %s in IconProps and JSX", (color, expected) => {
  const props: IconProps = { name: "folder", color };
  const { container } = render(
    <IconScope color="red">
      <Icon {...props} />
      <Icon name="folder" color={color} />
      <Icon name="folder" />
    </IconScope>,
  );
  const icons = container.querySelectorAll<HTMLElement>(".miaixz-icon");
  expect(Array.from(icons, (icon) => icon.style.color)).toEqual([expected, expected, "red"]);
});

it("keeps a nested palette, counters, stroke mask and independent gradient ids", () => {
  const ref = createRef<HTMLSpanElement>();

  const { container } = render(
    <IconScope color="red" variant="layered" secondary="gold">
      <Icon name="folder" trigger="auto" ref={ref} label=" Folder " size={12} />
      <IconScope tone="info">
        <Icon name="folder" trigger="auto" />
        <Icon name="folder" trigger="auto" tone="success" />
        <Icon name="folder" trigger="auto" color="purple" />
      </IconScope>
      <Icon name="folder" trigger="auto" variant="outline" strokeWidth={1} />
      <Icon name="folder" trigger="auto" variant="duotone" />
      <Icon name="folder" trigger="auto" variant="filled" />
      <Icon name="loader" trigger="auto" variant="duotone" />
      <Icon name="loader" trigger="auto" variant="filled" />
    </IconScope>,
  );
  const svg = [...container.querySelectorAll("svg")];
  expect(ref.current).toBe(svg[0]?.parentElement);
  expect(ref.current?.getAttribute("aria-label")).toBe("Folder");
  expect(svg[0]?.getAttribute("data-small")).toBe("true");
  expect(ref.current?.style.color).toBe("red");
  expect(svg[1]?.parentElement?.style.color).toContain("info");
  expect(svg[2]?.parentElement?.style.color).toContain("success");
  expect(svg[3]?.parentElement?.style.color).toBe("purple");
  expect(svg[4]?.querySelectorAll("mask")).toHaveLength(1);
  expect(svg[5]?.querySelector(".miaixz-icon-art-face")?.getAttribute("d")).toContain("M");
  expect(svg[6]?.dataset.variant).toBe("filled");
  expect(svg[7]?.querySelectorAll('[data-plane="back"]')).toHaveLength(1);
  expect(svg[7]?.querySelectorAll('[data-plane="front"][data-moving]')).toHaveLength(2);
  const ids = [...container.querySelectorAll("[id]")].map((node) => node.id);
  expect(new Set(ids).size).toBe(ids.length);
});

it("honors pointer, keyboard, cancellation, controlled state and disabled ancestors", () => {
  const { container, rerender } = render(
    <button type="button">
      <span>
        <Icon name="folder" trigger="auto" />
      </span>
    </button>,
  );
  const owner = container.querySelector("button")!;
  const svg = container.querySelector("svg")!;
  fireEvent.pointerEnter(owner);
  expect(svg.dataset.play).toBe("auto");
  fireEvent.pointerLeave(owner);
  expect(svg.dataset.play).toBeUndefined();
  fireEvent.pointerDown(owner);
  expect(svg.dataset.play).toBe("auto");
  fireEvent.pointerCancel(owner);
  expect(svg.dataset.play).toBeUndefined();
  fireEvent.pointerDown(owner);
  fireEvent.pointerUp(owner);
  expect(svg.dataset.play).toBeUndefined();
  act(() => owner.focus());
  expect(svg.dataset.play).toBe("auto");
  act(() => owner.blur());
  expect(svg.dataset.play).toBeUndefined();
  owner.disabled = true;
  fireEvent.pointerEnter(owner);
  expect(svg.dataset.play).toBeUndefined();
  rerender(<Icon name="folder" trigger="self" />);
  const self = container.querySelector("svg")!;
  fireEvent.pointerEnter(self.parentElement!);
  expect(self.dataset.play).toBe("auto");
  rerender(<Icon name="folder" trigger="manual" />);
  fireEvent.pointerEnter(self.parentElement!);
  expect(self.dataset.play).toBeUndefined();
  rerender(<Icon name="folder" trigger="auto" active={false} />);
  fireEvent.pointerEnter(self.parentElement!);
  expect(self.dataset.play).toBeUndefined();
  rerender(<Icon name="folder" trigger="auto" active />);
  expect(self.dataset.play).toBe("active");
  rerender(
    <IconScope motion="none">
      <IconScope motion="auto">
        <Icon name="loader" trigger="auto" active />
      </IconScope>
    </IconScope>,
  );
  expect(container.querySelector("svg")?.dataset.motion).toBe("none");
});

it.each(["disabled", "aria-disabled", "inert"])(
  "cancels an engaged trigger when an ancestor becomes %s without a pointer event",
  async (attribute) => {
    const { container } = render(
      <fieldset>
        <button type="button">
          <Icon name="folder" trigger="auto" variant="layered" size={12} />
        </button>
      </fieldset>,
    );
    const field = container.querySelector("fieldset")!;
    const button = container.querySelector("button")!;
    const svg = container.querySelector("svg")!;
    fireEvent.pointerEnter(button);
    expect(svg.dataset.play).toBe("auto");
    field.setAttribute(attribute, "true");
    await waitFor(() => expect(svg.dataset.play).toBeUndefined());
    field.removeAttribute(attribute);
    await act(async () => {});
    expect(svg.dataset.play).toBeUndefined();
    fireEvent.pointerLeave(button);
    fireEvent.pointerEnter(button);
    expect(svg.dataset.play).toBe("auto");
  },
);

it("suppresses automatic motion on reduced motion and pauses a hidden controlled loader", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  let refresh: (changes: { isIntersecting: boolean }[]) => void = () => {};
  const disconnect = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      /**
       * Captures the observer for deterministic visibility changes.
       * @param callback - Intersection change handler.
       */
      constructor(callback: typeof refresh) {
        refresh = callback;
      }
      observe = vi.fn();
      disconnect = disconnect;
    },
  );
  const { container, rerender, unmount } = render(<Icon name="loader" trigger="parent" />);
  fireEvent.pointerEnter(container);
  const svg = container.querySelector("svg")!;
  expect(svg.dataset.play).toBeUndefined();
  rerender(<Icon name="loader" trigger="auto" active />);
  act(() => refresh([{ isIntersecting: true }]));
  expect(svg.dataset.loop).toBe("true");
  act(() => refresh([]));
  expect(svg.dataset.loop).toBeUndefined();
  unmount();
  expect(disconnect).toHaveBeenCalled();
});

it("validates options and supports synchronous server markup", () => {
  for (const props of [{ size: 0 }, { duration: -5 }, { label: " " }, { strokeWidth: 4 }])
    expect(() => renderToStaticMarkup(<Icon name="folder" trigger="auto" {...props} />)).toThrow();
  expect(
    renderToStaticMarkup(<Icon name="activity" trigger="manual" size="inline" tone="disabled" />),
  ).toContain("miaixz-icon-art-trace");
  for (const name of ["google-workspace", "microsoft-entra"] as const) {
    expect(renderToStaticMarkup(<Icon name={name} trigger="manual" />)).toContain(
      'data-action="' + iconAction(name) + '"',
    );
  }
  expect(() => artwork(false, ["???"], 24, 1)).toThrow("Malformed");
  expect(iconAction("accessibility")).toBeTruthy();
  const invalid = "__proto__" as IconName;
  expect(() => preloadIcon(invalid)).toThrow();
  expect(() => iconAction(invalid)).toThrow();
  expect(() => renderToStaticMarkup(<Icon name={invalid} />)).toThrow();
});

it("shares the page and the reviewed movement for historical spellings", async () => {
  resetIconFontLoads();
  const legacy = preloadIcon("align-center-horizontal");
  expect(legacy).toBe(preloadIcon("align-h-center"));
  await legacy;
  expect(readIcon("align-center-horizontal", true)?.parts).toBe(
    readIcon("align-h-center", true)?.parts,
  );
  expect(iconAction("align-center-horizontal")).toBe(iconAction("align-h-center"));
});

it("reserves the public box, ignores a stale result and retries a rejected page", async () => {
  const request = vi.mocked(pages[0]!);
  resetIconFontLoads();
  let finish!: () => void;
  const gate = new Promise<void>((resolve) => {
    finish = resolve;
  });
  const original = request.getMockImplementation()!;
  request.mockImplementationOnce(async () => {
    await gate;
    return original();
  });
  const pending = preloadIcon("accessibility");
  const { container, rerender } = render(
    <Icon name="accessibility" variant="layered" label="Image" size={26} />,
  );
  const root = container.firstElementChild!;
  expect(root.getAttribute("style")).toContain("26px");
  expect(root.querySelector('[data-state="loading"]')).not.toBeNull();
  rerender(<Icon name="loader" variant="layered" />);
  await waitFor(() => expect(root.querySelector("svg")?.dataset.name).toBe("loader"));
  await act(async () => {
    finish();
    await pending;
  });
  expect(root.querySelector("svg")?.dataset.name).toBe("loader");
  resetIconFontLoads();
  request.mockRejectedValueOnce(new Error("offline"));
  const failed = vi.fn();
  rerender(<Icon name="accessibility" variant="duotone" onLoadError={failed} />);
  await waitFor(() => expect(failed).toHaveBeenCalledOnce());
  expect(root.querySelector('[data-state="failed"]')).not.toBeNull();
  await preloadIcon("accessibility");
  rerender(<Icon name="accessibility" variant="duotone" />);
  expect(root.querySelector("svg")).not.toBeNull();
});
it("uses all optical endpoints and interpolates explicit weights", () => {
  const paths = readIcon("folder", true)!.parts![0];
  const at = (size: number, fill: number) => artwork(false, paths, size, fill)[0]![2];
  expect(at(12, 0)).not.toBe(at(24, 0));
  expect(at(40, 0)).not.toBe(at(24, 0));
  expect(at(16, 0.5)).not.toBe(at(16, 0));
  expect(at(16, 0.5)).not.toBe(at(16, 1));
});

it("preserves transparent moving counters and solid silhouettes", () => {
  for (const name of ["clock", "mail", "shield-check", "heart"] as const) {
    const html = renderToStaticMarkup(<Icon name={name} variant="filled" active />);
    expect(html.includes("-detail")).toBe(name !== "heart");
    const face = html.match(/class="miaixz-icon-art-face"[^>]*? d="([^"]+)"/u);
    expect(face?.[1]).toBeTruthy();
    expect(face?.[1]).not.toContain("ZM");
  }
});

it("moves the solid cutout on the same hinge as the colored mail flap", () => {
  const { container } = render(
    <>
      <Icon name="mail" trigger="manual" size={12} variant="filled" />
      <Icon name="mail" trigger="manual" size={12} variant="duotone" />
    </>,
  );
  const [mask, flap, accent] = container.querySelectorAll<SVGGElement>('[data-part="1"]');
  expect(mask?.closest("mask")).not.toBeNull();
  expect(mask?.style.transformOrigin).toBe("12px 5px");
  for (const part of [flap, accent]) {
    expect(part?.style.transformOrigin).toBe(mask?.style.transformOrigin);
    expect(part?.style.getPropertyValue("--miaixz-icon-art-move")).toBe(
      mask?.style.getPropertyValue("--miaixz-icon-art-move"),
    );
  }
});

it("does not fetch any glyph pages for ordinary calls and preserves the host across style changes", async () => {
  resetIconFontLoads();
  vi.clearAllMocks();
  const ref = createRef<HTMLSpanElement>();
  const { rerender } = render(<Icon ref={ref} name="folder" />);
  const host = ref.current!;
  expect(host.querySelector(".miaixz-icon-glyph")).not.toBeNull();
  for (const request of pages) expect(request).not.toHaveBeenCalled();
  await preloadIcon("folder");
  rerender(<Icon ref={ref} name="folder" variant="duotone" />);
  expect(ref.current).toBe(host);
  const surface = host.querySelector("svg");
  expect(surface).not.toBeNull();
  fireEvent.pointerEnter(host);
  expect(surface?.dataset.play).toBeUndefined();
  rerender(<Icon ref={ref} name="folder" variant="duotone" active motion="none" />);
  expect(host.querySelector("svg")).toBe(surface);
  expect(surface?.dataset.play).toBe("active");
  expect(surface?.dataset.motion).toBe("none");
});

it("keeps every compiled gesture and paint group aligned with its canonical codepoint", async () => {
  const { loadIconSource } = await import(
    pathToFileURL(resolve("../../.github/scripts/modules/icons/source.mjs")).href
  );
  const { icons } = await loadIconSource();
  const names = Object.keys(ICON_NAMES) as IconName[];
  await Promise.all(names.map(preloadIcon));
  const invalid = [];
  for (const { name, action, codepoint, paint, motion } of icons) {
    const glyph = readIcon(name, true);
    const [geometry, drawing] = glyph?.parts ?? [];
    const ids = drawing?.groups.flatMap(([targets]) => targets) ?? [];
    if (
      !geometry ||
      !drawing ||
      glyph?.codepoint !== codepoint ||
      iconAction(name) !== action ||
      geometry.some((part) => !part) ||
      !ids.length ||
      ids.some((i) => i < 0 || i >= geometry.length + Number(!!paint?.divider)) ||
      drawing.groups.length !== (Array.isArray(motion) ? motion.length : 1) ||
      drawing.pane !== paint?.pane ||
      drawing.detail?.facet?.[1] !== paint?.light?.shift[0] ||
      Object.keys(drawing.detail?.indicators ?? {}).length !== (paint?.marks?.length ?? 0)
    )
      invalid.push(name);
  }
  expect(invalid).toEqual([]);
}, 30000);

it("hydrates a preloaded historical name without replacing the host or requesting another page", async () => {
  const { hydrateRoot } = await import("react-dom/client");
  await preloadIcon("align-center-horizontal");
  vi.clearAllMocks();
  const container = document.createElement("div");
  const tree = <Icon name="align-h-center" variant="layered" label="Align" />;
  const { renderToString } = await import("react-dom/server");
  container.innerHTML = renderToString(
    <Icon name="align-center-horizontal" variant="layered" label="Align" />,
  );
  const span = container.firstElementChild,
    svg = container.querySelector("svg");
  const error = vi.fn();
  const root = hydrateRoot(container, tree, { onRecoverableError: error });
  await act(async () => {
    await new Promise((done) => setTimeout(done, 20));
  });
  expect(container.firstElementChild).toBe(span);
  expect(container.querySelector("svg")).toBe(svg);
  expect(svg).not.toBeNull();
  expect(error).not.toHaveBeenCalled();
  for (const page of pages) expect(page).not.toHaveBeenCalled();
  act(() => root.unmount());
});

it("limits local rasterization to marked 12px color artwork, even at rest", async () => {
  await Promise.all([
    preloadIcon("required-field"),
    preloadIcon("whiteboard"),
    preloadIcon("folder"),
    preloadIcon("text-align-justify"),
  ]);
  const { container } = render(
    <>
      <Icon name="required-field" size={12} variant="duotone" motion="none" />
      <Icon name="required-field" size={12} variant="layered" trigger="auto" />
      <Icon name="required-field" size={16} variant="layered" />
      <Icon name="required-field" size={12} variant="filled" trigger="auto" />
      <Icon name="required-field" size={12} variant="outline" trigger="auto" />
      <Icon name="whiteboard" size={12} variant="duotone" />
      <Icon name="folder" size={12} variant="duotone" />
      <Icon name="folder" size={16} variant="layered" />
      <Icon name="text-align-justify" size={12} variant="layered" />
    </>,
  );
  const surfaces = container.querySelectorAll("svg[data-local-raster]");
  expect(Array.from(surfaces, (svg) => svg.getAttribute("data-local-raster"))).toEqual([
    "filter",
    "filter",
    "surface",
    "filter",
  ]);
  expect(
    container.querySelector("svg[data-local-raster='surface']")?.getAttribute("data-name"),
  ).toBe("folder");
  const filters = container.querySelectorAll("filter");
  expect(filters).toHaveLength(3);
  expect(new Set(Array.from(filters, (filter) => filter.id)).size).toBe(3);
  for (const svg of container.querySelectorAll("svg[data-local-raster='filter']")) {
    const filter = svg.querySelector("filter")!;
    expect(svg.querySelector(".miaixz-icon-art-direction")?.getAttribute("filter")).toBe(
      "url(#" + filter.id + ")",
    );
  }
});
