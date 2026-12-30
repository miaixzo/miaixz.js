---
name: miaixz-view
description: Implement or review @miaixz/view file preview, format detection, local parsers, ZIP utilities, resource budgets, worker protocols and FileView lifecycle.
---

# Develop file preview

Read the [preview guide](../../../packages/view/README.md) and [public entries](../../../packages/view/package.json). Run commands from the repository root. Resolve `src/` and `tests/` paths under `packages/view/`.

Preserve local parsing and standalone CSS fallbacks. Keep hosted converters, CDN scripts and third-party runtime parsers out of the viewer.

## Locate the change

- Source acquisition, detection, budgets and viewer sessions live in `src/runtime/`. Trace `src/runtime/file-source.ts`, `src/runtime/detect-format.ts` and `src/runtime/viewer-controller.ts` as needed.
- Format drivers live in `src/formats/`. Shared parsing mechanisms belong in `src/codecs/`. Use the document, driver and error contracts in `src/shared/`.
- React controls and styles live in `src/shell/`. For spreadsheet worker messages, keep `src/runtime/spreadsheet-worker-client.ts`, `src/workers/protocol/` and `src/workers/spreadsheet-worker.ts` in sync. Exercise `tests/runtime/spreadsheet-worker-client.test.ts` after changing the protocol.

## Add or change a format

For an application-specific format, use the [custom registry](../../../packages/view/README.md#custom-formats). For a built-in format, follow the [registry generator](../../../.github/scripts/modules/view/codegen/generate-format-registry.mjs).

1. Compare `src/formats/pdf/`. Match the `format.json` ID to the directory name. Supply nonempty MIME and extension lists. Extensions are lowercase, omit the leading dot and must have one owner. Set `entry` to `./driver.ts` and export `formatDriver`. Distinguish `recognized` from `ready` and omit version fields.
2. Check filename, MIME, signature and container evidence together. Include ambiguous and misleading inputs in tests. Preserve lazy driver resolution and the caller's custom registry path.
3. After adding, removing or editing descriptors, run `npm run generate:formats -w @miaixz/view`. Review `src/autogen/format-registry.ts`. The audited support baseline in `src/autogen/formats.manifest.ts` is separate. Investigate matrix mismatches before changing that baseline.
4. Run `npm run generate:formats:check -w @miaixz/view` before a build, since building rewrites the registry. Run `npm run test:format-matrix -w @miaixz/view`. Exercise the driver with representative synthetic files and verify actual preview content.

## Protect the preview session

- Treat source bytes, filenames, metadata and embedded references as untrusted. Enforce limits while reading and decompressing. Charge the shared document budget across nested operations and yield during expensive loops.
- Preserve explicit credential handling and resource-provider policy. Prevent embedded scripts, macros and unsolicited external resource loads. Keep private paths, bytes, credentials and internal stacks out of public errors.
- Respect cancellation, release object URLs, streams and workers on replacement or disposal, and prevent stale requests from overwriting a newer preview. Test retry, rapid source changes and unmount.
- Keep the public strict ZIP utilities' explicit limits, error reasons and cancellation behavior separate from preview-specific policy. Test malformed archives, duplicate paths, bounds and integrity failures when changing ZIP handling.

## Verify

Run targeted tests such as `npm run test -w @miaixz/view -- tests/runtime/driver-smoke.test.ts`. Cover successful decoding, truncated or unsupported input and exhausted budgets. Run `npm run check -w @miaixz/view` for dependency, type, lint, coverage, format and package checks. Use `npm run test -w @miaixz/view -- tests/runtime tests/shell` for lifecycle, worker and control changes. Refresh stale Icons output before running `npm run test:browser -w @miaixz/view`. This command rebuilds View and selects only `*.visual.spec.ts` through the [Playwright configuration](../../../packages/view/playwright.config.ts). Check uncovered formats and interactions in the [preview demo](../../../examples/src/module/view/). Report partial format support and remaining limitations precisely.
