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
 * Verifies shared numeric conversions and affine composition for Office drawings.
 */

import { finite, identity, multiply } from "../../../src/codecs/office/numeric-codec.js";

describe("Office affine transforms", () => {
  it("applies the right transform first, including both translation terms", () => {
    const turn = { a: 0, b: 1, c: -1, d: 0, e: 3, f: 5 };
    const stretch = { a: 2, b: 0, c: 0, d: 4, e: 7, f: 11 };
    expect(multiply(turn, stretch)).toEqual({ a: 0, b: 2, c: -4, d: 0, e: -8, f: 12 });
    expect(multiply(stretch, turn)).toEqual({ a: 0, b: 4, c: -2, d: 0, e: 13, f: 31 });
    expect(multiply(identity(), turn)).toEqual(turn);
    expect(multiply(turn, identity())).toEqual(turn);
  });
});

describe("Office numeric attributes", () => {
  it("distinguishes absent and nonfinite values from valid zeroes", () => {
    for (const text of [undefined, "bad", "NaN", "Infinity", "-Infinity", "1e999"]) {
      expect(finite(text, -1)).toBe(-1);
      expect(finite(text)).toBe(0);
    }
    for (const text of ["", " ", "0"]) expect(finite(text, -1)).toBe(0);
    expect(finite(" -1.5e2 ", 9)).toBe(-150);
  });
});
