# Notes on the `large` fixture

Generated test project (no external source, no license file) for performance work on large graphs
(P08). It is the admin app of an online shop as it grows over years: one package, about 75,000
lines in 1,640 files. The legacy app was not run on it, so there are no goldens.

The files come from `tools/fixtures/generate-fixture.mjs` (preset `large`) with a fixed seed. Do
not edit them by hand: change the generator, delete the folder and run

```
node tools/fixtures/generate-fixture.mjs large
```

`tools/fixtures/generate-fixture.test.mjs` checks that the folder matches the generator byte for
byte.

## Structure

| Folder | Components | Content |
|---|---|---|
| `src/ui/<Name>/` | 106 | design system in levels (primitives, controls, composites); a component renders lower levels only; `memo`, `forwardRef` |
| `src/layout/` | 24 | app shell, side bar, top bar, page header |
| `src/shared/components/`, `src/shared/base/` | 81 | components used by many features; two base classes `BasePage` and `BaseDialog` |
| `src/app/`, `src/App.tsx` | 7 | entry, routes with `React.lazy` for every page, error boundary (class) |
| `src/features/<feature>/` | 1,282 | 30 features with 24 to 56 components each, in `pages/`, `components/`, `components/cells/`, `forms/`, `dialogs/`; besides them `api`, `hooks/`, `types.ts`, `constants`, `reducer` and tests in `__tests__/` |

## What makes it realistic

- **Levels in a feature:** pages render sections (table, form, timeline), those render widgets
  (rows, cards, dialogs), those render small parts (badges, cells). Each component renders 1 to 5
  components of its own feature.
- **Hubs:** the design system is used everywhere, the most used parts by far the most (`Button`
  530 incoming links, `Icon` 191, `Text` 154, `UserAvatar` 123).
- **Across features:** 129 links from one feature to a related one, e.g. orders show customer
  cards and shipment status badges.
- **Cycles:** three, each of three components (e.g. an item that shows its list again).
- **Mixed code:** 1,240 TSX, 74 JSX and 186 JavaScript components; four older features
  (`suppliers`, `purchasing`, `reports`, `audit`) use class components with Redux `connect`,
  lifecycle methods (also the deprecated `componentWillReceiveProps`) and inheritance from the base
  classes (10 inheritance links).
- **Sizes:** inner functions per component from 0 to 20 (2.7 on average), up to 285 lines.
- Six small components are unexported helpers in the file of the only component that uses them;
  three design-system components are used nowhere.

## Expected analysis

`analyzeProject` over the folder as `/large/<path>`: 1,500 nodes (1,428 function and 72 class
components) and 6,532 links in the app graph, no console errors. It takes about 30 s in Node.
