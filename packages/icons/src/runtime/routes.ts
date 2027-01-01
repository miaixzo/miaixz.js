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
 * The asset build emits literal dynamic imports, one per page of the catalog.
 */
import type { Drawing } from "./layers.js";

/**
 * Encoded contours and their reviewed part assignments in codepoint order.
 */
export type GlyphParts = readonly [geometry: readonly string[], drawing: Drawing];
export type GlyphPage = readonly GlyphParts[];

/**
 * Number of entries in each full page.
 */
export declare const pageSize: number;
/**
 * Lazily resolved artwork pages in original codepoint order.
 */
export declare const pages: readonly (() => Promise<{ default: GlyphPage }>)[];

/**
 * Action identifiers in canonical glyph order, separate from the path pages.
 */
export declare const actions: readonly string[];
