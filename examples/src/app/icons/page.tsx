/**
 * Exposes the icon catalog guide as a Next.js application route.
 */
import type { Metadata } from "next";

import { IconsGuide } from "../../module/icons/icons-guide";

/**
 * Sets the document title for the icon catalog guide.
 */
export const metadata: Metadata = {
  title: "图标库 · Miaixz Icons",
  description:
    "浏览 Miaixz 全部静态与动态图标，搜索分类、比较四种风格，复制 React 代码或下载 SVG。",
};

/**
 * Renders the icon catalog and axis-controls guide route.
 *
 * @returns Icon guide page element.
 */
export default function IconsPage() {
  return <IconsGuide />;
}
