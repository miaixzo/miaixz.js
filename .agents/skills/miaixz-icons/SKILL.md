---
name: miaixz-icons
description: Develop and review @miaixz/icons catalog entries, original UFO glyphs, variable fonts, React Icon themes and motion. Use for name and codepoint compatibility, generation, packaging and visual checks.
---

# Develop Miaixz icons

Read the [package guide](../../../packages/icons/README.md) and [export map](../../../packages/icons/package.json). Run commands from the repository root. Paths beginning with `src/` and `tests/` below belong to `packages/icons/`.

## Catalog and compatibility

1. Follow the shards listed in [icons.json](../../../packages/icons/src/assets/icons.json). Check synonyms, related categories and actual silhouettes, especially at 12 px. Compare a proposed addition with existing artwork before assigning a name. Keep search keywords in the example app.
2. Use original, project-owned artwork. Confirm provenance before reusing shapes or components. Flag uncertain ownership and exclude unresolved artwork from reuse.
3. Follow [schema.json](../../../packages/icons/src/assets/schema.json) for name, category, optical class, codepoint and RTL direction. Preserve published identities. Append new glyphs at the next legal codepoint through U+FFFFD in 256-codepoint shards. Sort the gallery independently. Never run the unpublished remapping tool on the released catalog.
4. Generation and compatibility checks require full Git history and local release tags. Use [releaseCatalogs](../../../.github/scripts/modules/icons/source.mjs) to verify earlier releases against `VERSION` and read their catalogs in memory. Report incomplete history and stop if required revisions are unavailable.
5. Review each same-codepoint rename against the original shape, meaning and direction. Reject missing or reassigned codepoints, direction changes and conflicting names. Resolve all approved historical spellings directly to the current canonical name. Count each glyph once. Themes and actions share its identity.

## Source ownership

Keep one canonical record per icon in the existing `src/assets/icons/*.json` shards. Derive every value that the catalog, masters or shared design rules can reproduce. Never move a duplicate inventory into another file, a per-name map or a generated source table.

| Input                                                                                     | Author here                                                                                                                                         | Derive elsewhere                                                                       |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `icons.json` and its shards                                                               | Categories and shard membership. Each production record needs identity, optical class, RTL, `action` and `motion`. Use `paint` only for exceptions. | Catalog projections, compatibility aliases, action indices and runtime lookup tables.  |
| [design.json](../../../packages/icons/src/assets/design.json)                             | Shared theme, lighting, gradient, timing, optical and sizing rules.                                                                                 | Per-instance colors, transforms, pixel alignment and compact travel.                   |
| [schema.json](../../../packages/icons/src/assets/schema.json)                             | Allowed record fields, types and constraints.                                                                                                       | Validate geometric references against actual master data during compilation.           |
| [Designspace and UFOs](../../../packages/icons/src/assets/fonts/miaixz-icons.designspace) | Original outlines, components and optical corrections.                                                                                              | Paths, bounds, holes, part order and indices, default pivots and interpolation deltas. |

Use a positive numeric `motion` only when the action has a direction in `design.json`. For other movements, author a gesture or a sequence of gestures on the same record. The [glyph compiler](../../../.github/scripts/modules/icons/codegen/compile-glyphs.mjs) resolves roles on the filled standard master and uses the same contour groups across all six masters.

## Glyphs and parts

- Follow the [designspace](../../../packages/icons/src/assets/fonts/miaixz-icons.designspace) and [design constraints](../../../packages/icons/src/assets/design.json). Keep outline and filled masters compatible at compact, standard and display sizes. Trace shared components before editing.
- Preserve the XML declaration and license header. Match glyph names, Unicode, advance widths, component order, contour topology, point order and winding across all six masters. Update each affected `glyphs/contents.plist` and `public.glyphOrder` in `lib.plist` when membership changes.
- Inspect optical bounds, stroke weight, counters and filled silhouettes at 12, 16, 20, 24, 32 and 40 px. Correct geometry in the masters. Avoid per-icon CSS offsets.
- Group holes with their enclosing shapes before assigning transient part indices. Verify that the resolved parts keep their meaning across all six masters. Fail on missing or ambiguous targets. Compare changed geometry with the previous revision and review moving features, negative space, pivots and color assignments.
- Use shared rules for foreground, translucent surfaces, inactive details and clipping. Preserve exceptional motion targets, timing or color regions only when geometry and shared rules cannot express the intended effect. Omit redundant overrides and empty fields. Avoid embedded paths, numeric part indices and copied defaults in the source records.
- Inspect the distinguishing features at 12 px. Check occlusion, highlights and contrast on light, dark and forced-color backgrounds.

## Generation and delivery

- Keep [icon tooling](../../../.github/scripts/modules/icons/) data-driven. Read the workspace, catalog, design limits and master layout at execution time. Never write published icon snapshots, alias lists, per-icon artwork, action tables or generated reports into `.github/`. Keep historical comparisons in memory. Do not duplicate the catalog elsewhere.
- Use the existing [mapping generator](../../../.github/scripts/modules/icons/codegen/generate-icons.mjs) for `src/values/icons.ts`, `metadata.ts` and `design.ts`. Derive compatibility aliases in the existing name mapping. Keep generated modules out of the source inputs. Check mode must leave the working tree unchanged.
- Use the existing [asset hook](../../../.github/scripts/modules/icons/hooks/package-assets.mjs) for package assets. Compile private glyph pages from the same contours, shared rules and canonical records. Compute page boundaries, action indices and dictionaries at build time. Only emit compiled assets under the package's `dist/`. Keep private data out of public metadata and verify the actual build outputs.
- Preserve the public root, `./catalog`, `./styles.css` and `./font.woff2` entries. Keep the catalog separate from the root import. Use a single WOFF2 with a CSS Unicode range covering all assignments. Consumers must work without Git, source files or private imports.

## React, themes and motion

- Preserve `Icon → Suspense → ResolvedIcon → readIcon` in [React](../../../packages/icons/src/react/index.tsx) and the [runtime](../../../packages/icons/src/runtime/font.ts). Keep one span root, its ref, default 16 px size and stable loading and failure placeholders. Share pending loads and resolve aliases before looking up resources.
- Keep ordinary font calls free of part requests and interaction listeners. Load extended parts through the same read lifecycle. Use `src/runtime/geometry.ts` for interpolation and `src/react/paint.tsx` for internal drawing. Avoid a second component API, catalog, loader or public vector entry.
- Check `outline`, `filled`, `duotone` and `layered` with explicit colors, semantic tones, scoped defaults and inherited color. Keep gradient and mask IDs unique per instance. Mirror only marked glyphs in RTL. Hide decorative content from assistive technology and give meaningful icons one accessible name without extra focus stops.
- Review which parts should move and which should remain stationary. Derive pivots and travel from the geometry in the 24-unit drawing space. Check real gaps using `resolveLayers` in `src/runtime/layers.ts`. Test compact poses and shared transforms. A reused gesture needs a visual and semantic justification for each icon.
- Keep trigger ownership in `src/react/motion.ts`. Respect explicit `active`, manual control, keyboard and pointer interaction, disabled controls and event cleanup. Preserve controlled end states with reduced motion, zero duration and `motion="none"`. Verify cancellation, reset and offscreen suspension of continuous motion.

## Verification by impact

After changing source records, masters or compilation rules, refresh any stale generated modules and run `npm run icons:build` before testing themes. The [theme tests](../../../packages/icons/tests/react/themes.test.tsx) load `dist/runtime/routes.js` and its glyph pages. The mapping generator alone does not rebuild those assets.

| Change                   | Checks from the repository root                                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalog or design inputs | Run `npm run icons:generate`, review the three generated modules and run `npm run icons:generate:check`. For name changes also run `npm run icons:consumers:check`.                   |
| Glyph artwork            | Run `npm run icons:refinement:scan`. Compare the modified glyphs with their neighbors and inspect their part assignments.                                                             |
| Runtime or React         | Run `npm run test -w @miaixz/icons -- tests/runtime/font.test.ts tests/react/icon.test.tsx`. Exercise SSR, shared requests, failure, explicit retry and name changes.                 |
| Themes or motion         | Run `npm run test -w @miaixz/icons -- tests/runtime/layers.test.ts tests/react/themes.test.tsx`. Inspect the gallery after rebuilding.                                                |
| Tooling or packaging     | Follow the [repository checks](../../../AGENTS.md). Inspect the public exports, allowed files and size budgets with `npm pack -w @miaixz/icons --dry-run --json` after a fresh build. |

For package acceptance, use the [locked font toolchain](../../../.github/scripts/modules/icons/fonts/font-toolchain.lock.txt). If needed, run `npm run font:toolchain:install` in an isolated Python environment. Run `npm run icons:build`, then `npm run check -w @miaixz/icons` and `npm run test:browser -w @miaixz/icons`.

For full font acceptance, run `npm run icons:visual:check` on stable build outputs. Keep source and font comparisons in memory across optical sizes, fill values, browser engines, pixel ratios and applicable RTL directions. Preserve thresholds. Do not rebuild or clean the package during the comparison.

Use the [example gallery](../../../examples/README.md#icon-gallery) at `/icons` to compare static and dynamic views. Open an affected name with a URL such as `/icons?icon=download&tab=dynamic#motion`. Check rest, travel, end and reset at 12 px first. Inspect weak movement, clipping, lost counters and occlusion. For requested frame-by-frame review, record the actual names and frames inspected separately from automated coverage.

Report changed names, compatibility results, checked variants, browser coverage, failures and outstanding reviews. For expansions include previous, added and final canonical counts, codepoint ranges and package sizes.
