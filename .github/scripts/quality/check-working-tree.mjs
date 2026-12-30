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
 * Checks for staged, unstaged or untracked changes after verification.
 */

import { spawn } from "node:child_process";
import { once } from "node:events";
import { pathToFileURL } from "node:url";

/**
 * Drain the full status stream without buffering thousands of glyph paths.
 * A failed Git command must never be mistaken for a clean workspace.
 * @param {string} cwd Directory in the Git checkout to inspect.
 * @returns {Promise<boolean>} Whether Git reported any changes.
 */
export async function hasWorkingTreeChanges(cwd) {
  const status = spawn("git", ["status", "--porcelain"], {
    cwd,
    stdio: ["ignore", "pipe", "inherit"],
  });
  let dirty = false;
  status.stdout.on("data", () => {
    dirty = true;
  });
  const [code, signal] = await once(status, "close");
  if (code !== 0) throw new Error("git status failed: " + (signal ?? code));
  return dirty;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (await hasWorkingTreeChanges(process.cwd())) {
    console.error("The workspace contains staged, unstaged or untracked changes.");
    process.exitCode = 1;
  } else {
    console.log("The workspace is clean after verification.");
  }
}
