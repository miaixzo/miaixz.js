---
name: miaixz-sdk
description: Change or review @miaixz/sdk browser APIs, HTTP and file clients, sessions, grants, configuration, storage, events, host contracts, appearance state or localization.
---

# Develop the browser SDK

Start with the [public contract](../../../packages/sdk/README.md) and [export map](../../../packages/sdk/package.json). Run commands from the repository root. Resolve `src/` and `tests/` paths under `packages/sdk/`.

Keep the SDK ESM-only and free of third-party runtime dependencies. Allow consumers to instantiate each service independently. Updating a config store must leave client replacement and subscription cleanup under caller control.

## Locate the behavior

- For requests and files, trace `src/fabric/api/` and `src/fabric/files/` from the client through request execution, parsing and error mapping.
- For user state, inspect `src/access/session/` or `src/access/grants/`. For deployment configuration, storage or event delivery, follow the corresponding module in `src/runtime/`.
- For persisted appearance, use `src/display/`. UI owns DOM application. For messages, loaders and formatters, use `src/i18n/`.
- For JSON, collection or CSV helpers, compare the [data contracts](../../../packages/sdk/README.md#data-helpers) with the helpers re-exported from `src/shared/index.ts` through the package root. Keep internal helpers private.
- Follow the relevant public subpath and `src/index.ts`. Expose only the intended types and values. When changing the supported import surface, extend `tests/public-boundary.test-d.ts` and run `npm run typecheck -w @miaixz/sdk`.

## Preserve the affected contracts

### HTTP and authentication

1. Keep request paths relative to the configured service. Use separate service clients for different origins. Validate endpoint policy and sensitive headers after interceptor changes. Preserve redirect protection for credentials, context and CSRF.
2. Keep the default credential mode `same-origin`. When CSRF is required, mutating methods need a nonempty provider token. Caller-supplied headers cannot satisfy that requirement. Test safe methods separately.
3. Preserve transport semantics for JSON, text, binary and empty responses. Run response interceptors before the optional domain parser. HTTP failures stay failures even if the body indicates success.
4. Keep server detail mapping separate from status and retry policy. Test malformed responses, timeouts, cancellation and retry limits where relevant. Verify that telemetry omits secrets and payloads.

### State and events

- Sessions default to memory. Keep persistence explicit and check scope switches, migration and cleanup when changing stored data. Check that destroying a session releases its subscriptions.
- Evaluate grants against the supplied snapshot. Keep local events synchronous and cross-tab channels opt-in. Validate incoming event payloads and send only authentication status in session events.
- For locale changes, test application overrides, namespace isolation, fallback locale, missing keys and failed loads. Keep synchronization between managers explicit.

### Module manifests and the host bridge

Trace manifest validation in `src/runtime/contracts/` and transport behavior in `src/runtime/bridge/`. Check both the direct host and postMessage paths when changing shared lifecycle behavior. Exercise postMessage limits in `tests/runtime/bridge/post-message-bridge-limits.test.ts`.

Use `MIAIXZ_MODULE_PROTOCOL_VERSION` from `@miaixz/sdk/contracts` for manifests and bridge handshakes. Keep protocol compatibility, module version and host version range distinct. Verify that a package-only release still accepts the existing protocol and rejects incompatible identifiers.

Run `npm run test -w @miaixz/sdk -- tests/runtime/contracts/module-manifest.test.ts tests/runtime/bridge` for contract changes.

## Verify

Use `npm run test -w @miaixz/sdk -- tests/fabric/api` for an HTTP change, adjusting the filter to the affected directory. Cover both accepted and rejected inputs. Exercise `tests/core-services.integration.test.ts` when mechanisms interact.

Run `npm run check -w @miaixz/sdk` for package validation. For export or declaration changes, run `npm run build -w @miaixz/sdk` and check the affected consumer against the built public entry. Report any caller migration or persistence compatibility impact.
