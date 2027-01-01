---
name: miaixz-ui
description: Build, change or review @miaixz/ui React components, layout primitives, interaction, accessibility, localized UI, design tokens, responsive CSS and theme presets.
---

# Develop the React design system

Use the [UI guide](../../../packages/ui/README.md) and [export map](../../../packages/ui/package.json). Run commands from the repository root. Resolve `src/` and `tests/` paths under `packages/ui/`.

## Component work

1. Find a sibling with the same interaction model under `src/components/`. For example, `src/components/button/` separates implementation, props, group context and the public barrel. Reuse existing helpers in `src/shared/` and `src/accessibility/` before introducing a new abstraction.
2. Define the public props and defaults. Preserve native attributes, ref behavior, event ordering and cancellation. For stateful controls, test controlled updates independently from uncontrolled initialization and user changes.
3. Check accessible names, keyboard navigation, visible focus, disabled and pending states. For overlays, exercise dismissal, focus containment where appropriate and focus restoration. Use the package locale mechanisms for user-facing defaults.
4. Keep styles in `src/styles/components/` using the existing `.miaixz-` namespace, state attributes and theme tokens. Check the component's own style entry and the aggregate `src/styles/components.css`. Keep icons on the public name API.
5. For new public components, trace the local barrel through `src/components/index.ts` and `src/index.ts`. For each public DOM entry, verify JS and types alongside its `/styles.css` export. Exercise both root and subpath imports in `tests/api.test-d.tsx` with `npm run typecheck -w @miaixz/ui`.
6. Keep the [example catalog](../../../examples/src/module/ui/catalog.jsx) in sync with the public components. Run `npm run test -w @miaixz/ui -- tests/dynamic-example.contract.test.ts` and inspect the [workbench](../../../examples/src/module/ui/ui-workbench.tsx) at `/ui`.

The layout component at `@miaixz/ui/view` belongs here. File preview belongs to [miaixz-view](../miaixz-view/SKILL.md).

## Theme and responsive changes

- The SDK appearance manager owns preferences. UI's `Theme` validates and applies them to the DOM. Use the public theme mechanism for scoped overrides and avoid an additional persistence path.
- Edit token sources in `src/design/` or definitions in `src/theme/`. For each [built-in preset](../../../packages/ui/src/theme/presets/), keep `preset.json` and the default export in `index.ts` consistent. The SDK default must remain the first built-in preset.
- Generators read compiled modules. Refresh stale SDK and Icons builds first. Compile changed UI sources with `npm exec -w @miaixz/ui -- tsc -p tsconfig.build.json`.
- Generate the preset manifest with `npm run theme:presets:generate -w @miaixz/ui` after changing a preset or when the compiled manifest is missing or stale. Run `npm run theme:generate -w @miaixz/ui` for theme or token changes. For `src/design/breakpoints.ts` changes, use `npm run responsive:generate -w @miaixz/ui`.
- Inspect generated changes, then run `npm run build -w @miaixz/ui` to verify generated CSS and copy styles into the package.

## Verify

Start with the relevant test directory, for example `npm run test -w @miaixz/ui -- tests/components/button`. Before `npm run check -w @miaixz/ui`, ensure current UI and Icons builds exist. The [CSS audit](../../../.github/scripts/modules/ui/quality/audit-ui-contracts.mjs) reads the outputs of both packages.

For DOM or interaction changes, run `npm run test:browser -w @miaixz/ui` with the affected browser tests. When running the control state audit, set `MIAIXZ_STATE_AUDIT_DIR` to an absolute temporary directory outside the repository to keep screenshots out of the test tree. Check narrow and wide layouts, light and dark themes, applicable densities and keyboard use. For style entry changes, verify both isolated imports and the full stylesheet. Report any visible changes and untested states.
