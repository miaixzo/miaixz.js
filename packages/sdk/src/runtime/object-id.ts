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
 * Generates standard 12-byte ObjectIds for SDK and UI identifiers.
 */

type RandomSource = Partial<Pick<Crypto, "getRandomValues">>;
interface ObjectIdState {
  readonly process: string;
  counter: number;
}

const objectIdStates = new WeakMap<RandomSource, ObjectIdState>();

/**
 * Checks a canonical, lowercase ObjectId string.
 *
 * @param value - Incoming identifier.
 * @returns Whether the value has exactly 24 lowercase hexadecimal characters.
 */
export function isObjectId(value: unknown): value is string {
  return typeof value === "string" && value.length === 24 && /^[0-9a-f]{24}$/.test(value);
}

/**
 * Generates an ObjectId from Unix seconds, a runtime-specific random value and a counter.
 *
 * @param crypto - Runtime entropy source.
 * @returns A lowercase hexadecimal ObjectId, or undefined when Web Crypto is unavailable.
 */
export function createObjectId(
  crypto: RandomSource | null = globalThis.crypto,
): string | undefined {
  if (typeof crypto?.getRandomValues !== "function") return undefined;
  let state = objectIdStates.get(crypto);
  if (!state) {
    const seed = crypto.getRandomValues(new Uint8Array(8));
    state = {
      process: Array.from(seed.subarray(0, 5), (byte) => byte.toString(16).padStart(2, "0")).join(
        "",
      ),
      counter: (seed[5]! << 16) | (seed[6]! << 8) | seed[7]!,
    };
    objectIdStates.set(crypto, state);
  }
  const seconds = Math.floor(Date.now() / 1_000) >>> 0;
  const counter = state.counter;
  state.counter = (counter + 1) & 0xffffff;
  return (
    seconds.toString(16).padStart(8, "0") + state.process + counter.toString(16).padStart(6, "0")
  );
}
