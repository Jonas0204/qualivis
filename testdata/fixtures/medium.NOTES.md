# Notes on the `medium` fixture

Generated test project (no external source, no license file): a smaller version of
[`large`](large.NOTES.md) for everyday work on graphs with several hundred nodes. It has the same
design system, layout and shared components, but only 12 of the 30 features, and feature
components render fewer design-system and shared components. One package, about 30,000 lines in
708 files. The legacy app was not run on it, so there are no goldens.

The files come from `tools/fixtures/generate-fixture.mjs` (preset `medium`) with a fixed seed. Do
not edit them by hand: change the generator, delete the folder and run

```
node tools/fixtures/generate-fixture.mjs medium
```

`tools/fixtures/generate-fixture.test.mjs` checks that the folder matches the generator byte for
byte.

## Structure

| Folder | Components | Content |
|---|---|---|
| `src/ui/<Name>/` | 106 | design system as in `large` |
| `src/layout/` | 24 | app shell, side bar, top bar, page header |
| `src/shared/components/`, `src/shared/base/` | 81 | shared components and the base classes `BasePage` and `BaseDialog` |
| `src/app/`, `src/App.tsx` | 7 | entry, routes with `React.lazy` for every page, error boundary (class) |
| `src/features/<feature>/` | 432 | 12 features with 24 to 46 components each: `dashboard`, `orders`, `products`, `customers`, `inventory`, `shipping`, `invoices`, `payments`, `users`, the older `suppliers` and `purchasing` (JavaScript, classes, Redux) and `files` (JSX) |

## Differences from `large`

- 650 instead of 1,500 components, 2,278 instead of 6,532 links (3.5 instead of 4.4 per
  component).
- Hubs are smaller: `Button` 166 incoming links, `Icon` 77, `Stack` 54.
- 41 links between related features; links to features outside the 12 are left out.
- Two cycles, one of three and one of five components.
- 567 TSX, 24 JSX and 59 JavaScript components; 5 inheritance links; 5 unexported helpers; three
  design-system components are used nowhere.

## Expected analysis

`analyzeProject` over the folder: 650 nodes (621 function and 29 class components) and 2,278 links
in the app graph, no console errors. It takes about 5 s in Node.
