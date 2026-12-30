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
 * Implements shared native modal behavior for UI components.
 */

import { useEffect, useRef, type MouseEvent, type RefObject } from "react";

import { isMiaixzFocusableReference } from "../../accessibility/focus-scope.js";
import { useMiaixzLayoutEffect } from "../use-client-layout-effect.js";
import { lockMiaixzDocumentScroll } from "./document-scroll-lock.js";
import { registerMiaixzModal } from "./portal-target.js";

/**
 * Checks native dialog backdrop clicks without treating paper edges or bubbled clicks as outside.
 *
 * @param event - Click handled by the dialog element.
 * @returns Whether the dialog itself received a click outside its paper.
 */
export function isMiaixzBackdropClick(event: MouseEvent<HTMLDialogElement>): boolean {
  if (event.target !== event.currentTarget) return false;
  const paper = event.currentTarget.firstElementChild?.getBoundingClientRect();
  return (
    paper === undefined ||
    event.clientX < paper.left ||
    event.clientX > paper.right ||
    event.clientY < paper.top ||
    event.clientY > paper.bottom
  );
}

/**
 * Selects interactive elements that can initiate a controlled modal transition.
 */
const miaixzModalTriggerSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[contenteditable='true']",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

/**
 * Limits pointer-based restoration fallback to the interaction that immediately opened a modal.
 */
const miaixzModalInteractionWindow = 1000;

/**
 * Retains one shared pointer observer for each independent document realm.
 */
const miaixzModalInteractionRecords = new WeakMap<Document, MiaixzModalInteractionRecord>();

/**
 * Describes the shared recent-interaction state for one document realm.
 */
interface MiaixzModalInteractionRecord {
  /**
   * Counts mounted modal hooks using the document observer.
   */
  references: number;

  /**
   * Stores the most recent interactive pointer target.
   */
  target: HTMLElement | null;

  /**
   * Stores the wall-clock time at which the pointer interaction occurred.
   */
  recorded: number;

  /**
   * Handles pointer activity captured before application click handlers run.
   */
  readonly handlePointerDown: (event: PointerEvent) => void;
  /**
   * Clears pointer history when keyboard interaction takes over.
   */
  readonly handleKeyDown: () => void;
}

/**
 * Synchronizes a controlled state with one native modal, its stack, and document scroll lock.
 *
 * @param ref - Reference containing the native dialog element.
 * @param open - Controlled modal open state.
 * @param portalTarget - Current Portal target used to retrigger synchronization after mounting.
 * @returns Stable reference to the element focused before the modal opened.
 */
export function useMiaixzNativeModal(
  ref: RefObject<HTMLDialogElement | null>,
  open: boolean,
  portalTarget: HTMLElement | null,
): RefObject<HTMLElement | null> {
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const ownerDocument = ref.current?.ownerDocument ?? portalTarget?.ownerDocument;
    if (ownerDocument === undefined) return undefined;
    return observeMiaixzModalInteractions(ownerDocument);
  }, [portalTarget, ref]);

  useMiaixzLayoutEffect(() => {
    const dialog = ref.current;
    if (dialog === null) return undefined;

    if (!open) {
      if (dialog.open) dialog.close();
      return undefined;
    }

    if (!dialog.open) {
      restoreFocusRef.current = resolveMiaixzModalRestoreTarget(dialog.ownerDocument);
      dialog.showModal();
    }
    const unregisterModal = registerMiaixzModal(dialog);
    const unlockDocument = lockMiaixzDocumentScroll(dialog.ownerDocument);
    return () => {
      unregisterModal();
      unlockDocument();
    };
  }, [open, portalTarget, ref]);
  return restoreFocusRef;
}

/**
 * Installs or reuses the document observer that remembers pointer-triggered modal initiators.
 *
 * Safari does not focus buttons after pointer activation, so activeElement alone cannot identify
 * the trigger. The short-lived captured target preserves cross-browser restoration without adding
 * a public trigger property to controlled Dialog and Drawer APIs.
 *
 * @param ownerDocument - Document whose modal interactions should be observed.
 * @returns Cleanup that releases the shared observer reference.
 */
function observeMiaixzModalInteractions(ownerDocument: Document): () => void {
  let record = miaixzModalInteractionRecords.get(ownerDocument);
  if (record === undefined) {
    record = {
      references: 0,
      target: null,
      recorded: 0,
      handlePointerDown: (event) => {
        const activeRecord = miaixzModalInteractionRecords.get(ownerDocument);
        if (activeRecord === undefined) return;
        activeRecord.target = findMiaixzModalInteractionTarget(event.target);
        activeRecord.recorded = Date.now();
      },
      handleKeyDown: () => {
        const activeRecord = miaixzModalInteractionRecords.get(ownerDocument);
        if (activeRecord === undefined) return;
        activeRecord.target = null;
        activeRecord.recorded = 0;
      },
    };
    miaixzModalInteractionRecords.set(ownerDocument, record);
    ownerDocument.addEventListener("pointerdown", record.handlePointerDown, true);
    ownerDocument.addEventListener("keydown", record.handleKeyDown, true);
  }
  record.references += 1;

  let active = true;
  return () => {
    if (!active) return;
    active = false;
    const activeRecord = miaixzModalInteractionRecords.get(ownerDocument);
    if (activeRecord === undefined) return;
    activeRecord.references -= 1;
    if (activeRecord.references > 0) return;
    ownerDocument.removeEventListener("pointerdown", activeRecord.handlePointerDown, true);
    ownerDocument.removeEventListener("keydown", activeRecord.handleKeyDown, true);
    miaixzModalInteractionRecords.delete(ownerDocument);
  };
}

/**
 * Resolves the focus destination to restore when a native modal closes.
 *
 * @param ownerDocument - Document whose active and recent interaction targets should be inspected.
 * @returns Connected trigger target, current focus target, or null when neither is meaningful.
 */
function resolveMiaixzModalRestoreTarget(ownerDocument: Document): HTMLElement | null {
  const record = miaixzModalInteractionRecords.get(ownerDocument);
  if (
    record?.target !== null &&
    record?.target !== undefined &&
    record.target.isConnected &&
    Date.now() - record.recorded <= miaixzModalInteractionWindow
  ) {
    return record.target;
  }
  const activeElement = ownerDocument.activeElement;
  return isMiaixzFocusableReference(activeElement) &&
    activeElement !== ownerDocument.body &&
    activeElement !== ownerDocument.documentElement
    ? activeElement
    : null;
}

/**
 * Finds the nearest enabled interactive ancestor for one pointer event target.
 *
 * @param value - Pointer event target, which may be a nested icon or text node.
 * @returns Nearest connected focusable ancestor or null when no trigger exists.
 */
function findMiaixzModalInteractionTarget(value: unknown): HTMLElement | null {
  if (
    typeof value !== "object" ||
    value === null ||
    !("closest" in value) ||
    typeof value.closest !== "function"
  ) {
    return null;
  }
  const candidate = value.closest(miaixzModalTriggerSelector) as unknown;
  return isMiaixzFocusableReference(candidate) && candidate.isConnected ? candidate : null;
}
