"use client";

import {
  Icon,
  iconAction,
  type IconVariant,
  isIconName,
  parseIconName,
  type IconName,
  type IconSize,
} from "@miaixz/icons";
import { ICON_CATALOG } from "@miaixz/icons/catalog";
import type { IconCategory } from "@miaixz/icons/catalog";
import { useTheme } from "@miaixz/ui/theme";
import { Tabs } from "@miaixz/ui/tabs";
import { useEffect, useMemo, useRef, useState } from "react";

import { CodeBlock, GuideSection } from "../../shared/guide/guide-parts";
import { categories, keywords, colors as swatches, variants } from "./catalog-options";
import { IconGrid } from "./icon-grid";
import { MotionGallery } from "./motion-gallery";
import styles from "./icons-guide.module.css";

const semanticSizes: readonly IconSize[] = [
  "indicator",
  "inline",
  "control",
  "navigation",
  "feature",
  "display",
];
const pageSize = 96;
const orderedCatalog = [...ICON_CATALOG].sort((left, right) =>
  left.name < right.name ? -1 : left.name > right.name ? 1 : 0,
);
const refinementFills = [0, 0.25, 0.5, 0.75, 1] as const;

/**
 * Selects the pilot icons used to preview source refinement at different font sizes.
 */
const refinementPilots: readonly IconName[] = [
  "layout-dashboard",
  "folder",
  "building",
  "shield-check",
  "workflow",
  "scroll-text",
  "server-cog",
  "settings",
];
const refinementSizes = [12, 16, 20, 24, 32, 40] as const;

const totals = new Map<IconCategory, number>();
for (const { category } of ICON_CATALOG) totals.set(category, (totals.get(category) ?? 0) + 1);
const labels: Partial<Record<IconCategory, readonly [string, IconName]>> = categories;
const preferred = Object.keys(labels) as IconCategory[];
const categoryKeys = [
  ...preferred.filter((key) => totals.has(key)),
  ...[...totals.keys()].filter((key) => !labels[key]),
];
const categoryInfo = (key: IconCategory) => labels[key] ?? ([key, "folder"] as const);
const actions = [...new Set(ICON_CATALOG.map((record) => iconAction(record.name)))].sort();
const families = [...new Set(orderedCatalog.map((record) => record.name.split("-")[0]!))];
const number = new Intl.NumberFormat("zh-CN");
const install = "npm install @miaixz/icons";

/** Keeps the install command selectable even when the browser blocks clipboard writes. */
function GalleryHeader() {
  const [notice, setNotice] = useState("");
  const command = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 1800);
    return () => window.clearTimeout(timer);
  }, [notice]);
  return (
    <header className={styles.hero}>
      <div>
        <h1>图标库</h1>
        <p>
          {number.format(ICON_CATALOG.length)} 个图标 <i /> {categoryKeys.length} 个分类 <i />{" "}
          {Object.keys(variants).length} 种风格
        </p>
      </div>
      <button
        type="button"
        className={styles.install}
        aria-label="复制安装命令"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(install);
            setNotice("已复制");
          } catch {
            if (command.current) window.getSelection()?.selectAllChildren(command.current);
            setNotice("请手动复制");
          }
        }}
      >
        <Icon name="terminal" size={16} />
        <code ref={command}>{install}</code>
        <Icon name={notice === "已复制" ? "check-line" : "copy"} size={15} />
        <span role="status">{notice}</span>
      </button>
      <div aria-hidden="true" className={styles.art}>
        <span>
          <Icon name="zap" color="#f59b22" size={36} variant="layered" motion="none" />
        </span>
        <span>
          <Icon name="layers" color="#4d65ef" size={56} variant="layered" motion="none" />
        </span>
        <span>
          <Icon name="heart" color="#f15080" size={40} variant="layered" motion="none" />
        </span>
        <span>
          <Icon name="rocket" color="#7250e9" size={64} variant="layered" motion="none" />
        </span>
        <span>
          <Icon name="sparkles" color="#08ad9e" size={36} variant="layered" motion="none" />
        </span>
      </div>
    </header>
  );
}

/** Browses one shared selection and result set in either playback mode. */
export function IconsGuide() {
  const [animated, setAnimated] = useState(false);
  const [variant, setVariant] = useState<IconVariant>("duotone");
  const { resolvedColorMode } = useTheme();
  const colors = swatches.map(
    ([label, light, dark]) => [label, resolvedColorMode === "dark" ? dark : light] as const,
  );
  const [paint, setPaint] = useState<number | string>(0);
  const color = typeof paint === "number" ? colors[paint]![1] : paint;
  const [size, setSize] = useState(32);
  const [action, setAction] = useState("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<IconCategory | "all">("all");
  const [familyQuery, setFamilyQuery] = useState("");
  const [advanced, setAdvanced] = useState(false);
  const [fill, setFill] = useState(0);
  const [opsz, setOpsz] = useState(24);
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  const [page, setPage] = useState(0);
  const [matrixExpanded, setMatrixExpanded] = useState(false);
  const [selected, setSelected] = useState<IconName>("folder");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const catalog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const url = new URL(location.href);
    const icon = url.searchParams.get("icon");
    const mode = url.searchParams.get("tab");
    setAnimated(mode === "dynamic" || (mode !== "static" && url.hash === "#motion"));
    if (icon && isIconName(icon)) setSelected(parseIconName(icon));
    if ((icon && isIconName(icon)) || (!icon && url.hash === "#motion")) setOpen(true);
    function shortcut(e: KeyboardEvent) {
      if (
        e.key !== "/" ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        dialog.current?.open ||
        (e.target instanceof Element &&
          e.target.closest("input, textarea, select, [contenteditable]"))
      )
        return;
      e.preventDefault();
      search.current?.focus();
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      dialog.current?.scrollTo(0, 0);
    }
  }, [open]);

  const family = familyQuery.trim().toLowerCase();
  const matches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const exactName = isIconName(normalizedQuery) ? parseIconName(normalizedQuery) : undefined;
    return orderedCatalog.filter((record) => {
      const categoryMatches = category === "all" || record.category === category;
      const familyMatches = !family || record.name.split("-")[0] === family;
      const queryMatches =
        normalizedQuery === "" ||
        record.name === exactName ||
        record.name.includes(normalizedQuery) ||
        record.category.includes(normalizedQuery) ||
        categoryInfo(record.category)[0].toLowerCase().includes(normalizedQuery) ||
        keywords[record.name]?.includes(normalizedQuery) ||
        record.name.split("-").some((part) => keywords[part]?.includes(normalizedQuery));
      return (
        categoryMatches &&
        familyMatches &&
        queryMatches &&
        (action === "all" || action === iconAction(record.name))
      );
    });
  }, [category, family, query, action]);
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const visible = useMemo(
    () => matches.slice(page * pageSize, (page + 1) * pageSize),
    [matches, page],
  );
  const selectedRecord = ICON_CATALOG.find((record) => record.name === selected)!;
  const accessibility = selectedRecord.name.replaceAll("-", " ");
  function reset() {
    setCategory("all");
    setQuery("");
    setAction("all");
    setFamilyQuery("");
    setPage(0);
    search.current?.focus();
  }
  function chooseCategory(value: typeof category) {
    setCategory(value);
    setPage(0);
    if ((catalog.current?.getBoundingClientRect().top ?? 0) < 0) {
      catalog.current?.scrollIntoView({ behavior: "instant" });
    }
  }
  function changePage(index: number) {
    setPage(index);
    catalog.current?.scrollIntoView({ behavior: "instant" });
    catalog.current?.focus({ preventScroll: true });
  }
  const pagination = (
    <nav className={styles.pagination} aria-label="图标目录分页">
      <button
        type="button"
        aria-label="上一页"
        disabled={!page}
        onClick={() => changePage(page - 1)}
      >
        <Icon name="chevron-left" size={16} />
      </button>
      <label>
        <select aria-label="跳转页码" value={page} onChange={(e) => changePage(+e.target.value)}>
          {Array.from({ length: pageCount }, (_, index) => (
            <option key={index} value={index}>
              {index + 1}
            </option>
          ))}
        </select>
        <span>/ {pageCount}</span>
      </label>
      <button
        type="button"
        aria-label="下一页"
        disabled={page + 1 >= pageCount}
        onClick={() => changePage(page + 1)}
      >
        <Icon name="chevron-right" size={16} />
      </button>
    </nav>
  );
  const panel = (
    <div className={styles.layout}>
      <aside className={styles.categories} aria-label="按分类浏览">
        <h2>图标分类</h2>
        <button
          type="button"
          aria-pressed={category === "all"}
          onClick={() => chooseCategory("all")}
        >
          <Icon name="layout-grid" size={18} />
          全部图标<small>{number.format(ICON_CATALOG.length)}</small>
        </button>
        {categoryKeys.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={category === key}
            onClick={() => chooseCategory(key)}
          >
            <Icon name={categoryInfo(key)[1]} size={18} />
            {categoryInfo(key)[0]}
            <small>{totals.get(key)}</small>
          </button>
        ))}
      </aside>
      <div className={styles.results}>
        <div className={styles.toolbar}>
          <div className={styles.variants} role="group" aria-label="图标风格">
            {(Object.keys(variants) as IconVariant[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === variant}
                onClick={() => setVariant(key)}
              >
                <Icon name="heart" size={17} motion="none" variant={key} />
                {variants[key]}
              </button>
            ))}
          </div>
          <div className={styles.palette} role="group" aria-label="图标颜色">
            {colors.map(([label, value], index) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                title={label}
                aria-pressed={value === color}
                style={{ color: value }}
                onClick={() => setPaint(index)}
              />
            ))}
            <label
              title="自定义颜色"
              data-custom={!colors.some(([, value]) => value === color)}
              style={{ color }}
            >
              <input
                type="color"
                aria-label="自定义图标颜色"
                value={color}
                onChange={(e) => setPaint(e.target.value)}
              />
            </label>
          </div>
          <select
            className={styles.mobileCategory}
            aria-label="图标分类"
            value={category}
            onChange={(e) => {
              chooseCategory(e.target.value as typeof category);
            }}
          >
            <option value="all">全部分类</option>
            {categoryKeys.map((key) => (
              <option key={key} value={key}>
                {categoryInfo(key)[0]}
              </option>
            ))}
          </select>
          <select aria-label="图标尺寸" value={size} onChange={(e) => setSize(+e.target.value)}>
            {[12, 16, 20, 24, 28, 32, 40, 48].map((n) => (
              <option key={n} value={n}>
                {n} px
              </option>
            ))}
          </select>
          <button
            type="button"
            aria-expanded={advanced}
            aria-controls="filters"
            onClick={() => setAdvanced(!advanced)}
          >
            <Icon name="sliders-horizontal" size={16} />
            筛选{(family || action !== "all") && " •"}
          </button>
        </div>
        <div className={styles.filters} hidden={!advanced} id="filters">
          <label>
            图标族
            <input
              type="search"
              list="families"
              value={familyQuery}
              placeholder="完整族名，如 car"
              onChange={(e) => {
                setFamilyQuery(e.target.value);
                setPage(0);
              }}
            />
          </label>
          <datalist id="families">
            {advanced &&
              families
                .filter((value) => value.startsWith(familyQuery.trim().toLowerCase()))
                .slice(0, 60)
                .map((name) => <option key={name} value={name} />)}
          </datalist>
          <label>
            动作
            <select
              value={action}
              onChange={(e) => {
                setAction(e.target.value);
                setPage(0);
              }}
            >
              <option value="all">全部动作</option>
              {actions.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={reset}>
            清空筛选
          </button>
        </div>
        <div className={styles.summary}>
          <span role="status">
            {category === "all" ? "全部图标" : categoryInfo(category)[0]}{" "}
            <b>{number.format(matches.length)}</b>
          </span>
          {matches.length > 0 && pagination}
        </div>
        {visible.length ? (
          <>
            <IconGrid
              key={visible[0]!.name}
              records={visible}
              animated={animated}
              variant={variant}
              color={color}
              size={size}
              direction={direction}
              inspect={(name) => {
                setSelected(name);
                setOpen(true);
              }}
            />
            {pageCount > 1 && pagination}
          </>
        ) : (
          <div className={styles.empty}>
            <Icon name="search" size={36} />
            没有匹配的图标
            <button type="button" onClick={reset}>
              清空筛选
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={styles.guide}>
      <GalleryHeader />
      <div
        id="catalog"
        ref={catalog}
        tabIndex={-1}
        className={styles.browser}
        role="region"
        aria-label="图标目录"
      >
        <Tabs
          label="图标展示方式"
          value={animated ? "dynamic" : "static"}
          onValueChange={(value) => {
            setAnimated(value === "dynamic");
            const url = new URL(location.href);
            if (value === "dynamic") url.searchParams.set("tab", value);
            else url.searchParams.delete("tab");
            window.history.replaceState(window.history.state, "", url);
          }}
          activationMode="automatic"
          panelPadding="none"
          slotProps={{
            header: { className: styles.tabHeader },
            list: { className: styles.tabList },
            tab: { className: styles.tab },
            label: { className: styles.tabLabel },
            actions: { className: styles.searchBox },
          }}
          items={[
            {
              value: "static",
              label: (
                <>
                  <Icon name="grid-2x2" size={19} />
                  静态图标
                </>
              ),
              content: animated ? null : panel,
            },
            {
              value: "dynamic",
              label: (
                <>
                  <Icon name="circle-play" size={19} />
                  动态图标
                </>
              ),
              content: animated ? panel : null,
            },
          ]}
          actions={
            <label className={styles.search}>
              <Icon name="search" size={19} />
              <input
                ref={search}
                type="search"
                aria-label="搜索图标"
                aria-keyshortcuts="/"
                placeholder="搜索图标名称、中文关键词或分类"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
              />
              {!query && <kbd>/</kbd>}
            </label>
          }
        />
      </div>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label="图标详情"
        onClose={() => {
          setOpen(false);
          const url = new URL(location.href);
          if (url.hash === "#motion" || url.searchParams.has("icon")) {
            url.searchParams.delete("icon");
            if (url.hash === "#motion") url.hash = "";
            window.history.replaceState(window.history.state, "", url);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {open && (
          <div className={styles.detail}>
            <div className={styles.detailHeader}>
              <h2>{selected}</h2>
              <span>{categoryInfo(selectedRecord.category)[0]}</span>
              <button type="button" aria-label="关闭详情" onClick={() => dialog.current?.close()}>
                <Icon name="close" size={20} />
              </button>
            </div>
            <MotionGallery
              selected={selected}
              onSelect={setSelected}
              direction={direction}
              setDirection={setDirection}
              variant={variant}
              onVariant={setVariant}
              animated={animated}
              initialColor={color}
              initialDark={resolvedColorMode === "dark"}
            />
            <details>
              <summary>可变字体与实尺寸对照</summary>
              <GuideSection
                title="字形检查器"
                description="FILL 在 0 到 1 之间连续变化，opsz 由数值尺寸驱动。方向切换可核对需要镜像的图标。"
              >
                <div className={styles.inspector} dir={direction}>
                  <div className={styles.preview}>
                    <Icon
                      fill={fill}
                      label={`${accessibility} 图标预览`}
                      name={selected}
                      size={opsz}
                    />
                    <div>
                      <strong>{selected}</strong>
                      <span>{selectedRecord.category}</span>
                    </div>
                  </div>
                  <div className={styles.controls} dir="ltr">
                    <label>
                      <span>FILL {fill.toFixed(2)}</span>
                      <input
                        max="1"
                        min="0"
                        onChange={(event) => setFill(Number(event.currentTarget.value))}
                        step="0.05"
                        type="range"
                        value={fill}
                      />
                    </label>
                    <label>
                      <span>opsz {opsz}px</span>
                      <input
                        max="40"
                        min="12"
                        onChange={(event) => setOpsz(Number(event.currentTarget.value))}
                        step="1"
                        type="range"
                        value={opsz}
                      />
                    </label>
                    <fieldset>
                      <legend>direction</legend>
                      <button
                        aria-pressed={direction === "ltr"}
                        onClick={() => setDirection("ltr")}
                        type="button"
                      >
                        LTR
                      </button>
                      <button
                        aria-pressed={direction === "rtl"}
                        onClick={() => setDirection("rtl")}
                        type="button"
                      >
                        RTL
                      </button>
                    </fieldset>
                  </div>
                </div>
                <div className={styles.semanticSizes}>
                  {semanticSizes.map((size) => (
                    <div key={size}>
                      <Icon name={selected} size={size} />
                      <code>{size}</code>
                    </div>
                  ))}
                </div>
                <CodeBlock>{`import { Icon } from "@miaixz/icons";

<Icon
  name="${selected}"
  size="navigation"
  fill={${fill.toFixed(2)}}
  label="${accessibility}"
/>`}</CodeBlock>
              </GuideSection>

              <GuideSection
                title="实尺寸对照"
                description="对比八个图标在六种字号下的线性与实心字形。"
              >
                <div className={styles.refinementGrid} dir={direction}>
                  {refinementPilots.map((name) => (
                    <div className={styles.refinementRow} key={name}>
                      <code>{name}</code>
                      {refinementSizes.map((size) => (
                        <div className={styles.refinementCell} key={size}>
                          <span>{size}px</span>
                          <div>
                            <Icon
                              label={`${name} outline ${size}px`}
                              name={name}
                              size={size}
                              variant="outline"
                            />
                            <Icon
                              label={`${name} filled ${size}px`}
                              name={name}
                              size={size}
                              variant="filled"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </GuideSection>
            </details>
          </div>
        )}
      </dialog>
      <details onToggle={(event) => setMatrixExpanded(event.currentTarget.open)}>
        <summary>本页完整六尺寸 × 五填充对照</summary>
        {matrixExpanded && (
          <div className={styles.refinementGrid} dir={direction}>
            {visible.map((record) => (
              <div className={styles.refinementRow} key={record.name}>
                <code>{record.name}</code>
                {refinementSizes.map((size) => (
                  <div className={styles.refinementCell} key={size}>
                    <span>{size}px</span>
                    <div>
                      {refinementFills.map((value) => (
                        <Icon
                          key={value}
                          label={`${record.name} ${size}px FILL ${value}`}
                          name={record.name}
                          size={size}
                          fill={value}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </details>
    </div>
  );
}
