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
 * Defines the public icon directory names and categories.
 */
import type { IconName } from "./icons.js";
/**
 * Category identifiers declared by the canonical icon manifest.
 */
export type IconCategory =
  | "actions"
  | "animals"
  | "buildings"
  | "commerce"
  | "communication"
  | "data"
  | "development"
  | "devices"
  | "editing"
  | "education"
  | "entertainment"
  | "feedback"
  | "food"
  | "health"
  | "industry"
  | "interface"
  | "lifestyle"
  | "media"
  | "nature"
  | "navigation"
  | "people"
  | "science"
  | "security"
  | "shapes"
  | "sports"
  | "symbols"
  | "time"
  | "tools"
  | "transport";
/**
 * Public catalog projection containing only an icon's canonical name and category.
 */
export interface IconCatalogEntry {
  /**
   * Canonical name accepted by the Icon component.
   */
  readonly name: IconName;
  /**
   * Manifest category used for browsing and filtering.
   */
  readonly category: IconCategory;
}
const entries: readonly IconCatalogEntry[] = [
  {
    name: "accessibility",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "activity",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ad",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "add",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "air-vent",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "airplay",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "alarm-clock",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "alarm-clock-check",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "alarm-clock-minus",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "alarm-clock-off",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "alarm-clock-plus",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "alarm-smoke",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "album",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "align-h-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-dist-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-dist-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-dist-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-just-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-just-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-just-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-around",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-between",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-h-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-dist-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-dist-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-dist-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-just-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-just-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-just-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-around",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "align-v-between",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "ambulance",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ampersand",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "ampersands",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "amphora",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "anchor",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "angle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "antenna",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "anvil",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "aperture",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "app-window",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "app-window-mac",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "apple",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "archive",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "archive-restore",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "archive-x",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "armchair",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "arrow-big-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-down-dash",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-left-dash",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-right-dash",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-big-up-dash",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-a-z",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-from-bar",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-thin-wide",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-to-dot",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-to-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-wide-thin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-down-z-a",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-left-from-bar",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-left-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-left-to-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-right-from-bar",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-right-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-right-to-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-a-z",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-from-dot",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-from-bar",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-thin-wide",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-to-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-wide-thin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrow-up-z-a",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "arrows-up-from-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "asterisk",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "astroid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "at-sign",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "atom",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "audio-lines",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-lines-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-lines-x",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-waveform",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "award",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "axe",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "axis-3d",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "baby",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "backpack",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "backspace",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "badge",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-alert",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-cent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-check",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-dollar-sign",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-euro",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-help",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-indian-rupee",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-info",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-japanese-yen",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-percent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "badge-pound-sterling",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-russian-ruble",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-swiss-franc",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-turkish-lira",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "badge-x",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "baggage-claim",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "balloon",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "ban",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "banana",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bandage",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "banknote",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "banknote-arrow-down",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "banknote-arrow-up",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "banknote-check",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "banknote-x",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "barcode",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "barrel",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "baseline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bath",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "battery",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battery-charging",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battery-full",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battery-low",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battery-medium",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battery-plus",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battery-warning",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "beaker",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "bean",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bean-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bed",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bed-double",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bed-single",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "beef",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "beef-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "beer",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "beer-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bell",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-check",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-dot",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-electric",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-off",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-ring",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "between-h-end",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "between-h-start",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "between-v-end",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "between-v-start",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "biceps-flexed",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "binary",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "binoculars",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "biohazard",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bird",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "birdhouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bitcoin",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "blend",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "blender",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "blinds",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "blocks",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bluetooth",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bluetooth-connected",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bluetooth-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bluetooth-searching",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bold",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bolt",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "bomb",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "bone",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bone-fracture",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "book",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-a",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-alert",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-audio",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-check",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-copy",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-dashed",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-down",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-headphones",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-heart",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-image",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-key",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-lock",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-marked",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-minus",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-open",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-open-check",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-open-text",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-plus",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-search",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-text",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-type",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-up",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-up-double",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-user",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-x",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookmark",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookmark-check",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookmark-minus",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookmark-off",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookmark-plus",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookmark-x",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "boom-box",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bot",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bot-message-square",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bot-off",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bottle-wine",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bow-arrow",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "box",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "boxes",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "braces",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "brackets",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "brain",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "brain-circuit",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "brain-cog",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "brick-wall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "brick-wall-fire",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "brick-wall-shield",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "briefcase",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "briefcase-business",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "briefcase-belt",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "briefcase-medical",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bring-to-front",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "broccoli",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "broom",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "broom-sparkles",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "brush",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "brush-cleaning",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "bubbles",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bug",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bug-off",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bug-play",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "building",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "building-wide",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bus-front",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "cable",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "cable-car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "cake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cake-slice",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "calculator",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "calendar",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-arrow-down",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-arrow-up",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-check",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-check-out",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-clock",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-cog",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-date-one",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-days",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-fold",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-heart",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-minus",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-minus-out",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-off",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-plus",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-plus-out",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-range",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-search",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-sync",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-x",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-x-out",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendars",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "camera",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "camera-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "candy",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "candy-cane",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "candy-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cannabis",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cannabis-off",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "captions",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "captions-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "car-battery",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "car-front",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "car-taxi-front",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "caravan",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "card-sim",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "carrot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "case-lower",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "case-sensitive",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "case-upper",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cassette-tape",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "cast",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "castle",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "cat",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cctv",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "cctv-off",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "chart-area",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bar",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bar-big",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bar-decreasing",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bar-increasing",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bar-stacked",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-candlestick",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-column",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-column-big",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-column-fall",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-column-rise",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-column-stacked",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-gantt",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-line",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-network",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bare-col",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bare-col-fall",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bare-col-rise",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bare-combined",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-bare-gantt",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-pie",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-scatter",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-spline",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "check-check",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "check-line",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "chef-hat",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cherry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chess-bishop",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chess-king",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chess-knight",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chess-pawn",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chess-queen",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chess-rook",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chevron-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevron-first",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevron-last",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevron-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevron-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevron-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-down-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-left-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-lr-more",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-right-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "chevrons-up-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "church",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "cigarette",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cigarette-off",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "circle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-alert",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-out-sw",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-out-se",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-out-nw",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-out-ne",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-arrow-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-check",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-check-big",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-chevron-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-chevron-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-chevron-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-chevron-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-dashed",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-divide",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "circle-dollar-sign",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "circle-dot",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-dot-dashed",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-ellipsis",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "circle-equal",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "circle-euro",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "circle-fade-arrow-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "circle-fading-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-gauge",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "circle-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-off",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-parking",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "circle-parking-off",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "circle-pause",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "circle-percent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "circle-pile",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-play",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "circle-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-gbp",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "circle-power",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "circle-slash",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-slashed",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-small",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circle-star",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circle-stop",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "circle-user",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "circle-user-round",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "circle-x",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "circuit-board",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "citrus",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "clapperboard",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "clipboard",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-check",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-clock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-copy",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-list",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-minus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-paste",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-pen",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-pen-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-type",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipboard-x",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clock",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-alert",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-arrow-down",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-arrow-left",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-arrow-right",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-arrow-up",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-check",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-fading",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-1",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-10",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-11",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-12",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-2",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-3",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-5",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-6",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-7",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-8",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-hour-9",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-plus",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "close",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "closed-caption",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "cloud",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-alert",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-backup",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloud-check",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloud-cog",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloud-download",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloud-drizzle",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-fog",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-hail",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-lightning",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-moon",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-moon-rain",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-off",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloud-rain",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-rain-wind",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-snow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-sun",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-sun-rain",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cloud-sync",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloud-upload",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cloudy",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "clover",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "club",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "code",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "code-xml",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "coffee",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cog",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "coins",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "columns",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "columns-4",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "columns-settings",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "combine",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "command",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "compass",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "component",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "computer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "concierge-bell",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cone",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "confirm",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "construction",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "contact",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "contact-round",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "container",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "contrast",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "cookie",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cooking-pot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "copy",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copy-check",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copy-minus",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copy-plus",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copy-slash",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copy-x",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copyleft",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "copyright",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "corner-down-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-down-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-left-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-left-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-right-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-right-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-up-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "corner-up-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "cpu",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "creative-commons",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "credit-card",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "croissant",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "crop",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cross",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "crosshair",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "crown",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "cuboid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "cup-soda",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "currency",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cursor-arrow",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "cursor-arrow-off",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "cursor-arrow-tail",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "cylinder",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "dam",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "database",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-arrow-down",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-arrow-up",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-backup",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-check",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-minus",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-plus",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-search",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-x",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-zap",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "decimals-arrow-left",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "decimals-arrow-right",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "delete",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "dessert",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "diameter",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "diamond",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "diamond-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "diamond-percent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "diamond-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "dice-1",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dice-2",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dice-3",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dice-4",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dice-5",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dice-6",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dices",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "diff",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "disc",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "disc-album",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "disc-ring",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "disc-tracks",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "divide",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "dna",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dna-off",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dock",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "dog",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "dollar-sign",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "donut",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "door-closed",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "door-closed-locked",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "door-open",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "dot",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "download",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "drafting-compass",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "drama",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "drill",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "drone",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "droplet",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "droplet-off",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "droplets",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "drum",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "drumstick",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "dumbbell",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ear",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ear-off",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "earth",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "earth-lock",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "eclipse",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "edit",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "egg",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "egg-fried",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "egg-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "eject",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ellipse",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "equal",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "equal-approximately",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "equal-not",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "eraser",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "ethernet-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "euro",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ev-charger",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "expand",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "external-link",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "eye",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "eye-closed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "eye-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "eye-off",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "face-angry",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "face-expressionless",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "face-grinning",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "face-neutral",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "face-mild-frown",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "face-mild-smile",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "face-mild-smile-plus",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "factory",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fan",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "fast-forward",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "feather",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "fence",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "ferris-wheel",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "file",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-archive",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-axis-3d",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-badge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-box",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-braces",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-braces-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-chart-column",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-chart-col-rise",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-chart-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-chart-pie",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-check",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-check-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-clock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-code",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "file-code-corner",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "file-cog",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-diff",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-digit",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-down",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-exclamation",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-headphone",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-heart",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-help",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-image",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-input",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-key",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-lock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-minus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-minus-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-music",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-output",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-pen",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-pen-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-play",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-plus-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-scan",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-search",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-search-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-signal",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-sliders",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-spreadsheet",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-stack",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-symlink",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-terminal",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-text",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-type",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-type-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-up",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-user",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-video-camera",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-volume",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-x",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "file-x-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "files",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "film",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fingerprint-pattern",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "fire-extinguisher",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "fish-off",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "fish-symbol",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "fishing-hook",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "fishing-rod",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "flag",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "flag-off",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "flag-triangle-left",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "flag-triangle-right",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "flame",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "flame-kindling",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "flashlight",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "flashlight-off",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "flask-conical",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "flask-conical-off",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "flask-round",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "flip-h-arrows",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "flip-v-arrows",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "flower",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "flower-stem",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "focus",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "fold-horizontal",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "fold-vertical",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "folder",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-archive",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-bookmark",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-check",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-clock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-closed",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-code",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-cog",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-dot",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-down",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-git",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-git-branch",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-heart",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-input",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-kanban",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-key",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-lock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-minus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-open",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-open-dot",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-output",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-pen",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-root",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-search",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-search-out",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-symlink",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-sync",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-tree",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-up",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folder-x",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "folders",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-size-decrease",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-size-increase",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "footprints",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "forklift",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "form",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "forward",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "frame",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "fuel",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "fullscreen",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "funnel",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "funnel-plus",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "funnel-x",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "galaxy",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "gallery-h",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gallery-h-end",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gallery-thumbnails",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gallery-v",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gallery-v-end",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gamepad",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gamepad-directional",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gamepad-rounded",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gauge",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "gavel",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "gem",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "georgian-lari",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ghost",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gift",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "git-branch",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-branch-minus",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-branch-plus",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-commit-h",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-commit-v",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-compare",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-compare-arrows",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-fork",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-graph",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-merge",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-merge-conflict",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pr",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pr-arrow",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pr-closed",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pr-create",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pr-create-arrow",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pr-draft",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "glass-water",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "glasses",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "globe",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "globe-check",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "globe-lock",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "globe-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "globe-x",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "goal",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "gpu",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "graduation-cap",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "grape",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "grid",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grid-2x2",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grid-2x2-check",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grid-2x2-plus",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grid-2x2-x",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grid-3x2",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grip",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grip-horizontal",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "grip-vertical",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "group",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "guitar",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ham",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "hamburger",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "hammer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hand",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-coins",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-fist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-grab",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-heart",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "hand-helping",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-metal",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-platter",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "handbag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "handshake",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hard-drive",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "hard-drive-download",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "hard-drive-upload",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "hard-hat",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "hash",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "hat-glasses",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "haze",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hd",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "hdmi-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "heading",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "heading-1",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "heading-2",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "heading-3",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "heading-4",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "heading-5",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "heading-6",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "headphone-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "headphones",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "headset",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "heart",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-crack",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-handshake",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-minus",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-off",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-plus",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-pulse",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heart-x",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heater",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "helicopter",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "help",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "hexagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "highlighter",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "home",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "hop",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "hop-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "hospital",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "hotel",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "hourglass",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "house",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "house-heart",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "house-plug",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "house-plus",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "house-wifi",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "ice-cream-bowl",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "ice-cream-cone",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "id-card",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "id-card-lanyard",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "image",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-down",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-minus",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-play",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-plus",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-up",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-upscale",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "images",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "import",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "inbox",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "indian-rupee",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "infinity",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "info",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "inspection-panel",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "italic",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "iteration-ccw",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "iteration-cw",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "japanese-yen",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "joystick",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "kanban",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "kayak",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "key",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "key-round",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "key-square",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "keyboard",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "keyboard-music",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "keyboard-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lamp",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lamp-ceiling",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lamp-desk",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lamp-floor",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lamp-wall-down",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lamp-wall-up",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "land-plot",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "landmark",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "languages",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "laptop",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "laptop-minimal",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "laptop-minimal-check",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lasso",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "lasso-select",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layer-arrow-down",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layer-arrow-up",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layers",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layers-arrow-down",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layers-arrow-up",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layers-minus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layers-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layers-two",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layout-dashboard",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-freeform",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-grid",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-list",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-panel-left",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-panel-top",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-template",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "leaf",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "leafy-green",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lectern",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lens-concave",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "lens-convex",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "letter-size",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "library",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "library-big",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "life-buoy",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "ligature",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "lightbulb",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lightbulb-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "line-h-dot-right",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "line-squiggle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "line-style",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "link",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "link-horizontal",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "link-horizontal-off",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "list",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-check",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-checks",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-chevs-down-up",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-chevs-up-down",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-clock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-collapse",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-filter",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-filter-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-indent-decrease",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-indent-increase",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-minus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-music",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-ordered",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-restart",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-sort-ascending",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-sort-descending",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-todo",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-tree",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-video",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "list-x",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "loader",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "loader-pinwheel",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "loading",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "locate",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "locate-fixed",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "locate-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "lock",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "lock-keyhole",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "lock-keyhole-open",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "lock-open",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "log-in",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "log-out",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "logs",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "lollipop",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "luggage",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "magnet",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "mail",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-badge",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-check",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-clock",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-help",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-minus",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-open",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-plus",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-search",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-warning",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-x",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mailbox",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mails",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "map",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-minus",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-check",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-check-inside",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-house",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-minus",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-minus-inside",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-pen",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-plus",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-plus-inside",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-search",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-x",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pin-x-inside",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-pinned",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-plus",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "mars",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "mars-stroke",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "martini",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "maximize",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "maximize-diagonal",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "medal",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "megaphone",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "megaphone-off",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "memory-stick",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "menu",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "merge",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "msg-circle",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-check",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-code",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-dashed",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-heart",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-help",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-more",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-off",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-plus",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-reply",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-warning",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-circle-x",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-check",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-code",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-dashed",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-diff",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-dot",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-heart",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-lock",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-more",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-off",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-plus",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-quote",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-reply",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-share",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-text",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-warning",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "msg-square-x",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "messages-square",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "metronome",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mic",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mic-audio-lines",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mic-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mic-signal",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mic-vocal",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "microchip",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "microscope",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "microwave",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "midi-port",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "milestone",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "milk",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "milk-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "minimize",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "minimize-diagonal",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "mirror-rectangular",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "mirror-round",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "monitor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-check",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-cloud",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-cog",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-dot",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-down",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-pause",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-play",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-smartphone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-speaker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-stop",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-up",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monitor-x",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "moon",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "moon-star",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "mop",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "mop-sparkles",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "more-horizontal",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "more-vertical",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "mosque",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "motorbike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mountain",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "mountain-snow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "mouse",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mouse-left",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mouse-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mouse-pointer-ban",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "mouse-pointer-click",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "mouse-right",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "move",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-3d",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-diag-se",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-diag-ne",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-down-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-down-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-horizontal",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-up-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-up-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-vertical",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "music-note",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "music-note-flag",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "music-notes",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "music-notes-staff",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "navigation-diagonal",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "navigation-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "navigation-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "navigation-up-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "network",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "newspaper",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "nfc",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "non-binary",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "notebook",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "notebook-pen",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "notebook-tabs",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "notebook-text",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "notepad-text",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "notepad-text-dashed",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "nut",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "nut-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "octagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "octagon-alert",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "octagon-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "octagon-pause",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "octagon-x",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "omega",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "option",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "orbit",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "origami",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "package",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-check",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-minus",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-open",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-plus",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-sealed",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-search",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "package-x",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "paint-bucket",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paint-roller",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paintbrush",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paintbrush-vertical",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "palette",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "panda",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "panel-bottom",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-bottom-close",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-bottom-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-bottom-open",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-left",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-left-close",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-left-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-left-open",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-lr-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-right",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-right-close",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-right-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-right-open",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-top",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-tb-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-top-close",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-top-dashed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panel-top-open",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panels-left-bottom",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panels-left-right",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panels-right-bottom",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panels-top-bottom",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "panels-top-left",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "paper-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "paperclip",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "parasol",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "parentheses",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "parking-meter",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "party-popper",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pause",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "paw-print",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "pc-case",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "pen",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pen-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pen-off",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pen-tool",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pencil",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pencil-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pencil-off",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pencil-ruler",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pencil-sparkles",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pentagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "percent",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "person-standing",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "phi",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "philippine-peso",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "phone",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "phone-call",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "phone-forwarded",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "phone-incoming",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "phone-missed",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "phone-off",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "phone-outgoing",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "pi",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "piano",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pickaxe",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pip-enter",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pip-window",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "piggy-bank",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pilcrow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pilcrow-left",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pilcrow-right",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pill",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "pill-bottle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "pin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "pin-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "pipette",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "pizza",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "plane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "plane-landing",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "plane-takeoff",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "play",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "play-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "plug",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "plug-round",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "plug-zap",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "pocket-knife",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "podium",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "pointer",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "pointer-off",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "popcorn",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "popsicle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pound-sterling",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "power",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "power-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "presentation",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "printer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "printer-check",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "printer-x",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "projector",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "proportions",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "puzzle",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pyramid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "qr-code",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "quote",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "rabbit",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "radar",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "radiation",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "radical",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "radio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "radio-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "radio-receiver",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "radio-tower",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "radius",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "rainbow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rat",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ratio",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "receipt",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-cent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-euro",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-inr",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-jpy",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-gbp",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-rub",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-chf",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-text",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-try",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "rectangle-circle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "rectangle-ellipsis",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "rectangle-goggles",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "rectangle-horizontal",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "rectangle-vertical",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "recycle",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "redo-circular",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "redo-dot",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "redo-forward",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "refresh-ccw",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "refresh-ccw-dot",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "refresh-cw",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "refresh-cw-off",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "refrigerator",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "regex",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "remove",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "remove-formatting",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "repeat",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "repeat-off",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "repeat-once",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "repeat-vertical",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "replace",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "replace-all",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "reply",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "reply-all",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "rewind",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ribbon",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "road",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "robot-arm",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "rocket",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "rocking-chair",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "roller-coaster",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "rose",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rotate-3d",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-ccw",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-ccw-clock",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-ccw-key",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-ccw-square",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-cw",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-cw-fade-clock",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rotate-cw-square",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "route",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-off",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "router",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rows",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "rows-4",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "rss",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "ruler",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "ruler-dimension-line",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "russian-ruble",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "sailboat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "salad",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sandwich",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "satellite",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "satellite-dish",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "saudi-riyal",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "save",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "save-all",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "save-check",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "save-off",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "save-pen",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "save-plus",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "scale",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scale-3d",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scaling",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "scan",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-barcode",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-box",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-eye",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-face",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-heart",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-line",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-qr-code",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-search",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-square",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "scan-text",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "school",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "scissors",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scissors-line-dashed",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scooter",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "screen-share",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "screen-share-off",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "scroll",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "scroll-text",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "search",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-alert",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-check",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-code",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-slash",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-x",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "section",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "send",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "send-horizontal",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "send-to-back",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "separator-horizontal",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "separator-vertical",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "server",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "server-cog",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "server-crash",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "server-off",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "server-plus",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "settings",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "settings-controls",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "shapes",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "share-nodes",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "share-up",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "sheet",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "shell",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "shelving-unit",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "shield",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-alert",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-ban",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-check",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-cog",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-cog-corner",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-ellipsis",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-half",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-help",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-keyhole",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-lock",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-minus",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-off",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-plus",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-user",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shield-x",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "ship",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "ship-cargo",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "ship-wheel",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "shirt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shopping-bag",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "shopping-basket",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "shopping-cart",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "shovel",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "shower-head",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shredder",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "shrimp",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "shrink",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "shrub",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "shuffle",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "sigma",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "signal",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "signal-high",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "signal-low",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "signal-medium",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "signal-zero",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "signature",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "signpost",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "signpost-big",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "siren",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "skip-back",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "skip-forward",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "skull",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "slash",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "slice",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "sliders-horizontal",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "sliders-vertical",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "smartphone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smartphone-charging",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smartphone-nfc",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "snail",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "snowflake",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "soap-pump-drop",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sofa",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "solar-panel",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "sort-num-asc-down",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "sort-num-asc-up",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "sort-num-desc-down",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "sort-num-desc-up",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "soup",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "space",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "spade",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "sparkle",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sparkles",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "speaker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "speech",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "spell-check-confirm",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "spellcheck-underline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "spline",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "spline-pointer",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "split",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "spool",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sport-shoe",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "spotlight",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "spray-can",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sprout",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "square",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-activity",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "square-arrow-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-sw",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-se",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-out-sw",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-out-se",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-out-nw",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-out-ne",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-enter-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-exit-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-nw",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-arrow-ne",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-asterisk",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "square-cut-dash-base",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "square-mid-dash-h",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-mid-dash-v",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-chart-gantt",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "square-check",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "square-check-big",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "square-chevron-down",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-chevron-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-chevron-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-chevron-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "square-code",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "square-dashed",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-dash-bottom",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "square-dash-code-b",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "square-dash-kanban",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "square-dash-cursor",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-dash-text",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "square-dash-top-full",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-dimensions",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-divide",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "square-dot",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-equal",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "square-function",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "square-kanban",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "square-library",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "square-m",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "square-menu",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "square-mouse-pointer",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-off",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "square-parking",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "square-parking-off",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "square-pause",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "square-percent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "square-pi",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "square-pilcrow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "square-play",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "square-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "square-power",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "square-radical",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "square-round-corner",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-scissors",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "square-sigma",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "square-slash",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-split-h",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-split-v",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-square",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "square-stack",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "square-star",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "square-stop",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "square-terminal",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "square-text",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "square-user",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "square-user-round",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "square-x",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "squares-exclude",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "squares-intersect",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "squares-subtract",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "squares-unite",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "squircle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "squircle-dashed",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "squirrel",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "stamp",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "star",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "star-check",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "star-half",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "star-minus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "star-off",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "star-plus",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "star-x",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "step-back",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "step-forward",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "stethoscope",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "sticker",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-note",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-note-check",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-note-minus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-note-off",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-note-plus",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-note-x",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sticky-notes",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "stone",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "store",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "stretch-horizontal",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "stretch-vertical",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "strikethrough",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "subscript",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "summary",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "sun",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sun-dim",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sun-medium",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sun-moon",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sun-snow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sunrise",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sunset",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "superscript",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "swatch-book",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "swiss-franc",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "switch-camera",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "sword",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "swords",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "syringe",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "table",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-cells-merge",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-cells-split",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-columns-split",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-of-contents",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-properties",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-rows-split",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-split",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tablet",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tablet-smartphone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tablets",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tag",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tag-plus",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tag-x",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tags",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tally-1",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tally-2",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tally-3",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tally-4",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tally-5",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tangent",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "target",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "telescope",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "tent",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "tent-tree",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "terminal",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "test-tube",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "test-tube-diagonal",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "test-tubes",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "text-align-center",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-align-end",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-align-justify",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-align-start",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-cursor",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-cursor-input",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-initial",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-quote",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-search",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-wrap",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "theater",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "thermometer",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "thermometer-snow",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "thermometer-sun",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "thumbs-down",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "thumbs-up",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "ticket",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ticket-check",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ticket-minus",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ticket-percent",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ticket-plus",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ticket-slash",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ticket-x",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tickets",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tickets-plane",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "timeline",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timer",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timer-off",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timer-reset",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "toggle-left",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "toggle-right",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "toilet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tool-case",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "toolbox",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "tornado",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "torus",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "touchpad",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "touchpad-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "towel-rack",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tower-control",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "toy-brick",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tractor",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "traffic-cone",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "trailer",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "train-front",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "train-front-tunnel",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "train-track",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tram-front",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "transgender",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "trash-bin-empty",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "tree-deciduous",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tree-palm",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tree-pine",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "trees",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "trending-down",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "trending-up",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "trending-up-down",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "triangle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "triangle-dashed",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "triangle-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "trophy",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "truck-electric",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "turkish-lira",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "turntable",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "turtle",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "tv",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tv-minimal",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tv-minimal-play",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "type",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "type-outline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "umbrella",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "umbrella-off",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "underline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "undo-back",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "undo-circular",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "undo-dot",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unfold-horizontal",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unfold-vertical",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "ungroup",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "university",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "unlink-broken",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unlink-horizontal",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unplug",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "upload",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "usb",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "usb-c-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "user",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-check",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-cog",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-key",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-lock",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-minus",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-pen",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-plus",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-arr-left",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-check",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-cog",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-key",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-minus",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-pen",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-plus",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-search",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-round-x",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-search",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-shield",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-star",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-x",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "users",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "users-round",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "utensils",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "utensils-crossed",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "utility-pole",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "van",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "variable",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "vault",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "vector-square",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "vegan",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "venetian-mask",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "venus",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "venus-and-mars",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "vibrate",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "vibrate-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "video",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "video-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "videotape",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "voicemail",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "volleyball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "volume-high",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "volume-low",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "volume-off",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "volume-x",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "volume-zero",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "vote",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "wallet",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "wallet-cards",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "wallet-minimal",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "wallpaper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "wand",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wand-sparkles",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "warehouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "warning",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "washing-machine",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "watch",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "waves-arrow-down",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "waves-arrow-up",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "waves-horizontal",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "waves-ladder",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "waves-vertical",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "waypoints",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "webcam",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "webcam-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "webhook",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "webhook-off",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "weight",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "weight-tilde",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "wheat",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "wheat-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "whole-word",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "wifi",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-cog",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-high",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-low",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-pen",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-sync",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wifi-zero",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wind",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "wind-arrow-down",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "wine",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "wine-off",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "workflow",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "worm",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "wrench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wrench-off",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "x-line-top",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "zap",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "zap-off",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "zodiac-aquarius",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-aries",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-cancer",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-capricorn",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-gemini",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-leo",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-libra",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-ophiuchus",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-pisces",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-sagittarius",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-scorpio",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-taurus",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zodiac-virgo",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "zoom-in",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "zoom-out",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "openid",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "saml",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "ldap",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "microsoft-entra",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "google-workspace",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "ab-wheel",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "abacus",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "abseiling",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "absence",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "absolute-ref",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "absolute-value",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "abstraction",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "accelerator",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "accelerometer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "accept-change",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "access-denied",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "access-log",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "access-point",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "access-policy",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "access-reader",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "access-request",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "accessible-parking",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "accessible-restroom",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "accordion",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "accordion-instrument",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "accountant",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "accrual",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "achievement",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "acorn",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "acrobat",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "action-camera",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "action-required",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "active-sessions",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "actor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "actual-size",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "actuator",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "acupuncture",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "adapter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "adjacency",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "adjustable-spanner",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "admin-console",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "admission-ticket",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "advance-width",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "advanced-search",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "aeration",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "affiliate",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "after-sales",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "afternoon",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "agent-loop",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "aggregate",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "agility-ladder",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "air-chuck",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "air-conditioner",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "air-fryer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "air-purifier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "air-quality",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "air-stairs",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "airbag",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "airport",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "airship",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "aisle-seat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "aleph",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "alert-group",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "alert-route",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "alert-rule",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "alien",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "align-view",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "all-day",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "all-in-one",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "allergy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "allergy-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "alluvial",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "almond",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "aloe",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "alpaca",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "alpha-mask",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "alphabet",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "alternator",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "altitude",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "alumni",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "amphitheater",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "amplifier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "amplitude",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ampoule",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "anatomy-model",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "anemone",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "anesthesia",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "angle-finder",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "angle-grinder",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "anglerfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "angstrom",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "angular-gradient",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "ankh",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "ankle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ankle-weight",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "anneal",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "annotation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "announcement",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "announcement-pin",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "anodizing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "anomaly",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "anonymize",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "answer-key",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "ant",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "anteater",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "antelope",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "anti-join",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "antibody",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "antipodes",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "antler",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "anxiety",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "aperture-blades",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "aperture-type",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "api-endpoint",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "apiary",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "apostrophe",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "app-switcher",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "appendix",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "appointment",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "apprentice",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "approve",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "apricot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "apron",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "aquarium",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "aquarium-hall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "aqueduct",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "aquifer",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "arc",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "arc-diagram",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "arc-length",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "arcade-cabinet",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "arch-rock",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "arch-truss",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "archaeological-site",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "archipelago",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "architect",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "architectural-column",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "archive-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "armadillo",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "armor",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "armored-car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "arpeggio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "array",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "arrival-hall",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "artboard",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "artery",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "artichoke",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "articulated-bus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "artifact",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "artist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "ascender",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "ashtray",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "asparagus",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "aspect-ratio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "aspect-slope",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "asphalt-paver",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "assembly",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "assembly-line",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "asset-allocation",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "assign",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "asteroid",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "asteroid-belt",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "asthma",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "astronaut",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "asymptote",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "async-await",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "athlete",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "atlas",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "atm",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "atoll",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "atomic-nucleus",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "attendance",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "attendance-history",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "attendance-reader",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "attendance-roll",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "attention",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "attic",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "auction",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "audio-duck",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-interface",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "audio-limit",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-mixer",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-track",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audio-trim",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "audit-report",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "audit-trail",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "auditorium",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "aurora",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "authenticator",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "auto-focus",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "auto-layout",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "auto-reply",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "autoclave",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "autocomplete",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "autograph",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "autopay",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "autoplay",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "autoscale",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "auxiliary-view",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "availability",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "availability-zone",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "avalanche",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "avocado",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "avoid-ferry",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "avoid-highway",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "avoid-toll",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "awl",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "awning",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "axe-throw",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "axial-tilt",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "axolotl",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "azimuth-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "baby-carrier",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "baby-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "babysitter",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "back-pain",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "back-to-top",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "backgammon",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "background",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "background-blur",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "backhoe-loader",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "backlog",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "backorder",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "backstage",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "backtrack",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "bacon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bacteria",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "badger",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "badlands",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "badminton-racket",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bagel",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "baggage-cart",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "baggage-drop",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "baggage-scan",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "baggage-wrapping",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bagpipe",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "baguette",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "baker",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "bakery",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "baklava",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "balance",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "balance-audio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "balance-available",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "balance-beam",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "balance-blocks",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "balance-board",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "balance-sheet",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "balance-training",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "balcony",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "baler",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ballet",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "ballpoint",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bamboo",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bamboo-grove",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bamboo-shoot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "band-pass",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bandsaw",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "bandstand",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bandwidth",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "banjo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bank",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bank-transfer",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bankbook",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "banner-ad",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "banner-notice",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "banyan",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bao",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "baobab",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "barbell",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "barber",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "barbershop",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "barcode-reader",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "barge",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "barista",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "bark",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "barley",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "barline",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "barn",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "barometer",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "barracks",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "basalt",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "base-station",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "baseball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "baseball-bat",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "baseball-field",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "baseball-glove",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "baseline-map",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "basement",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "basil",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "basin",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "basin-wrench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "basketball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bass-clef",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bass-guitar",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bassoon",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bat",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "batch-action",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "batch-extract",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "batch-number",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "batch-processing",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "batch-rename",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "bath-scrub",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bathrobe",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bathroom",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "battery-bank",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "battery-holder",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "battle-ropes",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bay",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bay-window",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "beach",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "beacon",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bead-board",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "beam",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "beam-splitter",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "bean-sprouts",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "beanbag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "beanie",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bear",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "bear-market",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bearing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "bearing-puller",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "beaver",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "because",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "bedpan",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bedroom",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bedside-table",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bee",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "beehive",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "beekeeper",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "beer-keg",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "beet",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "beetle",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "bell-curve",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "bell-muted-period",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bell-pepper",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bell-schedule",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "bellflower",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "belt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "belt-drive",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "belt-rank",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bench",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bench-dog",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "bench-press",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bench-sport",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "benchmark",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "benchmark-height",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "benchmark-run",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bending-pliers",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "bento",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "benzene",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "beret",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bevel-edge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bevel-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "bevel-mesh",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bezier",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "biathlon",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bib",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bibimbap",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bibliography",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bid",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bidet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "big-dipper",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bike-helmet",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bike-lane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bike-pump",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bike-rack",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bikini",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bill-material",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "billable-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "billboard",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "billet",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "billiards",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "binary-star",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "binary-tree",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "binder",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "binding-machine",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "binding-margin",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bingo",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "binning",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "biodiversity",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "biomass",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "biometric",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "biopsy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bipartite",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "biplane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "birch",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bird-eye",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "bird-track",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "birdcage",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "birthday-candle",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "bisector",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "bison",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "bit-depth",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bitmap-index",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "bitter-melon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "black-hole",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "blackberry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "blackboard-eraser",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "blackjack",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "bladder",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blade-server",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "blank-page",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "blanket",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "blend-mode",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "blind-box",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "blister-pack",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blizzard",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "block-comment",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "block-insert",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "block-shot",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "block-storage",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "blocked",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "blocklist",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "blood-bag",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blood-donation",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blood-glucose",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blood-pressure",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blood-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blood-type",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "blouse",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "blow-mold",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "blowtorch",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "blue-green",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "blueberry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bmi",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "boar",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "boarding-pass",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "boardwalk",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "boathouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bobbin",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bobsleigh",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bodycam",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bog",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "boiler",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "bok-choy",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bond",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bonded",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bone-conduction",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bongo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bonsai",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "book-cart",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-jacket",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-loan",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-return",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "book-scanner",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookcase",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bookend",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "booking-slot",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "booklet",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bookstore",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "boom-mic",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "boomerang",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "border-control",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "botanical-garden",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bottle-opener",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bottleneck",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "bottling",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "bottom-nav",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "bouldering",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bounds",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bouquet",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bow-tie",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bowling",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bowling-alley",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bowling-pin",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "boxing-glove",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "boxing-ring",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bra",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bracelet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "braces-teeth",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bracketing",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "braille",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "braille-book",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "braille-display",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "brainstorm",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "brake-disc",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bread-loaf",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bread-maker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "breadboard",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "breadcrumb",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "break-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "break-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "breaking-change",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "breakout",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "breakpoint",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "breakwater",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "breastfeeding",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "bridge",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bridge-edges",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "brisket",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "broadcast-list",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "broadcast-network",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "broken-image",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "brooch",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "brownie",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "browser-cache",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bruise",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "brush-holder",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "bubble-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "bubble-tea",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "bubble-wand",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "bucket",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "buckle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "budget",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "buffalo",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "buffer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "buffer-zone",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "buffering",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "buggy",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "build-pipeline",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "builder",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "building-blocks",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "bulb",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "bulk-bag",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "bulk-buy",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bull-market",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bulldozer",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bullet-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "bullet-train",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bulletin",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "bump-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "bump-map",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "bumper-car",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "bundle",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "bundle-sale",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "bungalow",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "bungee",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "bunk-bed",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "bunsen",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "bunting",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "buoy",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "buoy-lamp",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "buoyancy",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "burette",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "burin",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "burn",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "burner",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "burnisher",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "burrito",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "burrow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "burst",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "bus-lane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "bus-stop",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "business-hours",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "busy",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "butter",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "butterfly",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "button",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "button-cell",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "button-group",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "buy-now",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "buy-one-get-one",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "buy-order",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "buzzer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "bypass",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "bytecode",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "c-clamp",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "cabbage",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cabin-bag",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "cabinet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cable-stay",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cache",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cache-evict",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cache-hit",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cactus",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cadastral",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "cafe",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "calendar-agenda",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-business",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-end",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-exception",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-heatmap",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "calendar-holiday",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-leap",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-lunar",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-month",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-overlay",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-print",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-quarter",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-season",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-shared",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-start",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-subscribe",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-tomorrow",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-week",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-weekend",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-workweek",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "calendar-yesterday",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "caliper",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "call-center",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-decline",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-end",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-hold",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-log",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-park",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-pickup",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-record",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-screen",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-stack",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "call-swap",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "call-waiting",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "caller-id",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "calligraphic-pen",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "calligraphy",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "cam",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "camcorder",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "camel",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "camp-chair",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "camp-lantern",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "campaign",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "campfire",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "camping-stove",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "campsite",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "campus-map",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "can-opener",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "canal-lock",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "canary",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cancel-task",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "cancel-transfer",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "candidate",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "candle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cane",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "canned-response",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "cannula",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "canoe",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "canopy",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "canteen",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "canyon",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cap",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cap-butt",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cap-height",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cap-round",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cap-square",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "capacitor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "capillary",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "captain",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "captcha",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "captioning",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "captions-live",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "capture-frame",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "car-carrier",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "car-door",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "car-loan",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "car-seat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "car-wash",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "carabiner",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "carbon-cycle",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "card-deal",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "card-expiry",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "card-fan",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "card-freeze",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "card-insert",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "card-reader",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "card-shuffle",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "card-view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "cardioid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "cards-match",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "caregiver",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "caret",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "cargo-bike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "cargo-plane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "carousel",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "carpenter",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "carpet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cart-empty",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cartogram",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cartwheel",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "cascader",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "cash-delivery",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cash-flow",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cash-register",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cashback",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cashew",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cashier",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "casserole",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cast-arm",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "casting",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "catamaran",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "catchment",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "caterpillar",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "catfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cathedral",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "catheter",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "catkin",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cattail",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cauliflower",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "caulk-gun",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "caution-tape",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "cave",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "caviar",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "caving",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "cdn",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "ceiling-fan",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "celery",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "celestial-pole",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "celestial-sphere",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "cell",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "cell-comment",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cell-link",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cell-overflow",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cell-wall",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "cello",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "celsius",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "cement",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cement-mixer",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "center-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "center-mark",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "centipede",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "centrifuge",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "cert-authority",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "certificate",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "certificate-chain",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "certificate-expiry",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "certificate-revoke",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "chain-custody",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "chain-drive",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "chain-hoist",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "chain-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "chainsaw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "chairlift",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "chalet",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "chalk",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "chalk-box",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "chalk-line",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "chalkboard",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "challenge",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "chameleon",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "champagne",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "change",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "change-capture",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "channel-list",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "chapter-marker",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "charcoal",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "chargeback",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "chart-box-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-donut",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-funnel",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-heatmap",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-radar",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-sankey",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-sparkline",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-treemap",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chart-waterfall",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chat-export",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "chat-file",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "chat-history",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "chat-mute",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "chat-search",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "chat-translate",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "check-in",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "checkbook",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "checkbox-group",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "checkerboard",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "checkers",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "checkin-counter",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "checkout",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "checkpoint",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "checkpoint-flag",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "checkpoint-resume",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "checksum",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "cheese",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cheesecake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chef",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "chemistry-kit",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "chemotherapy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "cheque",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cherry-blossom",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "chess-clock",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "chessboard",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chestnut",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chick",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "child-seat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "chili",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chimes",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "chimney",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "chinese-knot",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chips",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chisel",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "chloroplast",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "chocolate",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chopsticks",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chord-diagram",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "chord-music",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "choropleth",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "christmas-tree",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "chroma-key",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "chromatogram",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "chromosome",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "chrysanthemum",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "chunking",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "churros",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "chute",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ci",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cicada",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cinema",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "cinnamon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "circle-packing",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "circuit-breaker",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "circular-ref",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "circular-saw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "circumcircle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "circus-tent",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "citation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "city-gate",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "claim",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "clamp-corner",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "clamp-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "clamp-spring",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "clamp-tweezer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "clarinet",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "class",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "classifier",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "classroom",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "claw-hammer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "claw-machine",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "clay",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "clay-wire",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "cleaner",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "cleanroom",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "clear-cache",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "clear-history",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "clear-selection",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "clearance",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cleaver",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cliff",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "climbing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "climbing-frame",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "climbing-rope",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "clip-link",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "clip-unlink",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "clip-warning",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "clipboard-history",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "clipping-region",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cloak",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "clock-out",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-pulse",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "clock-sync",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "clock-tower",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "clog",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "clone-stamp",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "closed-curve",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "closure",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "clothes-hanger",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "clothesline",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "clothespin",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cloud-region",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "clown",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "clownfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cloze",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "cluster-node",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cluster-pin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "cluster-quorum",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "clustering",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "clutch",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "clutch-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "coach",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "coal",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "coat",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "coat-rack",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "coaxial",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "cobra",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cochlear-implant",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "cocktail-shaker",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cocoa",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "coconut",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "coconut-drink",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cocoon",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "coda",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "code-comment",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "code-coverage",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "code-fold",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "code-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "code-lens",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "code-review",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "coediting",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "coffee-bean",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "coffee-grinder",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "coffee-machine",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "coffee-table",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cohort",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "coil",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "coin-roll",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "colander",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cold-start",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "cold-storage",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "collar",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "collate",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "collateral",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "collect-stand",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "collectible",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "collections",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "colon",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "colon-mark",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "color-balance",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "color-blind",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "color-grade",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "color-options",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "color-picker",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "color-sample",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "color-scheme",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "color-separation",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "color-swap",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "color-temperature",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "color-vision",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "color-wheel",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "column-break",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "column-compare",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "column-visibility",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "comb",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "combining-mark",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "combo-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "combobox",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "comedy",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "comet",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "comic",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "comma",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "command-palette",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "comment",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "comment-pin",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "comment-resolve",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "comment-sort",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "community",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "community-center",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "commute-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "compact-powder",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "compact-view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "comparator",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "compare-document",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "compare-products",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "compare-split",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "compare-view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "compass-calibrate",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "compiler",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "complement",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "compliance",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "component-set",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "composite-key",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "compost-bin",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "compound-interest",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "comprehension",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "compress-archive",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "compressor",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "concat-field",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "concave-mirror",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "concave-polygon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "concrete-block",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "concrete-mix",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "concurrent-session",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "condensation",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "condenser",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "conditional",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "conditional-break",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "conditional-format",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "conductor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "conference-call",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "conference-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "confetti",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "confidence-band",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "confidence-interval",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "confidential",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "conflict-resolve",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "confusion-matrix",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "congee",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "congruent",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "conifer-forest",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "conjunction",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "connect-four",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "connection-lost",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "connection-pool",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "connector",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "consent",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "consent-revoke",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "conservatory",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "console",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "constant",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "constellation",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "constrain-ratio",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "constraint-pin",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "construction-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "consultant",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "contact-lens",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "contact-sensor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "contact-share",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "contact-sheet",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "contactless-delivery",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "contactless-pay",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "contacts-sync",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "contained",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "container-image",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "content-block",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "context-menu",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "context-retrieval",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "context-switch",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "context-window",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "continue-watching",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "continuity-tester",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "contour",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "contour-label",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "contract",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "control-cabinet",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "control-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "convenience-store",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "convention-center",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "conversation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "conversion",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "convertible",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "convex-mirror",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "conveyor",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cookie-consent",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "coolant",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "cooldown",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "cooler",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cooling-fan",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "cooling-tower",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "coop",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "coordinate-origin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "coordinates",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "copier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "copy-link",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copy-path",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "copying-practice",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "coral",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "coral-reef",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "core-sample",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "corkscrew",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "corn",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "corner-block",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "corner-cut",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "corner-kick",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "corner-quotes",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "coroutine",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "correction-tape",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "correlation",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "corridor",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "corrosion",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cosine",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "cost-center",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cot",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cottage",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "cotter-pin",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "cotton",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cotton-swab",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "cotyledon",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cough",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "counseling",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "count-up",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "countdown",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "countdown-days",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "counter",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "counterform",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "countersign",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "countersink",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "counting-beads",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "counting-rods",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "couple",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "couplet",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "coupling",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "coupon",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "courier",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "courseware",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "courthouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "courthouse-hall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "courtyard",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "covariance",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cow",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cpr",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "crab",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "crampons",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "crank",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "crash-report",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "crate",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "crater",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "crawler",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "crayon",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "cream",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "credit-limit",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "credit-score",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "credits",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "crepe",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "crescendo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "crescent",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "crevasse",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "crib",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cricket",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "crimper",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "critical-path",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "crochet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "crocodile",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "cron",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "crop-marks",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "cross-border",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "cross-join",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cross-product",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "cross-reference",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "crossbow",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "crossfade",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "crossroads",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "crossword",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "crow",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "crowbar",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "crowd",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "crowd-density",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "crucible",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "crucible-pour",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cruise-control",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "cruise-ship",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "crutches",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "crystal",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "crystal-ball",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "crystal-growth",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ct-scanner",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "cubby",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "cube-puzzle",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "cubicle",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "cucumber",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cue",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "cufflink",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "cultural-center",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "culture",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "culvert",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cumulative",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cupcake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cupping",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "curbside",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "curing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "curler",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "curling",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "currency-exchange",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "currency-sign",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "curriculum",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "curry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cursor-size",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "curve-road",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "cushion",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "custom-repeat",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "customs",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "customs-declaration",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "customs-house",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "cutting",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cutting-board",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "cutting-mat",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "cycle-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "cycle-selection",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "cycling",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "cycloid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "cycloid-drive",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "cyclone",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "cymbals",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "cypress",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "dagger",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "daily",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "daisy",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "dance-pad",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dandelion",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "dark-mode",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "dart",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "dartboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "dash-dot",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "dash-pattern",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dashcam",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "data-accuracy",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-bar",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-catalog",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-cleaning",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-completeness",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-consistency",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-contract",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-cube",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-dictionary",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-domain",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-erasure",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "data-exchange",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-export-request",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "data-freshness",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-island",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-label",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-lake",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-license",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-lineage",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-mapping",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-market",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-mart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-mask",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-owner",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-pipeline",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-profile",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-quality",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-quarantine",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-sandbox",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-sharing",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-sink",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-source",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-standard",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-subscription",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-version",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "data-warehouse",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-replica",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-shard",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "database-view",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "dataset",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "date-fruit",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "date-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "datetime-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "datum",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "daylight",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "daylight-saving",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "db-cluster",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-compaction",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-failover",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-migration",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-partition",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-snapshot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-transaction",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "db-trigger",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "dead-end",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "dead-letter",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "deadbolt",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "deadlift",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "deadlock",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "debit-card",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "debt",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "debug-step-into",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "debug-step-out",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "debug-step-over",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "deburr",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "decagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "decibel",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "decimate",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "decision-boundary",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "decision-tree",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "decode",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "decoder",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "decomposition",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "decorator",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "deep-draw",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "deep-link",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "deer",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "defibrillator",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "defrost",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "degraded",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "degrees",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "dehumidifier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dehydration",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "delay-audio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "delegation",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "delivery",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "delivery-window",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "delta",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "demultiplexer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "dendrogram",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "density-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "dental-chair",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dental-floss",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dental-implant",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dental-mirror",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dental-tooth",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dentist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "denture",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dep-downstream",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "department",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "departure-board",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "departure-hall",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "dependency",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "dependency-failed",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "dependency-graph",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "dependency-upstream",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "deployment",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "deposition",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "depreciation",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "depression",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "depth",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "depth-field",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "dequeue",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "derivative",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "desalination",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "descender",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "desert",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "desiccator",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "design-spec",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "designer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "desk",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "desk-organizer",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "desolder-pump",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "destination",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "detach-window",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "detail-view",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "detective",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "detergent",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "determinant",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "detour-sign",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "developer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "device-approval",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "device-challenge",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "device-posture",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "dew",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "dewatering",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "diacritic",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "diagram-label",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "dial-indicator",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "dial-tone",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "dialog",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "dialpad",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "dialysis",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "diaper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dibber",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "dice-cup",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dictation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "dictionary",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "die-casting",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "die-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "diffraction",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "diffusion",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "digital-seal",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "digital-signage",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dim-sum",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "dimension-angle",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dimension-chain",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dimension-check",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "dimension-diameter",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dimension-ordinate",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dimension-radius",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "diminuendo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "diner",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "dining-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "dining-table",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "diode",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dip-switch",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "diploma",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "diplomat",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "director",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "disclosure",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "disco-ball",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "discount-stack",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "discus",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "dishwasher",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "disinfect",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "disjoint",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "disk-array",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dispatch",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "display-segment",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "displayport",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dispute",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "dissolve",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "distance",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "distillation",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "distort",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "distortion",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "distributed-lock",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "distribution-box",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "distribution-tail",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "ditto",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "diverging-bars",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "dividend",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "divider-compass",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "diving",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "dizzy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dns",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "docking-station",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "doctor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "document-store",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "document-wallet",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "dodecagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "dodecahedron",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "dog-whistle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "doll",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dollhouse",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dolly",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "dolly-track",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dolphin",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "domain",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "dome",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "domino",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "donkey",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "door-chain",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "doormat",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "doorstep",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "doorstop",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "doppler",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "dormitory",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "dot-grid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "dot-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "dot-printer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dot-product",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "dotted-note",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "double-bond",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "double-dagger",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "double-decker-bus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "double-integral",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "double-spiral",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "double-tap",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "double-underline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "down-jacket",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "downhill",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "download-all",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "download-failed",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "downtime",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "drag",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "dragon",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dragon-boat",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "dragon-dance",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "dragonfly",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "dragonfruit",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "drain-snake",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "drainage",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "drawbar-gate",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "drawbridge",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "drawdown",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "drawer",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "drawers",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "drawing-border",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "drawing-scale",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dress",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dress-form",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dresser",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dressing-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "driftwood",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "drill-bit",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "drill-press",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "drill-rig",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "drill-through",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "drill-up",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "drip-coffee",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "driver",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "drop-shadow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "dropdown",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "dropdown-split",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "dropper-bottle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "dropzone",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "drought",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "drum-set",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "dry-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dry-cell",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dry-clean",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dryer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "drying-rack",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dual-monitor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "duck",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "duct-tape",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "duffel",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dumbbell-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "dump-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "dumpling",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "dune",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "duotone",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "duplex",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "duplex-print",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "duplicate-entry",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "duration",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "durian",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "duster",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dustpan",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "dvi",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "dwarf-planet",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "dye-vat",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "e-reader",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "eagle",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ear-defenders",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "earbud-case",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "earbuds",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "early",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "early-leave",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "earplug",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "earring",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "earthquake",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "ease-in",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ease-out",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "easel",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "easing",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "easter-egg",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "ecdf",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "ecg-monitor",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "echo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "eclair",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "ecosystem",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "edge-bundle",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "edge-compute",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "edge-loop",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "edge-select",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "edge-swipe",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "eel",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "egg-shape",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "eggplant",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "elapsed",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "elbow",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "elbow-line",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "elbow-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "elder",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "elective",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "electric-bike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "electric-field",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "electric-guitar",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "electric-meter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "electric-shaver",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "electric-toothbrush",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "electrician",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "electroencephalogram",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "electrolysis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "electron",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "element-of",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "elephant",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "elevated",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "elevation-grid",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "elevation-profile",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "elevator",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "elixir",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "ellipsis-diagonal",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "ellipsoid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "elliptical",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "em-dash",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "em-square",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "email-code",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "embassy",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "embassy-hall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "emboss",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "embossing-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "embroidery",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "embryo",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "emergency-call",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "emergency-exit",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "emergency-kit",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "emergency-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "emergency-slide",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "emergency-stop",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "emoji-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "emphasis-dot",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "empty-set",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "empty-state",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "encapsulation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "encode",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "encoder",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "encrypted-drive",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "encyclopedia",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "end-to-end",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "endnote",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "endoscope",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "endpoint-protection",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "engagement",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "engine",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "engineer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "enoki",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "enqueue",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "enrollment",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "entity-relation",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "entrance-ramp",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "enum",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "envelope",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "envelope-air",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "environment",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "enzyme",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "epicenter",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "equalizer",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "equator",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "equestrian",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "equinox",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "equity",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "equivalent",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "erhu",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "erosion",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "error-bars",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "error-budget",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "error-rate",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "escalate",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "escalation-policy",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "escalator",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "escrow",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "esim",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "esports",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "espresso",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "essay",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "estimated",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "estuary",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "eta",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "eucalyptus",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "evacuation",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "evaluation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "evaporating-dish",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "evaporation",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "event-bus",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "event-correlation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "event-reminder",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "event-window",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "evidence",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "evolution",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "exam-hall",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "exam-sheet",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "excavator",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "exception",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "exchange",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "exchange-floor",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "executive",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "exercise-bike",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "exhaust",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "exhibition-hall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "exists",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "exit-ramp",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "exoplanet",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "exoskeleton",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "expand-audio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "expansion-joint",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "expansion-seam",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "expense",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "experience",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "expiration",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "explode-block",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "exploded-view",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "exponential",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "export-density",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "export-slice",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "exposure",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "exposure-comp",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "express",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "extend-edge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "extension",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "external-drive",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "extra-time",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "extract-archive",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "extract-method",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "extract-page",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "extrusion",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "eye-anatomy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "eye-chart",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "eye-drops",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "eye-mask",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "eyedropper",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "fabric",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "face-bandage",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-blush",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-confused",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-cool",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-cry",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-devil",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-dizzy",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-drool",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-explode",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-eyeroll",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-fear",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-frustrated",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-halo",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-hot",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-hush",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-kiss",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-liveness",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "face-mask",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-melt",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-monocle",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-nerd",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-party",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-peek",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-plead",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-rage",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-relieved",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-salute",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-scream",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-select",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "face-shock",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-sick",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-silly",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-skeptical",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-sleepy",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-sob",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-star",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-steam",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-surprise",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-tears",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-think",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-tongue",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-upside",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-visor",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "face-worry",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "face-yawn",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "facets",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "factorial",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "fade-in",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fade-out",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fahrenheit",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "failed-delivery",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "fairy",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "falling-edge",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "falling-leaf",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "family",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "fan-fold",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "farm",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "farmer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "fatigue-test",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "faucet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "fault",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "favorite-place",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "fax",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "feather-edge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "feature-flag",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "feature-request",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "federated-login",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "feed",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "feedback-box",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "feeding-bottle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "feeding-tube",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "feeler-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "fencing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "fermata",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fern",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "ferry",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "fertility",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "fever",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "fiber",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "fiber-box",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "field-prefix",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "field-suffix",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "field-trip",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "field-type",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "fieldset",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "fig",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "figure-caption",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "figure-skating",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "file-corrupt",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "file-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "file-rasp",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "fill-blank",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "fill-container",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "fill-flash",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fillet",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "film-camera",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "film-roll",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "filter-chip",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "filter-preset",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "filter-press",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "filter-range",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "filter-tree",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "find-next",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "find-previous",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "find-references",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "fine-tune",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "finish-line",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "finish-tape",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "finish-task",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "fins",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "fire-alarm",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "fire-blanket",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "fire-engine",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "fire-hose",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "fire-station",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "fireball",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "firecracker",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "firefighter",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "firefly",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "firepit",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "fireplace",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "firewall",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "firework-rocket",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "fireworks",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "first-aid-kit",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "first-indent",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "first-person",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "fiscal-year",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "fish-chips",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "fish-fillet",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "fisher",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "fisheye",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fishing-boat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "fission",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "fit-height",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "fit-page",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "fit-selection",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "fit-width",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "fitness-ball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "fitness-band",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "fixed-deposit",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "fjord",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "flail",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "flamegraph",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "flamingo",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "flange",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "flaring-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "flash-auto",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "flash-drive",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "flash-sale",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "flash-unit",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "flashcards",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "flat",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "flat-dry",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "flat-shade",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "flat-tire",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "flatbed",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "flatbed-scanner",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "fleur-de-lis",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "flight-attendant",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "flight-cancel",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "flight-delay",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "flight-path",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "flight-recorder",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "flip-flop",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "flip-flop-latch",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "flip-normals",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "flip-phone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "floating-button",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "flood",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "floor-drain",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "floor-level",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "floor-plan",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "floor-slab",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "floppy",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "florist",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "flour",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "flour-mill",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "flow-boundary",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-condition",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-decision",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-delay",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-document",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-end",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-event",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-exclusive",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-fork",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-gateway",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-inclusive",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-input",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-join",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-loop",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-manual",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-map",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-message",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-offpage",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-rollback",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-start",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-subprocess",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flow-swimlane",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "flower-bud",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "flower-petal",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "flowerpot",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "flowmeter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "flute",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "fly",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "flying-fish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "flywheel",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "foam-finger",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "foam-roller",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "focal-point",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "focus-mode",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "focus-ring",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "focus-stack",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "focus-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "fog-light",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "fold",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "foldable-phone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "folding-door",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "folding-table",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "follow",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "follow-heading",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "followers",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "fondue",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "font-axis",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-fallback",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-family",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-grid",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-master",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "font-preview",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-subset",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-weight",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "font-width",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "food-chain",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "food-court",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "food-web",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "foot",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "foot-pedal",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "football",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "football-field",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "footing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "footnote",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "forall",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "force-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "force-layout",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "forceps",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "foreground",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "foreign-key",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "forging",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "forging-die",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fork",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "fork-road",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "form-hint",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "form-label",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "form-wizard",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "format-code",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "format-painter",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "formula-audit",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "formula-car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "formula-error",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "formwork",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fort",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "fortune-cookie",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "forum",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "fossil",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "foundation",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "foundry",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fountain",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "fountain-pen",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "fox",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "foyer",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "fractal",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "fraction-bars",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "fraction-wheel",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "fragile",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "frame-blend",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "frame-rate",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "free-fall",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "free-gift",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "free-kick",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "free-look",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "free-shipping",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "freehand",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "freeze-frame",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "freezer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "freezing",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "freezing-rain",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "freight",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "freight-container",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "freight-train",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "french-horn",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "french-press",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "frequency",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "friction",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "fried-rice",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "fried-shrimp",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "friend-request",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "friends",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "fries",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "frisbee",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "frog",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "front-view",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "frost",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "frustum",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "frying-pan",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "fuel-cell",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "full-adder",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "full-duplex",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "full-inspection",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fullwidth",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "fume-hood",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "function-call",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "fund",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "funhouse",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "funicular",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "funnel-lab",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "funnel-stage",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "furnace",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "furrow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "fuse",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "fusion",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "fx-symbol",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "gain",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gallbladder",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "game-cartridge",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "game-disc",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "game-over",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gantry-crane",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "garage",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "garbage-collection",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "garbage-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "gardener",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "garland",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "garlic",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "garment-steamer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "gas",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "gas-canister",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "gas-meter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "gas-sensor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "gas-tank",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "gasket",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "gate-number",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "gatehouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "gateway",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "gauntlet",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gauze",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "gecko",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "generator-function",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "generic",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "genie",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "geoboard",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "geocode",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "geofence",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "geometric-solids",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "geometry-set",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "geotag",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "geothermal",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "germination",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "geyser",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "gift-card",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "gift-wrap",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "gimbal",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "ginger",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "ginger-house",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "gingerbread",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "ginkgo",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "giraffe",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "git-bisect",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-blame",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-checkout",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-cherry-pick",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-clone",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-detached",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-fetch",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-history",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-hooks",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-ignore",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-init",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-mirror",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-patch",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-pop",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-push",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-rebase",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-remote",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-reset",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-revert",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-sign",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-sparse",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-squash",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-stage",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-stash",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-submodule",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-tag",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-unstage",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "git-worktree",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "glacier",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "glider",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "global-shipping",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "globe-grid",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "globe-stand",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "glossary",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "glove",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "glow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "glucometer",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "glue",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "glue-clamp",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "glue-gun",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "glue-stick",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "glyph",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "glyph-alternate",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "glyph-panel",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "go-board",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "go-definition",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "goal-kick",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "goal-seek",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "goat",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "goblin",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "goggles",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "goldfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "golf-ball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "golf-club",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "golf-course",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "gondola",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "gong",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "goose",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "gorge-river",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "gorilla",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "gps-receiver",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "gps-signal",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "grab-bar",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "grace-period",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "grader",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "gradient",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "gradient-midpoint",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "gradient-stop",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "graduated-cylinder",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "graduation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "graft",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "grain",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "grand-piano",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "grandparents",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "graph-cycle",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "grasshopper",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "grater",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "gratin",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "grave",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "graveyard",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "gravity",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "grayscale",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "grease-gun",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "greater-equal",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "green-screen",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "greenhouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "greenhouse-effect",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "grill",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "grinder",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "grip-trainer",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "gripper",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ground",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "ground-control",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "groundsheet",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "groundwater",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "group-buy",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "group-discussion",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "group-policy",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "group-study",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "grouped-bars",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "grow-selection",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "guardrail",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "guest-access",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "guest-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "guide-dog",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "guide-lock",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "guillemets",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "gutter",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "guyline",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "guzheng",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "gym",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "gymnastics",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "gyroscope",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "hacksaw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hair-dryer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "hair-follicle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "hair-tie",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hairpin",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hairpin-bend",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "halberd",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "half-adder",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "half-duplex",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "half-note",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "halftone",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "halfwidth",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hammer-throw",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "hammerhead",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "hammock",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hammock-net",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hamster-wheel",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hand-call",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-clap",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-count",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-crossed",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-cup",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-finger-heart",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-give",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-high-five",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-ok",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-peace",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-pinch",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-point-down",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-point-left",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-promise",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-receive",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-salute",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-saw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hand-shade",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-snap",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-stop",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hand-warmer",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hand-write",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "handball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "handbrake",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "handheld-console",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "handle-break",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "handpan",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "handshake-protocol",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "handstand",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "handwash",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "handwriting",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "handwriting-grid",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "hanfu",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hang-dry",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hang-glider",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "hangar",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "hanging-indent",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hardness-tester",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hardware-token",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "harmonica",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "harness",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "harp",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "harrow",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "harvester",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "hatch",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "hatchback",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "haunted-house",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "hdr",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "headache",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "headers",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "heading-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "headlight",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "headphone-plug",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "heal",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "health-check",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "health-probe",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "heap",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "hearing-aid",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "hearing-loop",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "hearing-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "hearse",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "heart-anatomy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "heartbeat",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "heat-exchanger",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "heat-gun",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "heat-sink",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "heat-treatment",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "heath",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "heatwave",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hedge-trimmer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hedgehog",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "hedging",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "heel",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "heel-bone",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "helipad",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "helix",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "helmet",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "helpful",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "hemisphere",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "hen",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "heptagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "heron",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "hex-grid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "hex-key",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hex-nut",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hexagram",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "hexbin",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "hibiscus",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hidden-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hide-others",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "hierarchy",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "high-beam",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "high-chair",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "high-jump",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "high-pass",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "high-score",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "high-tide",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hiking",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "hiking-pack",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hills",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hillshade",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "hinge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hinting",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hippo",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "histogram",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "history-compare",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "hockey-puck",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "hockey-stick",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "hoe",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hold-funds",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "holding-hands",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hole-punch",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "hole-saw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hollow-cube",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "homework",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "honey",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "honeycomb",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hood",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "hoodie",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hoofprint",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "hoop",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "hopper",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "horizon-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "horizontal-bar",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "horizontal-scroll",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "horse",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "horse-carriage",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "horse-racing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "horseshoe",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hose",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "hose-reel",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "hospital-bed",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "host",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hot-air-balloon",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "hot-dog",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "hot-spring",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hot-storage",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "hot-water-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hotkeys",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "hotpot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "hotspot",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "hotspot-link",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "houseboat",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "hovercraft",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "hue",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hug",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "hug-content",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hula-hoop",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "human-review",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "humidifier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "humidity",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hummingbird",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "hurdles",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "hut",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "hydrant",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "hydration-pack",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "hydraulic-cylinder",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "hydraulic-press",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "hydroponic",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "hyperbola",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "hyphenation",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "hypothesis",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "i-beam",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ice-axe",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ice-shelf",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "ice-skate",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "iceberg",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "icebreaker",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "icicle",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "icicle-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "icon-button",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "icosahedron",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "ideographic-comma",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "ideographic-period",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "iff",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "igloo",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "igneous",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "image-generation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "image-histogram",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "image-layer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "image-message",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "image-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "immigration",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "impact-analysis",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "impact-driver",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "impact-test",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "impeller",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "implies",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "incense",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "incident",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "incident-response",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "inclined-plane",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "income",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "incubator",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "index-card",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "induction-cooker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "inductor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "inertia",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "infinite-scroll",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "inflatable-mat",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "infrared-beam",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "ingestion",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "ingot",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "inhaler",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "inheritance",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "injection-molding",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ink",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "ink-cartridge",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "inkstone",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "inline-function",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "inline-hint",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "inline-skate",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "inner-shadow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "inscribed-circle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "insert-after",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "insert-before",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "insert-page",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "inset",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "insoles",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "insomnia",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "inspector",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "installments",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "instance",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "instance-detach",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "instance-swap",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "instant-camera",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "instant-photo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "instrument-tray",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "insulation",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "insulation-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "insulator",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "insurance",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "insurance-claim",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "integral",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "integration-test",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "integrity",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "interchange",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "intercom",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "interest",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "interface-type",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "interference",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "interlocking",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "internal-only",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "interpolation",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "interpolation-axis",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "interpreter",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "interrobang",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "intersect-selection",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "interval-timer",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "interview",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "intestine",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "intrusion-alert",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "invalid-input",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "inventory",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "inverse-kinematics",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "invert-color",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "inverted-index",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "inverter",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "investment",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "invitation",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "invite-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "invoice",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ion",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ionic-bond",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "iron",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "ironing-board",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "irrigation",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "island",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "iso",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "isochrone",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "isolate-object",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "isometric-grid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "isosceles",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "isotope",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "iterator",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "iv-drip",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ivy",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "jack",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "jack-o-lantern",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "jack-stand",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "jacket",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "jackfruit",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "jackhammer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "jam",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "javelin",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "jeans",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "jeep",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "jellyfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "jet-bridge",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "jet-engine",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "jet-ski",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "jetway-seat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "jewelry-saw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "jigsaw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "jitter",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "join-bevel",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "join-miter",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "join-round",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "joint-pain",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "joker",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "journal",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "journal-entry",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "journalist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "judge",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "judge-flag",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "judo",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "juggling",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "juice",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "juicer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "jump-ball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "jump-cut",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "jump-rope",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "jumper",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "jumper-cables",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "junction-t",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "just-in-time",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "kaleidoscope",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "kangaroo",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "karaoke",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "karaoke-lyrics",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "karate",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "karst",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "kart",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "katana",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "kebab",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "keep",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "keep-both",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "keep-dry",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "keep-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "keep-lines",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "keep-next",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "keep-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "kelp",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "kelvin",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "kennel",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "kerning",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "ketchup",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "kettle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "kettlebell",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "key-caps-lock",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-control",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-delete-forward",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-end",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-enter",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-escape",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-fob",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "key-function",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-home",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-insert",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-num-lock",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-page-down",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-page-up",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-print-screen",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-rotation",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "key-scroll-lock",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-shift",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-signature",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "key-space",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-tab",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "key-value",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "keyboard-nav",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "keycard",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "keychain",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "keyframe",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "kick-off",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "kidney",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "kiln",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "kimchi",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "kimono",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "kindergarten",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "kingfisher",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "kiosk",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "kitchen",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "kite",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "kite-shape",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "kitesurfing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "kiwi",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "kiwi-bird",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "knee",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "knife-cut",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "knitting",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "knob",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "knockout",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "knot",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "knowledge-graph",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "koala",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "koi",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "kung-fu",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "kurtosis",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "lab",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lab-coat",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "label-printer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lace",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lacrosse",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ladle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "ladle-steel",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ladybug",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "lagoon",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lake",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lambda",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "lamination",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "laminator",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "landline",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "landslide",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lane-change",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "lane-end",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "lane-guide",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "lane-merge",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "lane-split",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "language-track",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "lantern",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lantern-festival",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "lap-counter",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "lap-memory",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "lasagna",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "laser",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "laser-cutter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "laser-level",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "last-mile",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "last-position",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "latch",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "latency",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "lathe",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "latitude",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "latte",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "lattice",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "laundromat",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "laundry-basket",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "laundry-hand",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "laundry-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "laurel",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "lavalier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lavender",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lawnmower",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "lawyer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "layer-flatten",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layer-isolate",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layer-mask",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layer-merge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "layout-absolute",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-bento",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-breakpoint",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-centered",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-fixed",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-floating",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-fluid",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-gutter",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-holy-grail",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-magazine",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-margin",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-masonry",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-overlap",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-padding",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-responsive",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-safe-area",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-split-detail",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-sticky",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-timeline",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "layout-wrap",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "lcd",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lead",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "lead-refill",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lead-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "leader-election",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "leader-note",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "leaderboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "leaf-blower",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "leaf-spring",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "leaflet",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "leak-sensor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "leak-test",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "learning-goal",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "learning-path",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "leash",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "least-privilege",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "leather-punch",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "lecture-hall",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "led",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "ledger",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "leek",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "left-join",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "leg-curl",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "leg-press",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "legal-hold",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "legato",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "leggings",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lemonade",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "lemur",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "lens-cap",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lens-correction",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "lens-hood",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lenticular-brackets",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "leopard",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "less-equal",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "lesson-audio",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lesson-live",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lesson-plan",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lesson-progress",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lesson-schedule",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lesson-video",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "letter-opener",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "levee",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "level-up",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "levels",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "leverage",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "lexer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "librarian",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "library-card",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "library-publish",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "lidar",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "life-jacket",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "lifeboat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "lifeguard",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "light-meter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "light-sensor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "lightbox",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "lighter",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lighthouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "lightness",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "lightning-ball",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lily",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lime",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "limit",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "limousine",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "line-of-sight",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "line-tool",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "linear-gradient",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "linked-list",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "linker",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "linocut",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "lint",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "lint-roller",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lion",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "lion-dance",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "lips",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "lipstick",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "liquid",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "liquid-level",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "listening",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "litter-box",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "live-stream",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "live-translation",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "liver",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "living-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "lizard",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "load-balancer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "loafer",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "loan",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "lobby",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "lobster",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "local-space",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "location-login",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "location-radius",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "location-share",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "lock-axis",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "locker",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "locker-key",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "lockfile",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "locking-pliers",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "loft",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "loft-surface",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "log-collect",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "log-rotate",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "log-tail",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "log-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "logarithm",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "logic-gate",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "logical-and",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "logical-not",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "logical-or",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "logistic",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "logpoint",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "lollipop-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "long-exposure",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "long-jump",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "long-press",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "longan",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "longitude",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "loom",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "loop",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "loop-cut",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "loop-for",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "loop-region",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "loop-while",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "loopback",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "looping-animation",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "loss",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "loss-curve",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "lost-found",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "lost-parcel",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "lotion",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "lottery",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "lotus",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lotus-root",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "loudness",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "low-pass",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "low-tide",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "loyalty",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "lozenge",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "lug-wrench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "luge",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "luggage-scale",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "lunar-eclipse",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "lunar-lander",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "lunar-phase",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "lunch-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "lunch-tray",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "lunchbox",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "lung-function",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "lunge",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "lungs",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "lute",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "lux-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "lychee",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "lyrics",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "macaron",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "macaroni",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mace",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "machinist-block",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "macro",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "magic-circle",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "magic-link",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "magic-trick",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "magician",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "magician-hat",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "maglev",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "magma",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "magnetic-field",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "magnetic-letters",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "magnetic-north",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "magpie",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "mahjong",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "mail-address",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-archive",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-attachment",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-bcc",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-bounce",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-cc",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-draft",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-merge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "mail-priority",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-quarantine",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-recall",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-receipt",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-rule",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-signature",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-slot",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mail-tray",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mailbag",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mailing-list",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "main-entry",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "mainframe",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "maintenance",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "makeup-brush",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "mall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "mallet",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "malware",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "mammography",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "mammoth",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "manager",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "manatee",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "mancala",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "mandolin",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mango",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mangosteen",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mangrove",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "manhole",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "manifold",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "manometer",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "manor",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "mantis",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "mantou",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "manual-focus",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "manuscript",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "map-bathymetry",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-bearing",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-clip",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-extent",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-indoor",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-inset",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-layer",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-legend",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-match",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-offline",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-parcel",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-relief",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-satellite",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-scale",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-street",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-style",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-terrain",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-tiles",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-topographic",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-traffic",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "map-weather",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "maple",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "maracas",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "marathon",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "marbles",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "marginalia",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "marimba",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "marimekko",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "marina",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "marionette",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "mark-in",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "mark-out",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "marker",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "market-depth",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "marking",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "marking-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "marriage",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "marsh",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "marshmallow",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mask-clipping",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "mask-invert",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "masked-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "mason",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "masonry",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "masquerade",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "massage",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "master-data",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "master-page",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "match-cut",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "match-point",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "match-wildcard",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "matching",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "matchmaking",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "matchstick",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "material",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "materialized-view",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "matrix",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mattress",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "mausoleum",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "maze",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "meadow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "mean",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "measure-count",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "measure-gap",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "meatball",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mechanic",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "mechanical-timer",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "median",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "mediation",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "medical-caduceus",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "medical-mask",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "medical-record",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "medical-tape",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "medicine-ball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "medicine-cup",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "meditation",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "meerkat",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "meeting-host",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "meeting-invite",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "meeting-link",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "meeting-notes",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "meeting-point",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "meeting-poll",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "meeting-record",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "meeting-seating",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mega-menu",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "meiosis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "melon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "melting",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "membership",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "membrane",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "memorization",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "memory-card",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "memory-dump",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "memory-leak",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "memory-map",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "memory-page",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "menstrual-cycle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "mention",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mention-all",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mention-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "mentor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "menubar",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "merchandise",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "meridian",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "mermaid",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "merry-go-round",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "mesh",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "mesh-gradient",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "mesh-router",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mess-kit",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "message-bookmark",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "message-broker",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "message-pin",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "message-reaction",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "message-recall",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "message-thread",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "metadata",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "metal-detector",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "metamorphic",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "metamorphosis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "meteor",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "meteor-shower",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "method",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "metro-entrance",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mic-stand",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "micro",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "microbe",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "micrometer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "microtube",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mid-ocean-ridge",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mid-side",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "midnight",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "migration",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "milestone-plan",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "milestone-reached",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "milkshake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "milky-way",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "millet",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "milling",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "minaret",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "mine",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "minecart",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "miner",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "mini-hurdle",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "mini-pc",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "minify",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "minimap",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "minivan",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mint",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mirage",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "missing-dependency",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "missing-page",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "missing-value",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "mitochondria",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mitosis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mitten",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "mixer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mixin",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "mixing-deck",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mobile-crane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mobile-pay",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "mobility-scooter",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "mobius",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "mochi",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mock",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "mock-exam",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "modal",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "mode-value",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "model-inference",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "model-kit",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "model-plane",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "model-training",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "modeling-knife",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "modem",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "moisture-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "moka-pot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mold",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "mold-spore",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mole",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "molecule",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "monastery",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "monkey",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "monocle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "monopod",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "monorail",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "monster",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "monstera",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "month-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "monthly",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "monument",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "mooncake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mooring",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "moose",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "moped",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "moraine",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "morning",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "mortar-pestle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mortgage",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "mosaic",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "mosfet",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "mosquito",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "moss",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "motel",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "moth",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "motherboard",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "motion-blur",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "motion-sensor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "motion-track",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "motor",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "motor-driver",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "motorway",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mount",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "mountain-bike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mouse-double",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "mouth",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "mouthguard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "mouthwash",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "move-along-path",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "move-to-folder",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "moving-average",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "mri",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "much-greater",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "much-less",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "mudflat",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "muffin",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "muffler",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "mulberry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "mulch",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "multi-agent",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "multi-desktop",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "multi-factor",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "multi-select-add",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "multicam",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "multicast",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "multimeter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "multimodal",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "multiplayer",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "multiple-choice",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "multiplexer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "multiplication-table",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "multitrack",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "multiview",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "muscle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "museum",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "mushroom",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "music-box",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "musician",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "mustard",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "muster-point",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "mute-all",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "mutex",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "n-up",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "nabla",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "nachos",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "nadir",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "nail",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "nail-clipper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "nail-fastener",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "nail-polish",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "namespace",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "napkin",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "narwhal",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "nas",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "nasal-spray",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "nat",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "native-code",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "natural",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "nausea",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "nautilus",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "navbar",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "nebula",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "nebulizer",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "neck-brace",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "neck-pillow",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "necklace",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "negative",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "neighbors",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "nest",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "nest-item",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "nested-comment",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "nested-squares",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "nesting-doll",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "net",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "net-cube",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "network-card",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "network-filter",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "network-hop",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "network-socket",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "network-switch",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "networking",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "neural-network",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "neuron",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "neutron",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "neutron-star",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "new-feature",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "newcomer",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "newsletter",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "newsstand",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "night-shot",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "nitrogen-cycle",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "no-entry",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "node-add",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "node-corner",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "node-delete",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "node-drain",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "node-smooth",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "node-symmetric",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "noise",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "noise-cancel",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "noise-gate",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "nonagon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "nonbreaking-space",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "noodles",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "noon",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "normal-line",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "normal-vector",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "normalize-audio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "north-up",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "nose",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "nosebleed",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "not-element",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "not-exists",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "notch-filter",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "notification-center",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "notification-clear",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "notification-digest",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "notification-history",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "notification-push",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "notification-stack",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "notification-urgent",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "nuclear-plant",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "nucleus",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "null-value",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "number-bonds",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "number-line",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "numeric-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "numero",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "numpad",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "nurse",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "nurse-call",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "nursery",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "nursing-home",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "nutrition",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "oar",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "oasis",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "oats",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "obelisk",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "object-detection",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "object-storage",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "oboe",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "observatory",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "observatory-dome",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ocarina",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "octagram",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "octahedron",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "octave",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "octopus",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "odometer",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "offboarding",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "office-chair",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "office-hours",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "official",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "offline",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "offline-copy",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "offset-array",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "offside",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "oil-bottle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "oil-can",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "oil-platform",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "oil-pump",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "oil-seal",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "ointment",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "okra",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "olive",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "omelet",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "on-call",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "on-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "onboarding",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "one-time-code",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "one-way",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "onion",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "onion-skin",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "online-class",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "opacity",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "open-box-inspection",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "open-curve",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "open-office",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "open-with",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "opening-angle",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "opera",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "opera-house",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "operating-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "ophthalmoscope",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "opposition",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "optical-drive",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "optical-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "optocoupler",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "oral-exam",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "orbital-inclination",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "orca",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "orchard",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "orchestration",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "orchid",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "order",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "order-cancel",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "order-combine",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "order-history",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "order-split",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ore",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "organ-donor",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "organization-chart",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "orthographic",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "orthopedics",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "orthotic",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "oscilloscope",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "osmosis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ostrich",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "otoscope",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "otter",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ottoman",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "out-of-stock",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "out-office",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "outbox",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "outlet",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "outline-direction",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "outline-view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "ovary",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "oven",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "oven-mitt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "overalls",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "overdue",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "overhead-bin",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "overhead-projector",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "overhead-screen",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "overlap-remove",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "overlapping",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "overlay-transition",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "overline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "overload",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "overpass",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "override",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "override-style",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "overscroll",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "overshoot",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "oversize-baggage",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "overtime",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "overwrite",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "ovum",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "owl",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "owner",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "oximeter",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "oxygen-drop",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "oxygen-mask",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "oxygen-tank",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "oyster",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ozone",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "pacemaker",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "pacifier",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pacifier-clip",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "package-selection",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "packaging-line",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "packet",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "packet-loss",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "packing-list",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "packing-tape",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "paddleboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "padlock-combination",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "paella",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "page-bleed",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-break",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-margins",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-number",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-orientation",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-reorder",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-size",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-spread",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "page-thumbnail",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pager",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "pager-jump",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "pagination",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "pagination-cursor",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pagoda",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "pair",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "pajamas",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "palace",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "palette-knife",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pallet",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pallet-goods",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pallet-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "palletizer",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "palm-reject",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "palm-scan",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "pan",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "pancake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pancreas",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "panic-button",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "panorama",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "panpipe",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pantry",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "papaya",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "paper-boat",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "paper-cut",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "parabola",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "parachute",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "paraglider",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "paragraph-after",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paragraph-before",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paragraph-border",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paragraph-shading",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paragraph-style",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "parallax",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "parallel",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "parallel-bars",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "parallel-coordinates",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "parallel-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "parallel-task",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "parallelogram",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "paramedic",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "parameter",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "parcel",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "parcel-damage",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "parcel-label",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "parcel-locker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "parcel-merge",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "parcel-return",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "parcel-split",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "parcel-weigh",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "parent-child",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "pareto",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "parfait",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "park",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "parking-bay",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "parking-garage",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "parkour",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "parrot",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "parser",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "partial-derivative",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "partial-success",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "participant-grid",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "partition",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "partnership",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "party-hat",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pass-through",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "passionfruit",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "passport",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "passport-cover",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "password",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "password-expiry",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "password-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "password-manager",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "password-reset",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "password-strength",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "paste-plain-text",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "paste-special",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "paste-values",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pastel",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "patch",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "patch-panel",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "path",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "path-array",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-break",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-close",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-expand",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-extrema",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-join",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-nodes",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-offset",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-reverse",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "path-simplify",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pathology",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "patient-band",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "pattern-lock",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "pattern-match",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pattern-paper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pause-task",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "pause-transfer",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "pause-until",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "pavilion",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "payable",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "payload",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "payment-code",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "payment-failed",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "payment-link",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "payment-request",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "payout",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "payroll",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pea-pod",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "peace",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "peach",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "peacock",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "peak-meter",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "peanut",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pear",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pebble",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "peek",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "peeler",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "peephole",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "peer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "peer-review",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "pelican",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "pelvis",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "penalty",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pencil-case",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "pencil-grip",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "pendant",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pending-input",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "pending-review",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "pendulum",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "penguin",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "peninsula",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pension",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pentagonal-prism",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "pentagram",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "peony",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pepper-mill",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "peptide",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "per-mille",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "per-ten-thousand",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "percentage-change",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "performance",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "perfume",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "perimeter-measure",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "periodic-table",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "permafrost",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "perpendicular",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "persimmon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "person-assist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-bend",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-blind",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-bow",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-carry",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-crouch",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-fall",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-guide",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-kneel",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-lean",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-lie",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-lift",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-listen",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-pray",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-pregnant",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-pull",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-push",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-reach",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-seated",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-sleep",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "person-think",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "personal-best",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "perspective-view",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pet-bowl",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pet-carrier",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pet-owner",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "pet-shop",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "petri-dish",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ph",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "pharmacist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "pharmacy",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "phase",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "phase-invert",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "phishing",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "phoenix",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "phonetics",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "phonics",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "photo-finish",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "photo-restore",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "photo-stitch",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "photodiode",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "photographer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "photosynthesis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "physiotherapy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "piccolo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pickup",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pickup-code",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pickup-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "picnic",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pictogram",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "picture-frame",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pie",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pier",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "pig",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "pilates",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pilates-ring",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pile",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pile-driver",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pillow",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pilot",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "pin-code",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "pin-cushion",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "pinata",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pinball",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pineapple",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pinecone",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pinhole",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "pinky",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "pipa",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pipe-bender",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pipe-cutter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pipe-elbow",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pipe-organ",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pipe-tee",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pipe-valve",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pipe-wrench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pipette-bulb",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pirate-ship",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pistachio",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "piston",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "piston-ring-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pita",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pitch",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pitch-shift",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pitcher",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pitchfork",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pivot",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "pivot-column",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "pivot-filter",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "pivot-row",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "pivot-value",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "pixel-grid",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "pixel-snap",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "place-value",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "placenta",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "plaid",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "plane-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "planer",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "planet-dome",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "planet-model",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "planetarium",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "plank",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "plasma",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "plasma-cutter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "plateau",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "platelet",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "platform",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "platformer",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "plating",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "play-from-start",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "playback-quality",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "playback-speed",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "playground",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "playhead",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "playing-cards",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "playlist-add",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "playlist-save",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pliers",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "plotter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "plow",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "plug-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "plum",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "plum-blossom",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "plumb-bob",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "plumber",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "plunger",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "plus-minus",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "plyo-box",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "plywood",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pod",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "podcast",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "point-cloud",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "point-map",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "point-of-interest",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "point-of-sale",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "pointer-laser",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "pointer-ref",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pointer-stick",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "poker-chips",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "polar",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "polar-array",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "polarization",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "polarized-capacitor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "pole-vault",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "police",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "police-car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "police-station",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "policy-document",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "policy-inherit",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "polishing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "polishing-pad",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "poll",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "pollen",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pollen-count",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pollination",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "polling",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "polo",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "polo-shirt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "polygon",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "polyhedral-dice",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "polymer",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "polymorphism",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pomegranate",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pommel-horse",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pomodoro",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "pond",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pop-filter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "popconfirm",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "popover",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "population",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "porch",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "portal",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "portfolio",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "portrait",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pose",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "position-accuracy",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "position-history",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "post-office",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "postage",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "postcard",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "posterize",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "postman",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "postmark",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "postmortem",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "postpone",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "potato",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "potentiometer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "potion",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "pottery",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "pottery-wheel",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "potty",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "poultry-house",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "powder-coat",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "power-bank",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "power-cage",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "power-grid",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "power-outage",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "power-strip",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "power-tower",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "powered-seat",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "practice-set",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "prairie",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "preauthorization",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "precast",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "precision-recall",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "preface",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "pregnancy-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "premium",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "preorder",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "preparing",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "prerequisites",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "prescription",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "prescription-sign",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "presentation-person",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "presenter-mode",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "press-drag",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "press-release",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "pressure-cooker",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pressure-vessel",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pressure-washer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pretzel",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "preventive-maint",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "preview-pane",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "price",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "price-alert",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "price-drop",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "price-history",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "price-rise",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "primary-key",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "principal-components",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "print-area",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "print-imposition",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "print-preview",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "print-queue",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "print-range",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "printer-3d",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "prioritize",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "prism",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "prism-hexagonal",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "prison",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "privacy",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "privacy-policy",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "private-channel",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "private-network",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "prize",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "process",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "process-mining",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "process-thread",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "process-tree",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "proctor",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "procurement",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "product-detail",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "product-display",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "production-plan",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "professor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "profile-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "profiler",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "profit",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "profit-loss",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "progress-steps",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "project-deadline",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "projectile",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "projection",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "promenade",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "promise",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "promo-code",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "promote",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "promotion",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "prompt",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "prompt-chain",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "prompt-template",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pronunciation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "pronunciation-check",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "proofreading",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "propeller",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "propeller-plane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "property-panel",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "proportional",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "prosthetic-hand",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "prosthetic-leg",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "protein",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "proton",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "prototype",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "prototype-flow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "protractor",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "proximity-sensor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "proxy",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "proxy-pool",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "proxy-video",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "pruner",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pruning",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "pry-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pterosaur",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "public-channel",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "public-domain",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "publish",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "publish-subscribe",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pudding",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "pufferfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "puffin",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "pull-refresh",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "pulley",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pulley-block",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "pulley-machine",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pullup",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pulsar",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "pulse-width",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "pump",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "pumpkin",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "punch",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "punching",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "punching-bag",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "punching-pad",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "puppet",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "purchase-order",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "purge",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "purse",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "push-button",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "push-to-talk",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "pushpin",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "pushup",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "pyramid-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "pyramid-temple",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "qq-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "qr-invite",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "qr-pay",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "quad-bike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "quadrant",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "quadratic",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "quail",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "qualifying",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "quality-control",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "quantile",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "quarantine",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "quarantine-zone",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "quarry",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "quarter-circle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "quartz",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "quatrefoil",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "quench",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "query-builder",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "query-plan",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "query-string",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "quest",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "question-bank",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "queue",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "queue-clear",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "queue-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "queue-wait",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "quick-launch",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "quick-reply",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "quilt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "quilting",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "quiver",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "quiz",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "quota-exceeded",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "quotation",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "raccoon",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "race-bib",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "race-lane",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "race-start",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "racetrack",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "racewalk",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "racing-game",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "racing-wheel",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "rack",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rack-pinion",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "radial-bars",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "radial-gradient",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "radial-rays",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "radiator",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "radio-telescope",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "radiotherapy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "radish",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "raft",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "rail-signal",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "railcar",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "railing",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "railway-crossing",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "railway-switch",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "rain-cover",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "rain-gauge",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "raincoat",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "rainforest",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "raise-hand",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "rake",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "rambutan",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "ramp",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "ranch",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "random-sample",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "range-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "range-hood",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "range-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "range-slider",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "rangefinder",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "ranking",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "rapids",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rash",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "raspberry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "raster",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "ratchet",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "rate-limit",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rating",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "rating-bars",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "rating-faces",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "rating-hearts",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "rattle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "ravioli",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "raw-photo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ray",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "razor",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "reaction",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "reactor",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "read-only",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "reading-guide",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "reading-list",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "reading-mode",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "reading-room",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "reading-speed",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "reading-stand",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "reagent",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "reamer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "rearrange",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "reasoning",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rebar",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "rebate",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "receipt-printer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "receivable",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "recenter",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "reception-desk",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "receptionist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "recipient-group",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "reciprocating-saw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "recitation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "recliner",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "reclining-seat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "recommendation",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "record",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "record-pause",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "recorder",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "recovery-codes",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "recruitment",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "rectifier",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "recumbent-bike",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "recurring-meeting",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "recurring-payment",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "recursion",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "red-cell",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "red-crowned-crane",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "red-envelope",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "red-eye",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "red-giant",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "redial",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "redirect",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "redline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "reduce-motion",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "reed",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "reef",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "refactor",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "referee",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "reference-data",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "reference-mark",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "referral",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "refinery",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "reflection",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "reflector",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "reflex-hammer",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "refraction",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "refund",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "region-failover",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "registered",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "registered-mail",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "registration-mark",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "registry",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "regression",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "rehabilitation",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "reimbursement",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "reinforcement",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "reject",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "reject-change",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "relative-ref",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "relay",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "relay-baton",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "relay-switch",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "release-alert",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "release-notes",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "release-rollback",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "relic",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "remaining",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "remind",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "reminder-repeat",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "remote",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "remote-control",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "remote-logout",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "remove-background",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "remove-vocal",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "rename",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "rename-symbol",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "render-preview",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "render-queue",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "renewal",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "reopen",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "reorder",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "repair-shop",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "repayment",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "repeater",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "report-content",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "repost",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "request",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "request-trace",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "required-field",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "requisition",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "rerank",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "resample",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "reschedule",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "rescue",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "research-notes",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "reservation-expire",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "reservoir",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "reset-default",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "reset-override",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "residual",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "resistance-band",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "resistor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "resize-handle",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "resolve-link",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "resonance",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "resort",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "respawn",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "respirator",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "response",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rest-api",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rest-quarter",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "rest-whole",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "restaurant",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "restock",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "restore-trash",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "restroom",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "resume-download",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "resume-task",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "retaining-wall",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "retake",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "retention",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "retention-policy",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "retinal-map",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "retort",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "retrieval-augmented",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "retrograde",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "retry-backoff",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "retry-countdown",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "return-value",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "reveal-file",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "reverb",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "reverse-audio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "reverse-geocode",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "reverse-proxy",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "reversi",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "revision",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "revision-cloud",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "revolve",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "revolving-door",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "reward",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "rework",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "rfid",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rhino",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "rhizome",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rhythm-game",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "rhythmic-ribbon",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ribbon-cable",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "ribbon-rosette",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "ribcage",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ribosome",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "ribs",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "rice",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "rice-ball",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "rice-bowl",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "rice-cooker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rice-roll",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "rice-terrace",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rich-editor",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "ride-ticket",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "ridgeline",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "rig",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "ring-buffer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "ring-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "ring-light",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "ringed-planet",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rings",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ringtone",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "rink",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "ripple-edit",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "rising-edge",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "risk",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "risk-score",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "risotto",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "river",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rivet",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "riveter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "rna",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "road-roller",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "roadblock",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "roadmap",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "roast-chicken",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "roast-duck",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "robot-toy",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "robot-vacuum",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "robots-index",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "roc",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "rock-cycle",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "rocker-switch",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rocket-stage",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "rocking-horse",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "role-binding",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "role-matrix",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "roleplay",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "roll-edit",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "rollback-step",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "roller-conveyor",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "roller-cutter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "roller-skate",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "rolling-mill",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "rolling-pin",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "rolling-restart",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rolling-update",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rolling-window",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "roof",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "rooster",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "root-cause",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "roots",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "rose-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "rose-curve",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "rosemary",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "roster",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "rotary-phone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rotary-switch",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "rotary-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "rotation-period",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "rotational-symmetry",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "rotoscope",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "round-robin",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "roundabout",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-accessible",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-alternative",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-avoid",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-detour",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-fastest",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-loop",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-multi",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-optimize",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-overview",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-plan",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-progress",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-recalculate",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-return",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-reverse",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-scenic",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-segment",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "route-shortest",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "rover",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "row-detail",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "row-lock",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "rowboat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "rowing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "rowing-machine",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "rpc",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rubric",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "ruby",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "rugby",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ruins",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "rule-thirds",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ruler-origin",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "run-to-cursor",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "runbook",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "rune",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "running",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "running-footer",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "running-header",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "runtime",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "runtime-hook",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "runway",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "saddle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "saddle-surface",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "safe-browsing",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "safety-boots",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "safety-net",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "safety-pin",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "safety-vest",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "sailor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "sake",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "saline",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "salt",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "salt-marsh",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "salted-egg",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "samara",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "same-day",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "sample",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "sample-inspection",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sample-rate",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "sample-size",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "sampling",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "sand-table",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "sandal",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sandbar",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sandblast",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sandbox",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "sandbox-game",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "sandbox-play",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "sander",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sanding-disc",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sandpaper",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sandstorm",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sanitizer",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "sans-serif",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sap",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sashimi",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sata",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "satellite-phone",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "satisfaction",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "saturation",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "saturation-load",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "saucer",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sauropod",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "sausage",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "savanna",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "save-as",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "save-draft",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "saved-places",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "saved-search",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "savepoint",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "saw-blade",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sawfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "sawhorse",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "saxophone",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "scaffolding",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "scaffolding-plank",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "scale-stroke",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "scalene",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "scaling-policy",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "scallion",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "scalpel",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "scarecrow",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scarf",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "scatter-matrix",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "scenario",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "schedule-block",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "schedule-conflict",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "scheduler",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "schema-drift",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "schema-evolution",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "scholarship",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "school-bell",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "school-bus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "school-desk",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "school-uniform",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "schoolyard",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "scientist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "scissor-lift",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "score-tie",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "scoreboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "scorecard",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "scorpion",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "scrap",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "scratch-card",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "scratching-post",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "screen-divider",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "screen-reader",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "screen-record",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "screw",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "screwdriver",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scribe",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "scroll-anchor",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "scroll-bamboo",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "scroll-painting",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "scroll-snap",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "scroll-thumb",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "scroll-track",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "scrollbar",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "scrollspy",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "scrub",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "scuba",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "scythe",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "seahorse",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "seal",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "seam-ripper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "seaplane",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "search-box",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-history",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-results",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-suggestion",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "search-within",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "seasonality",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "seat-belt",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "seat-plan",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "secant",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "secrets",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "section-break",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "section-line",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "section-plane",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "section-sign",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "sector",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "secure-channel",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "secure-note",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "secure-tunnel",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "secure-wifi",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "security-gate",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "security-patch",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "security-question",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "sediment",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "sedimentary",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "seed",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "seed-coat",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "seed-dispersal",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "seed-head",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "seed-pod",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "seedbed",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "seeder",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "seedling-tray",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "seek-live",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "seesaw",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "segment",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "segmentation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "segmented",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "segmented-network",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "seismograph",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "select",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "select-behind",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "select-child",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-column",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-ellipse",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "select-invert",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "select-linked",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-parent",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-polygon",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "select-range",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-rect",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "select-row",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-siblings",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "select-similar",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "select-visible",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "self-timer",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "selfie-stick",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "sell-order",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "semantic-search",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "semaphore",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "semi-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "semicircle",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "semicolon",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "seminar",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "sent-mail",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "sentence-case",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sepal",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sequential-task",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "serial-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "serif",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "serve",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "server-push",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "server-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "server-time",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "serverless",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "service-breaker",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "service-discovery",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "service-level",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "service-mark",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "service-mesh",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "service-topology",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "serving-dome",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "servo",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sesame",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "session-timeout",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "settlement",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "settling-tank",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sewer",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sewing-machine",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "sewing-needle",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shadow-play",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "shaft",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "shake",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "shampoo",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "share-audio",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "share-scope",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "share-tab",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "share-window",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "shark",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "sharp",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "sharp-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "sharp-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "sharpen",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sharpener",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "shaved-ice",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "shearing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sheep",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "sheet-bending",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sheet-metal",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "shell-script",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "shell-solid",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "shelter",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "shelter-home",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "shift-register",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "shift-swap",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "shifts",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "shipment-tracking",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "shipping-dock",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "shoe-polish",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shoe-rack",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shoehorn",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shoelace",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shogi",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "shoring",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "short-link",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "shorts",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "shot-put",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "shoulder",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "shoulder-rig",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "show-markup",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "shred-file",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "shrine",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "shrink-selection",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "shutter-speed",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "shutters",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "shuttle-bus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "shuttlecock",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "siblings",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "siblings-care",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "sick-leave",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "sickle",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "side-rail",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "side-view",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sidebearing",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sideboard",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sidecar",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "sidecar-service",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "sieve",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sign-language",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "signature-delivery",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "signature-pad",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "signature-verify",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "signed-document",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "significance",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "silo",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "similar",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "similarity",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "simulcast",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "sine",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "singer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "single-parent",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "single-sign-on",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "sink",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sinkhole",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sinter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sitemap",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "situp",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "siu-mai",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "size-guide",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "skateboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "skating",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "skeleton",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "skeleton-loading",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "sketchbook",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "skewers",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "skewness",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "ski-goggles",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ski-jump",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "ski-pole",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "skiing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "skill-tree",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "skin",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "skin-weight",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "skip-existing",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "skip-intro",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "skip-silence",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "skip-step",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "skirt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "skis",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "sku",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "skunk",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "skydiving",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "skylight",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "skyscraper",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "slam-ball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "slam-dunk",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "sled",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "sledgehammer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sleep-cycle",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "sleep-study",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "sleep-timer",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "sleeper",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "sleeper-bus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "sleeping-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sleeping-pad",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sleet",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sleigh",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "slide",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "slide-play",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "slider",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "sliding-door",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "sliding-puzzle",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "slight-left",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "slight-right",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "sling",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "slingshot",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "slip-edit",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "slipper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "slope",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "slope-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "slot",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "slot-machine",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "sloth",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "slow-motion",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "slow-query",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "sluice",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "small-caps",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "small-multiples",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "smart-glasses",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smart-guides",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "smart-lock",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smart-ring",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smart-speaker",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smartwatch",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "smash",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "smelter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "smooth-shade",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "smoothie",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sms-code",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "snake",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "snap-button",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "snap-grid",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "snap-origin",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "snap-point",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "snap-road",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "snapshot-test",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "sneeze",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "snippet",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "snore",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "snorkel",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "snow-globe",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "snowboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "snowdrift",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "snowman",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "snowmobile",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "snowplow",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "soap",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "socket",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "socket-extension",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "socks",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "soda-can",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "soft-break",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "soft-proof",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "softbox",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "soil",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "solar-farm",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "solar-flare",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "solar-system",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "solder-pad",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "solder-station",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "solder-wire",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "soldering-iron",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "soldier",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "solenoid",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "solid",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "solid-section",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "solidify",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "solitaire",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "solstice",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "solution",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "sort-center",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "sound-booth",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "sound-card",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "sound-copyright",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "sound-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "soundbar",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "source-map",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "source-root",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "soy-sauce",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "soybean",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "space-capsule",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "space-probe",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "space-shuttle",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "space-station",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "spaced-repetition",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "spacing",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "spaghetti",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "spam",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "spam-filter",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "spare-parts",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "spark-plug",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "sparkler",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "spatial-audio",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "spatula",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "speaker-request",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "speaker-view",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "spear",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "spectrograph",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "spectrometer",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "spectrum",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "speech-synthesis",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "speech-therapy",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "speed-bump",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "speed-camera",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "speed-dial",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "speedboat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "spellbook",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "spelling",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "sperm",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "sphere",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "spider",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "spiderweb",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "spinach",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "spine",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "spinning",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "spinning-top",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "spirit-level",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "spleen",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "splice",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "splint",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "split-archive",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "split-bill",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "split-field",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "split-view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "splitter",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "spoke-key",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "sponge",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sponsored",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "spoon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sports-car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "spot-welder",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "spray-brush",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "spread",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "spring",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "spring-roll",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "springhead",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sprinkler",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "sprint",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "sprint-plan",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "sprint-review",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "sprocket",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "spun-sugar",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "square-rule",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "squash",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "squat",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "squat-rack",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "squeegee",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "squid",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ssd",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "stabilize",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "stable",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "staccato",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "stack",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "stack-frame",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "stack-overflow",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "stacked-area",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "stadium",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "stadium-shape",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "staff",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "staff-asclepius",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "stag-beetle",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "stage",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "stage-curtain",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "stair-block",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "stair-climber",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "stairs",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "stalactite",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "stale-data",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "stamen",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "stamp-card",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "stamping",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "standard-deviation",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "standing-fan",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "standing-wave",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "staple-gun",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "stapler",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "star-anise",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "star-chart",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "star-cluster",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "star-trail",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "starburst",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "starfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "starfruit",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "starting-block",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "state-machine",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "statue",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "status-bar",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "steam-engine",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "steamer",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "steering-wheel",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "stegosaurus",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "stem",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "step-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "stepper",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "steps",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "stereo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "stilt-house",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "stingray",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "stipple",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "stirrer",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "stitch",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "stock-transfer",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "stocking",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "stocking-gift",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "stocktake",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "stomach",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "stop-all",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "stop-sign",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "stopwatch",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "stopwatch-lap",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "storage-full",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "stored-procedure",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "storefront",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "stork",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "storm-drain",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "storyboard",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "stove",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "strafe",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "straightedge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "straighten",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "strap-wrench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "strata",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "strategy-game",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "stratified-sample",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "straw",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "strawberry",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "streak",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "stream-processing",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "streamer",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "streamgraph",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "street-sweeper",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "stress",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "stress-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "stretcher",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "stretching",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "strip-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "stripper",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "stroke-align",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "stroke-order",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "stroke-outline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "stroke-width",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "stroller",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "struct",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "student",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "student-card",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "study",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "study-abroad",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "study-hall",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "study-plan",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "stump",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "style-detach",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "style-link",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "stylus",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "stylus-pressure",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "stylus-tablet",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "subdivide",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "subduction",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "sublimation",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "submarine",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "submenu",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "submission",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "submit",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "subnet",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "subscribers",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "subscription",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "subset",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "subset-equal",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "substation",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "substitution",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "subtitle-style",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "subtitle-track",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "subtitles-timing",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "subtract-selection",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "subwoofer",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "success-burst",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "succulent",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "suction",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "sudoku",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "sugar-cube",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "suggestion",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "suit",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "suitcase-tag",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "suite",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "sum-series",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "sunburst",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "sundae",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sundial",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "sunflower",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "sunflower-seed",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "sunglasses",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sunhat",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sunroom",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "sunspot",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "superellipse",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "supernova",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "superset",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "supplier",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "support-chat",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "suppository",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "surface-crack",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "surface-finish",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "surfboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "surfing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "surgeon",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "surgical-cap",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "surgical-glove",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "surgical-light",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "surround",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "survey",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "survey-area",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "survey-marker",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "survey-point",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "survey-result",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "survey-staff",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "survival",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "sushi",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "suspenders",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "suspension",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "suspension-bridge",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "suspension-strap",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "suture",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "suv",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "swab-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "swan",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "swarm-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "sweater",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "sweep",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "sweet-potato",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "swelling",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "swim-cap",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "swim-lane",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "swimming",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "swimming-pool",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "swimsuit",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "swing",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "swipe-left",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "swipe-right",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "swiss-roll",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "switch-case",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "swordfish",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "syllable",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "syllable-split",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "symbiosis",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "symmetry",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "synagogue",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "synapse",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "sync-conflict",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "sync-selective",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "synchronize-view",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "syntax-highlight",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "syntax-tree",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "synthesizer",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "system-prompt",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tab-bar",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tab-group",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tab-overflow",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tab-pinned",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tab-stop",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "table-append",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-autofit",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-band",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-caption",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-col-width",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-cross",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-dedup",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-drill",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-expand-group",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-fill",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-formula",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-freeze-panes",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-grand-total",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-group-rows",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-header-group",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-lookup",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-named-range",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-nested",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-outline",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-paginate",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-pivot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-rank",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-row-height",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-row-number",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-sample",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-select-block",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-slice",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-sort-multi",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-subtotal",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-tennis",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "table-total",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-transpose",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-unpivot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "table-validate",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tachometer",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "taco",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tactile-paving",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tadpole",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "taekwondo",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "tag-cloud",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tag-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tai-chi",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "tail-call",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tailor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "tailor-shop",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "takeout",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "takt",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "tambourine",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tamper-evident",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "tandem",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tangency-model",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "tangent-circles",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "tangram",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "tank-top",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tanker",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tanker-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tap",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "tap-tool",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "tape-measure",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "tapir",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "target-line",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "taro",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tarp",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tart",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "task-dependency",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "tax",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tax-deduction",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tax-return",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tea",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tea-bag",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "teacher",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "team-transfer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "teapot",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tectonics",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "teddy-bear",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "telemedicine",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "telephoto-lens",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "teleprompter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "temper",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "temple",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "tempo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "temporary-access",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "tempura",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tenant",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "tenant-isolation",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "tender",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tendril",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tennis-ball",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "tennis-court",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "tennis-racket",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "tensile",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "tent-peg",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tent-pole",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tentative",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "terminal-block",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "terminal-history",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "terminal-prompt",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "terrace",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "terrain-profile",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "tessellation",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "test-fixture",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "test-rack",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "test-report",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "test-suite",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tester-pen",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "testimonial",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "testimonial-quote",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "tetrahedron",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "text-box",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-color",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-columns",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-fit",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-generation",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "text-highlight",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-input",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "text-line-spacing",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-path",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-redact",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-shadow",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "text-warp",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "textarea",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "textbook",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "texture-map",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "theater-mode",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "theodolite",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "therapist",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "therefore",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "thermal-camera",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "thermos",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "thermostat",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "thesis",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "thesis-defense",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "thesis-proposal",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "thickness-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "thimble",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "thin-client",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "thorn",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "thread",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "thread-gauge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "thread-seal",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "threat-map",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "three-point",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "threshold",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "throat",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "throughput",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "throw-in",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "thunderbolt",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "thyroid",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tic-tac-toe",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "tick",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ticket-machine",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tidal-power",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "tide-pool",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tie",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tiger",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "tightrope",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "tilt",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "tilt-shift",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "timber",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "time-brush",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "time-budget",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "time-extension",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "time-lapse",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "time-off",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "time-offset",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "time-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "time-range",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "time-reduce",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "time-signature",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "time-stretch",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "time-trial",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "time-zone",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timecode",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "timeout",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "timeout-sport",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "timeout-warning",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timesheet",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timestamp",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timetable-board",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "timezone-convert",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "timing-diagram",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "timpani",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tin-snips",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "tinnitus",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tint",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "tip",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "tiramisu",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tire",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tire-lever",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "tire-pressure",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tissue",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "title-block",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "title-case",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "toast",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "toaster",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "toddler",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "tofu",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "toggle-case",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "toilet-roll",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "token-budget",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "token-reference",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "tokenizer",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tolerance",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "toll-booth",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tomato",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tomb",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "tongs",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tongue",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tongue-depressor",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tonsil",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tool-call",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tool-change",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "toolbar",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tooltip",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tooltip-hover",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "toothache",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "toothbrush",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "toothpaste",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "top-up",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "top-view",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "topic",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "torii",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "torque",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "torque-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "torque-wrench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "total-station",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "tote",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "toucan",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "touch-screen",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "touch-target",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "touching",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "tour",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tour-guide",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "tournament",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "tourniquet",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "tow-truck",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "towel",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tower-crane",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "tower-defense",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "town-hall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "townhouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "toy-car",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "toy-train",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "trace-board",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "trace-span",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "track-changes",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "track-cone",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "track-lock",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "track-mute",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "track-record",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "track-replay",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "track-solo",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "trackball",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "tracking",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "tracking-block",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "trademark",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "trading-card",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "traffic-jam",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "traffic-light",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "traffic-split",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "trail",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "train-station",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "train-test-split",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "trampoline",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "trampoline-park",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "transaction-history",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "transceiver",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "transcription",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "transfer",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "transfer-board",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "transfer-flight",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "transfer-history",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "transfer-owner",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "transfer-task",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "transformer",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "transfusion",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "transistor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "transit",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "transit-express",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transit-line",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transit-local",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transit-map",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transit-stop",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transit-terminal",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transit-transfer",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "transition",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "translation",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "translator",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "transmission",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "transparent",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "transpile",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "transplant",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "transpose",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "transshipment",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "trapezoid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "trash-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "travel-adapter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "travel-pouch",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "traverse",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "tray-table",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "treadmill",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "treasure-chest",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "treatment-plant",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "treble-clef",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tree-hollow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tree-radial",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "tree-rings",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tree-select",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "tree-shake",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tree-view",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "treehouse",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "trefoil",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "trekking-pole",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "trellis",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "trench",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "trench-coat",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "trend-channel",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "trending",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "triage",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "triangle-music",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "triangulate",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "triangulate-face",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "triangulation",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "triathlon",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "triceratops",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "tricycle",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "trident",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "trie",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "trim-edge",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "triplet",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tripod",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "triumphal-arch",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "trolleybus",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "trombone",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "trousers",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "trowel",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "true-false",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "true-north",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "truffle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "trumpet",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "truncated-pyramid",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "trunk",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "truss",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "trust-boundary",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "trusted-device",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "truth-table",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tshirt",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tsunami",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tteokbokki",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "tuba",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tube",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "tug-of-war",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "tugboat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tuk-tuk",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "tulip",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tumbleweed",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tundra",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "tuning-fork",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tunnel",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "tunnel-network",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "tuple",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "turban",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "turbine",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "turbulence",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "turkey",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "turnaround",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "turnip",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "turnstile",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "tutorial-tip",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "tutoring",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "tuxedo",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "tween",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "tweezers",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "twig",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "twig-bud",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "twin-towers",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "twins",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "two-finger-tap",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "type-cast",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "type-inference",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "typewriter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "typing-indicator",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "tyrannosaur",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "u-turn",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "ufo",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "ukulele",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "ultrasound",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ultrawide",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "unavailable",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "unconformity",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "underpass",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "understory",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "underwear",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "unicast",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "unicorn",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "unicycle",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "union",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "unique-index",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "unit-cube",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "unit-test",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "unmount",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unpair",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unpublish",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "unread-divider",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "unsaved",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "unsubscribe",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "unsupported",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "uphill",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "upload-failed",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "upright",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "ups",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "uptime",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "urchin",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "url-fragment",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "usb-a-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "usb-b-port",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "usb-hub",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "user-delegate",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "user-switch",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "utc",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "uterus",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "utility-knife",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "utility-room",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "uv-index",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "uv-seam",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "uv-unwrap",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vacation",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "vacation-reply",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "vaccine",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "vacuum",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "vacuum-form",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "vacuum-pump",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "valentine",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "validation-inline",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "validity",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "valley",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "vampire",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "vanilla",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "variable-resistor",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "variance",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "variant",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vase",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "vector",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "vector-embedding",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "vector-map",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "vector-store",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "vectorscope",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "vein",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "vending-machine",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "venn",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "ventilator",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ventilator-bag",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "ventriloquist",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "verified-identity",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "verifying",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "version-pin",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "versus",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "vertex",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vertex-select",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vertical-text",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vet",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "vga",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "vial",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "vibrance",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vibration-meter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "video-conference",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "video-doorbell",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "video-message",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "video-timeline",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "view-bookmark",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "viewport",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "viewshed",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "vignette",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "vinegar",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "vineyard",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "vintage-car",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "violin",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "violin-plot",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "virtual-background",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "virtual-card",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "virtual-list",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "virtual-machine",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "virus",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "visa",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "vise",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "vision-test",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "visit-history",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "visitor",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "visual-alert",
    category: "feedback",
  } as IconCatalogEntry,
  {
    name: "visual-inspect",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "vlan",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "vocabulary",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "vocal-isolate",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "voice-bridge",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "voice-menu",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "voiceprint",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "volcano",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "volume-mount",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "volumetric-flask",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "volunteer",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "vomit",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "voronoi",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "voting-group",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "voucher",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "vpn",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "vr-controller",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "vr-headset",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "vulnerability-report",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "vulture",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "waffle",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "waffle-chart",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "waist",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "waist-bag",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "waiter",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "waiting-hall",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "waiting-room",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "waitlist",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "wakeboard",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "walk-through",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "walker",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "walkie-talkie",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "walking",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "walking-aid",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "wall-hook",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "wall-plug",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wall-section",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "walnut",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "walrus",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "ward",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "wardrobe",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "warehouse-in",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "warehouse-out",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "warm-pool",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "warranty",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "warranty-period",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "wash-bottle",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "washboard",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "washer",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wasp",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "watch-expression",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "watch-glass",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "watchtower",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "water-bladder",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "water-cycle",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "water-dispenser",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "water-filter",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "water-heater",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "water-meter",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "water-polo",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "water-ski",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "water-slide",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "water-tower",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "water-turbine",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "watercolor",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "waterfall",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "watering-can",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "waterjet",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "watermark",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "watermelon",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "watermill",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "waterproof",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "watershed",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "wave-crest",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "waveform-monitor",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "waveform-saw",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "waveform-square",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "waveform-triangle",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "wavelength",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "wavy-underline",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "wax-seal",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wax-stick",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "way-in",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "way-out",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "waybill",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "waypoint-pass",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "wear",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "weather-vane",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "weaving",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "web-filter",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "websocket",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "wedding-cake",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "wedding-rings",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "wedge",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "week-picker",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "weekdays",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "weekly",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "weighing-bridge",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "weight-belt",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "weight-plate",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "weighted-vest",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "weld-defect",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "weld-symbol",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "weld-vertices",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "welder",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "welding",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "welding-mask",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "well-plate",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "werewolf",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "wet-wipes",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "whale",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "wheel",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "wheel-scroll",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "wheel-stop",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "wheelbarrow",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wheelchair",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "wheelchair-ramp",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "whetstone",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "whirlpool",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "whisk",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "whisky",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "whistle",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "white-balance",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "white-cell",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "white-dwarf",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "whiteboard",
    category: "communication",
  } as IconCatalogEntry,
  {
    name: "whiteboard-display",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "whole-note",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "wide-angle",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "widow-control",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "wildfire",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "willow",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "wilt",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "winch",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "wind-chill",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "wind-turbine",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "winding-rule",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "windmill",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "window",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "window-alarm",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "window-cascade",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-preview",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-private",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-restore",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-seat",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "window-snap",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-switch",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-tile",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "window-top",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "windpipe",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "windshield",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "windsock",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "windsurfing",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "wine-decanter",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "wipe",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "wiper",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "wire-brush",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wire-cutter",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wire-drawing",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "wire-jig",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "wire-overlay",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "wireframe",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "wireless-charger",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "wishlist",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "witch",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "withdraw",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "withholding",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "wizard",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "wok",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "wolf",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "wonton",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "wood-gouge",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "woodburner",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "woodpecker",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "woodwork",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "word-count",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "word-spacing",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "work-order",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "workbench",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "workbook",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "workcell",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "worker",
    category: "development",
  } as IconCatalogEntry,
  {
    name: "workforce",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "workshop",
    category: "people",
  } as IconCatalogEntry,
  {
    name: "workshop-shed",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "workspace",
    category: "interface",
  } as IconCatalogEntry,
  {
    name: "workstation",
    category: "devices",
  } as IconCatalogEntry,
  {
    name: "world-clock",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "world-space",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "worm-drive",
    category: "industry",
  } as IconCatalogEntry,
  {
    name: "wound",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "wreath",
    category: "nature",
  } as IconCatalogEntry,
  {
    name: "wrestling",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "wring",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "wrist",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "write-access",
    category: "security",
  } as IconCatalogEntry,
  {
    name: "write-log",
    category: "data",
  } as IconCatalogEntry,
  {
    name: "writing-slate",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "wrong-answers",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "x-height",
    category: "editing",
  } as IconCatalogEntry,
  {
    name: "xiangqi",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "xor",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "xray",
    category: "health",
  } as IconCatalogEntry,
  {
    name: "xylophone",
    category: "media",
  } as IconCatalogEntry,
  {
    name: "yacht",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "yak",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "yam",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "yarn",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "yearbook",
    category: "education",
  } as IconCatalogEntry,
  {
    name: "yearly",
    category: "time",
  } as IconCatalogEntry,
  {
    name: "yeast",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "yield",
    category: "commerce",
  } as IconCatalogEntry,
  {
    name: "yield-sign",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "yin-yang",
    category: "symbols",
  } as IconCatalogEntry,
  {
    name: "yo-yo",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "yoga",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "yoga-block",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "yoga-mat",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "yoga-strap",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "yoga-wheel",
    category: "sports",
  } as IconCatalogEntry,
  {
    name: "yogurt",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "yurt",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "zebra",
    category: "animals",
  } as IconCatalogEntry,
  {
    name: "zebra-crossing",
    category: "transport",
  } as IconCatalogEntry,
  {
    name: "zenith",
    category: "science",
  } as IconCatalogEntry,
  {
    name: "zigzag",
    category: "shapes",
  } as IconCatalogEntry,
  {
    name: "zip-tie",
    category: "tools",
  } as IconCatalogEntry,
  {
    name: "zipper",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "zipper-pull",
    category: "lifestyle",
  } as IconCatalogEntry,
  {
    name: "zombie",
    category: "entertainment",
  } as IconCatalogEntry,
  {
    name: "zone-select",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "zongzi",
    category: "food",
  } as IconCatalogEntry,
  {
    name: "zoo",
    category: "buildings",
  } as IconCatalogEntry,
  {
    name: "zoom-lock",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "zoom-next",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "zoom-previous",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "zoom-region",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "zoom-reset",
    category: "actions",
  } as IconCatalogEntry,
  {
    name: "zoom-to-track",
    category: "navigation",
  } as IconCatalogEntry,
  {
    name: "zucchini",
    category: "food",
  } as IconCatalogEntry,
];
/**
 * Immutable public icon directory.
 */
export const ICON_CATALOG: readonly Readonly<IconCatalogEntry>[] = Object.freeze(
  entries.map((entry) => Object.freeze(entry)),
);
