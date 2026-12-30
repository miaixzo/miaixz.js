# Working in miaixz.js

Run commands from the repository root. Resolve Markdown links relative to the file that contains them. In package skills, interpret `src/` and `tests/` paths relative to the named package.

## Choose a package skill

Read the skill for each affected package, including changes to its tests or any associated [module scripts](.github/scripts/modules/). Using an existing icon in a button needs the UI skill. Drawing a new glyph for it also needs Icons. For shared tooling, follow the root checks and the affected package contracts.

Write `AGENTS.md`, skill descriptions, instructions and supporting references in English. Keep shared rules here and task-specific procedures in the owning skill.

| Task                                                                                                      | Skill                                                |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Icon catalog, glyph artwork, variable font, SVG rendering or motion                                       | [miaixz-icons](.agents/skills/miaixz-icons/SKILL.md) |
| HTTP, file transfers, sessions, grants, config, events, storage, appearance state, i18n or host contracts | [miaixz-sdk](.agents/skills/miaixz-sdk/SKILL.md)     |
| React controls, page layout, DOM themes, design tokens or accessibility                                   | [miaixz-ui](.agents/skills/miaixz-ui/SKILL.md)       |
| File detection, parsing, preview, ZIP utilities, resource limits or workers                               | [miaixz-view](.agents/skills/miaixz-view/SKILL.md)   |

## Examples and releases

- Follow the [example app guide](examples/README.md). Keep routes in [app](examples/src/app/), package demos in [module](examples/src/module/) and shared providers and navigation in [shared](examples/src/shared/). Check the affected package's example contract test. After building the packages, use `npm run dev --prefix examples` for local review and `npm run check:projects` for type checking and production builds.
- For a requested version change, use `npm run version:set -- <version>` and review the resulting manifests, lockfiles and generated exports. Run `npm run release:verify` to check [release metadata](.github/scripts/release/check-release-metadata.mjs).
- For publication or recovery, follow the [release process](README.md#release-process) and [registry workflow](.github/workflows/npm-registry.yml). The tag must match `VERSION` exactly. Verify that the [build workflow](.github/workflows/build-project.yml) succeeded on a push to `main` at the tagged commit. The registry workflow verifies the checksums of that run's tarballs before publishing.

## Workspace boundaries

- The root [package.json](package.json) registers packages in `workspaces`. Use the inventory and dependency ordering in [.github/scripts/miaixz.mjs](.github/scripts/miaixz.mjs) when extending repository tooling.
- Check `engines` for the Node.js minimum and use the npm version pinned in `packageManager`. Match the relevant workflow when reproducing CI. Run `npm run install:all` when the dependency graphs need installation. Reuse working installations.
- The root and [examples](examples/README.md) are private. The example app has its own lockfile and consumes the packages through local `file:` dependencies.
- Check the target package's runtime constraints before adding dependencies. Update each affected npm lockfile with the pinned npm version and run `npm run lockfile:check`.

Keep internal dependencies within these boundaries across manifests, imports, declarations, stylesheets and published files.

| Package         | Allowed internal dependencies     |
| --------------- | --------------------------------- |
| `@miaixz/sdk`   | None                              |
| `@miaixz/icons` | None                              |
| `@miaixz/ui`    | `@miaixz/sdk` and `@miaixz/icons` |
| `@miaixz/view`  | `@miaixz/icons`                   |

Use public `exports` for all cross-package and application imports. Keep private `src` and `dist` paths inside their owning package. Follow the surrounding ESM convention for relative imports, including `.js` specifiers in package TypeScript files.

## Editing conventions

- Check staged, unstaged and untracked changes in the affected paths. Preserve user edits. Inspect the scope of generators and formatters before running them and review their output afterward.
- Follow the module's directory layout, naming and error model. Check defaults, return types, event timing and compatibility before changing a public API. Explain any required migration.
- Validate external inputs at runtime and narrow types at the boundary. Keep browser packages safe to import during server rendering by deferring access to browser globals.
- Prefer native semantics, shared interaction primitives and public theme variables in React. Leave business policy, deployment addresses and service composition to applications.
- Follow [prettier.config.js](prettier.config.js) and the package lint configuration. Preserve the repository Apache 2.0 header where required. Use English module descriptions and JSDoc for public contracts and non-obvious constraints.
- Change the generator or its inputs and regenerate affected outputs. Avoid hand edits to `dist/` and generated version constants. Use [VERSION](VERSION) for the shared package release. Preserve independently versioned compatibility identifiers such as the SDK module protocol during routine version bumps.
- Update the affected package's `README.md` and `README_CN.md` together when public usage changes. For export changes, also check the English README's Public entries table, declaration tests and consumer examples.
- Follow [SECURITY.md](SECURITY.md). Use synthetic or redacted examples, fixtures and diagnostics. Keep credentials, request bodies and private documents out of logs and reports.

## Verification

For code changes, start with a test that exercises the affected behavior. Put package tests in `tests/` with subdirectories mirroring `src/`. Reuse existing fixtures and test utilities. Choose checks by impact. A broader check that already covers a step can replace that step.

| Scope                                    | Checks                                                                                                                                                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Markdown only                            | Run `node_modules/.bin/prettier --check` with the edited paths. Verify relative links, heading anchors and file paths. Check each npm command against the manifest selected by its workspace or prefix. |
| One package                              | Build stale dependencies first. Follow the package skill for focused tests and package checks.                                                                                                          |
| Shared automation                        | `npm run lint:scripts` for scripts, `npm run scripts:names:check` for script names and `npm run plan:check` for project contracts                                                                       |
| Headers, comments or test layout         | `npm run comments:check` and `npm run tests:layout:check`                                                                                                                                               |
| Package boundaries, exports or artifacts | `npm run lint:boundaries` and `npm run plan:check`, then `npm run build` before `npm run check:package`                                                                                                 |
| Integration and examples                 | `npm run build` followed by the relevant `npm run check:browser` or `npm run check:projects`                                                                                                            |
| Full repository validation               | `npm run check` runs the build, static, standalone project, browser, package and clean-tree checks.                                                                                                     |

For CI parity, run `npm run audit:dependencies` separately. For full font validation, follow the [icon visual workflow](.github/workflows/icon-visual.yml) or run `npm run icons:visual:check` after the build. Neither check runs as part of `npm run check`.

The final `npm run check:clean` inspects the entire Git working tree, including untracked files. Distinguish pre-existing edits and intended changes from unexpected side effects. Never discard, stage or commit changes just to satisfy this check.

Report the behavior changed, checks actually run, failures and remaining gaps. Keep commits, pushes, tags and publication within the user's authorization.
