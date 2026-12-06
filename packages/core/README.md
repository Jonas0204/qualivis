# @qualivis/core

Framework-free analysis core of Qualivis: finds the React components of a project, builds the
component graphs and the app graph, computes the code metrics and the display rules. Runs in Node
and in the browser; no DOM, no React.

```ts
import { analyzeProject } from '@qualivis/core';

const { components, appGraph } = analyzeProject([
    { path: '/my-app/src/App.js', code: appSource },
    { path: '/my-app/src/Header.js', code: headerSource },
]);
```

- `analyzeProjectAsync(files, { onProgress })` returns the same, yields after every file and
  reports the progress in percent. Both throw on syntax errors.
- Paths are absolute and POSIX style (`/my-app/src/App.js`) on every operating system. Only `.js`,
  `.jsx`, `.ts` and `.tsx` files outside `node_modules`, `build` and `dist` are analysed; test
  files are skipped. The input order does not matter.
- Types of the result: `src/model/analysis.ts`; architecture: `docs/architektur.md`.

The package is private and not published.
