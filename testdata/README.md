# Test data

| Folder | Content |
|---|---|
| `fixtures/` | analysis input: test projects as they would be dropped into the app |
| `golden/` | reference output of the legacy build for each fixture ([golden/README.md](golden/README.md)) |

## Fixtures

| Fixture | Files | Content |
|---|---|---|
| `mini` | 8 | own test project covering the important detection cases: class component, inheritance from an own base class, `React.Component` as member, lifecycle incl. a deprecated method, `bind` alias, function in the constructor, arrow class property, pipe alias, getter (ignored), empty method, method without `this`, method returning JSX, function component in TSX with hooks and inner functions, arrow component with fragment, `connect()(X)`, function expression component, `React.lazy(() => import())`, default export variants, `*.test.js` (must be ignored) |
| `realworld` | 38 | `src/` of gothinkster/react-redux-realworld-example-app, MIT ([realworld.SOURCE.md](fixtures/realworld.SOURCE.md)) |
| `monorepo` | 26 | own test project with monorepo patterns: pnpm workspace with two apps and two libraries, tsconfig `paths` with `extends` and JSONC, imports via package names, `memo`/`forwardRef`, K12 neighbour files, tests in `__tests__/`, an unused component. No goldens: the legacy app cannot analyse monorepos ([monorepo.NOTES.md](fixtures/monorepo.NOTES.md)) |
| `large` | 1,640 | generated admin app with 1,500 components and 6,532 links: design system, layout, shared components and 30 features that use each other; TSX, JSX and older JavaScript with class components and Redux. For performance work on large graphs. No goldens ([large.NOTES.md](fixtures/large.NOTES.md)) |
| `medium` | 708 | smaller version of `large` from the same generator: 650 components and 2,278 links, 12 of the 30 features, fewer design-system and shared links per component. For everyday work on graphs with several hundred nodes. No goldens ([medium.NOTES.md](fixtures/medium.NOTES.md)) |

## Rules

- Fixture folders contain **only** analysis input. Licenses and notes go next to the folder
  (`<name>.LICENSE.md`, `<name>.SOURCE.md`), never inside it.
- Files stay byte-identical: line numbers feed into the metrics. `.gitattributes` disables line
  ending conversion for `testdata/**`; switch off editor auto-format here. Biome, TypeScript and
  Vitest ignore this folder.
- Nothing in a fixture is installed or executed.
