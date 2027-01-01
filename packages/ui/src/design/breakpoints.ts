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
 * Defines immutable viewport range minimums in pixels.
 *
 * @public
 */
export const miaixzBreakpoints = Object.freeze({
  mobile: 0,
  tablet: 768,
  compactDesktop: 1024,
  desktop: 1280,
  wide: 1440,
});

/**
 * Defines immutable public viewport media-query strings.
 *
 * @public
 */
export const miaixzMediaQueries = Object.freeze({
  mobile: "(width < 768px)",
  tablet: "(768px <= width < 1024px)",
  compactDesktop: "(1024px <= width < 1280px)",
  desktop: "(1280px <= width < 1440px)",
  wide: "(width >= 1440px)",
});

/**
 * Defines the only reusable-component container query contracts.
 *
 * @public
 */
export const miaixzContainerQueries = Object.freeze({
  toolbar: Object.freeze({ name: "miaixz-toolbar", maxWidth: 480 }),
  panel: Object.freeze({ name: "miaixz-panel", maxWidth: 480 }),
  tabs: Object.freeze({ name: "miaixz-tabs", maxWidth: 480 }),
  form: Object.freeze({ name: "miaixz-form", maxWidth: 640 }),
  datagrid: Object.freeze({ name: "miaixz-datagrid", maxWidth: 640 }),
  split: Object.freeze({ name: "miaixz-split", maxWidth: 640 }),
  empty: Object.freeze({ name: "miaixz-empty", maxWidth: 360 }),
  upload: Object.freeze({ name: "miaixz-upload", maxWidth: 480 }),
  pagination: Object.freeze({ name: "miaixz-pagination", maxWidth: 480 }),
});
