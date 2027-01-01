# Miaixz examples

This directory contains one Next.js application for all package guides. Each package keeps its
own implementation under `src/module`, while routes and shared runtime providers stay in
`src/app` and `src/shared`.

```text
src/
├── app/                Routes for /ui, /icons, /sdk, and /view
├── module/
│   ├── icons/          Static and animated icon catalog, SVG comparison and font controls
│   ├── sdk/            HTTP, config, session, grants, appearance, i18n, and event demo
│   ├── ui/             Component workbench and complete public catalog
│   └── view/           Image, Office, and local-file previews
└── shared/             Application shell, guide primitives, and providers
```

Install and run from this directory:

```bash
npm ci --package-lock=true --ignore-scripts --legacy-peer-deps
npm run dev
```

Open `http://localhost:3000`. The application uses the four local packages through `file:`
dependencies, so build the workspace packages first when their output is stale.

## Icon gallery

Open [the catalog](http://localhost:3000/icons) or [the motion tab](http://localhost:3000/icons?tab=dynamic).
Press `/` to search. Switching tabs preserves the results, page, size, color and style.
Animated icons play once when they enter the viewport and respond to hover and keyboard focus.
The gallery respects reduced motion. Open an icon to compare styles, inspect the font, copy React
code or save a static SVG. The [download example](http://localhost:3000/icons?icon=download#motion)
opens directly in the inspector. Press Escape to return to the grid.
