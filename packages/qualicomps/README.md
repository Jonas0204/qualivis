# @qualivis/qualicomps

UI-Bausteine von Qualivis mit Hell- und Dunkelmodus und Showcase (`pnpm showcase`,
http://127.0.0.1:5174, `?mode=dark` wählt den Modus direkt). Nur React, native HTML-Elemente und
`@emotion/css`; keine UI-Bibliothek.

```tsx
import '@qualivis/qualicomps/theme.css'; // einmal, global
import { QualiField, QualiInput } from '@qualivis/qualicomps';

<QualiField label="App folder">{props => <QualiInput {...props} />}</QualiField>;
```

- Die Seite lädt die Material-Icons-Schrift. `QualiIcon` nimmt einen Namen; eigene SVG-Icons
  kommen aus einem `QualiIconProvider` darüber und gehen Material vor (mit Präfix, z. B. `graph_…`).
- Hell oder dunkel folgt dem System; `data-color-scheme="light"|"dark"` legt es für alles darin fest.
- `theme.css` setzt nur Grundwerte (Schrift, Farben, Radien, Höhen, Schatten), jede Farbe einmal als
  `light-dark()`. Abgeleitete Töne entstehen per `color-mix()`. Namen in camelCase ohne Präfix.

## Aufbau einer Komponente

- Ein Ordner pro Komponente: `components/QualiButton/QualiButton.tsx` und
  `QualiButton.styles.ts`, exportiert in `index.ts`. Geteilte Styles in `lib/`.
- Varianten sind Data-Attribute (`&[data-variant="outline"]`), Werte nur aus den Tokens. Private
  Variablen einer Komponente beginnen mit `--_`.
- Wird ein Element von außen per Selektor angesprochen, trägt es zusätzlich `qc-<name>`.
- `className` von außen wird mit `cx` angehängt und gewinnt.
- Verhalten von nativen Elementen: `<dialog>`, Popover-API, `<select>`, `<details>`, Inputs;
  Tastatur nach WAI-ARIA, wo der Browser es nicht übernimmt (Tabs, Menü).
