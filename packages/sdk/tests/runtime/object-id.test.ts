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
 * Verifies ObjectId layout and runtime-local sequencing.
 */

import { afterEach, describe, expect, it, vi } from "vitest";

import { createObjectId, isObjectId } from "../../src/runtime/object-id.js";

describe("runtime ObjectIds", () => {
  afterEach(() => vi.useRealTimers());

  it("writes Unix seconds and increments the seeded three-byte counter", () => {
    vi.useFakeTimers();
    vi.setSystemTime(0x60000000 * 1_000);
    const getRandomValues = vi.fn((target: Uint8Array) => {
      target.set([1, 2, 3, 4, 5, 0xff, 0xff, 0xff]);
      return target;
    });
    const source = { getRandomValues } as unknown as Pick<Crypto, "getRandomValues">;
    expect(createObjectId(source)).toBe("600000000102030405ffffff");
    expect(createObjectId(source)).toBe("600000000102030405000000");
    vi.setSystemTime(0x60000001 * 1_000);
    expect(createObjectId(source)).toBe("600000010102030405000001");
    expect(getRandomValues).toHaveBeenCalledOnce();
  });

  it("accepts only the canonical ObjectId representation", () => {
    expect(isObjectId("600000000102030405ffffff")).toBe(true);
    expect(isObjectId("600000000102030405FFFFFF")).toBe(false);
    expect(isObjectId("600000000102030405ffffff\n")).toBe(false);
    expect(isObjectId("600000000102030405fffff")).toBe(false);
  });

  it("reports missing Web Crypto without mutating the host", () => {
    expect(createObjectId(null)).toBeUndefined();
    expect(createObjectId({})).toBeUndefined();
  });
});
