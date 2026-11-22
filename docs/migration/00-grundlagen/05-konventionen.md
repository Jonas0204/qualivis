# Konventionen

## 1. Sprache

- Code, Bezeichner, Kommentare, Commit-Messages, Testnamen: **Englisch**.
- Plan-Dokumente, ADRs, Nutzer-Kommunikation: Deutsch.
- Keine Klarnamen von Personen in Repo-Dateien (Ausnahme: Autoren des Papers bei der Quellenangabe).

## 2. Formatierung und Lint (Biome)

- 4 Leerzeichen (YAML und Markdown 2, siehe `.editorconfig`; Nutzer, 09.11.2026), Zeilenlänge 100,
  einfache Anführungszeichen, Semikolons, Trailing Commas `es5`, Arrow-Parameter ohne Klammern wenn
  möglich (`arrowParentheses: "asNeeded"`) – wie die alte `.prettierrc` (`singleQuote`,
  `printWidth 100`), die aber mit 2 Leerzeichen einrückte.
- `packages/core/src/legacy/` wird nicht formatiert und behält die Einrückung des Altcodes.
- Vor jeder Übergabe: `pnpm format` dann `pnpm check`.
- `// biome-ignore` nur mit Begründung im selben Kommentar und nur, wenn die Regel im Einzelfall
  falsch liegt. Nie für Sicherheitsregeln.

## 3. TypeScript

- `strict: true` überall; neuer Code zusätzlich `noUncheckedIndexedAccess: true`,
  `exactOptionalPropertyTypes: false` (zu laut für Babel-Typen), `noImplicitOverride: true`.
- Ausnahme bis P08-S01: `packages/core` mit `noImplicitAny: false` (übernommener Altcode).
- Kein `any` in neuem Code; für unbekannte Daten `unknown` + Typprüfung.
- `import type` für reine Typimporte (Biome `useImportType`).
- **`type` statt `interface`** für alle Typdefinitionen (`type GraphNodeProps = { … }`; Erweiterung
  mit `&`). Erzwungen durch Biome `useConsistentTypeDefinitions` (Option `style: "type"`, automatisch
  behebbar). Ausnahme: übernommener Altcode in `packages/core/src/legacy/` und Fixtures.
- **Arrow-Funktionen statt Funktionsdeklarationen**, auch für React-Komponenten:
  `export const sortFiles = (files: readonly SourceFile[]): SourceFile[] => { … };`. Erzwungen durch
  Biome `nursery/useConsistentFunctionStyle` und `nursery/useReactFunctionComponentDefinition`
  (`arrowFunction`). Snippets mit `function` in Karten und Anhängen sinngemäß umsetzen. Ausnahmen:
  Altcode in `packages/core/src/legacy/`, Generatoren (`function*`), TS-Überladungen. In `.tsx`
  braucht ein generischer Arrow ein Komma: `<T,>(…) =>`. (Nutzer, 08.11.2026)
- Keine Enums; String-Unions (`type View = 'app' | 'component'`).
- Keine Default-Exports in neuem Code (Ausnahme: Konfigurationsdateien, die es verlangen).
- Versionen in `pnpm-workspace.yaml` (Catalog) immer **fest** (`1.2.3`, kein `^`/`~`).

## 4. Namensgebung und Dateien

| Art | Schema | Beispiel |
|---|---|---|
| React-Komponente | `PascalCase.tsx`, eine Komponente pro Datei | `Legend.tsx` |
| Hook | `useXxx.ts` | `useUrlState.ts` |
| Modul/Funktion | `camelCase.ts` | `nodeVisuals.ts` |
| CSS Module | `Komponente.module.css` | `Toolbar.module.css` |
| Test | im Ordner `__tests__` neben der Datei, `*.test.ts(x)` | `rules/__tests__/nodeVisuals.test.ts` |
| Golden-Test | `packages/core/test/golden/*.golden.test.ts` | `analysis.golden.test.ts` |
| Konstanten | `camelCase` Objekte, keine `SCREAMING_CASE` (wie Altsystem) | `graphSettings.nodeGap` |

Ordner der Altcode-Kopie (`packages/core/src/legacy/`) behalten die **alten Dateinamen**
(`traverseHelper.ts` usw.), damit Vergleiche mit `legacy/angular/` leichtfallen.

## 5. React-Regeln

- Nur Funktionskomponenten und Hooks. Keine Klassen. Ausnahmen: die Error-Boundary, die React nur
  als Klasse anbietet (eine einzige, in `app/ErrorBoundary.tsx`), und imperativer Code ohne React
  mit eigenem Lebenszyklus in `features/graph/scene/` (ADR-021).
- Props typisiert als `type XxxProps = { … }`. Wenige Props bleiben flach. Erst wenn es so viele
  werden, dass die Komponente unübersichtlich wird (Richtwert: um die zehn), oder wenn sie immer
  gemeinsam weitergereicht werden, zu einem Objekt bündeln. Keine harte Grenze. Unter `memo` bricht
  ein bei jedem Render neu gebautes Objekt den Vergleich, dort flache Props bevorzugen.
- Zustand: lokal mit `useState`/`useReducer`; geteilt über Jotai-Atome (`state/`). Kein Prop-Drilling
  über mehr als zwei Ebenen. Abgeleitete Werte als abgeleitete Atome oder `useMemo`, nicht per
  `useEffect` + `setState`.
- Atome immer auf Modulebene definieren, nie in der Render-Funktion: `useAtomValue(atom(get => …))`
  erzeugt bei jedem Render ein neues Atom. Code arbeitet immer innerhalb des `StateProvider`, nie mit
  dem globalen Jotai-Default-Store.
- Effekte (`useEffect`) nur für Synchronisation mit Externem (Layout-Engine, Events);
  jede Effekt-Funktion räumt auf.
- Keine Berechnung von Fachwerten in Komponenten – dafür `@qualivis/core` oder Hilfsfunktionen.
- Kein `dangerouslySetInnerHTML`. Links in Texten als Daten (`{ text, link }`) und JSX.
- Barrierefreiheit: Buttons sind `<button>`; Icon-Buttons haben `aria-label`; Schalter
  `role="switch"` mit `aria-checked`; Dialog = natives `<dialog>`.
- Basis-UI-Komponenten (Button, Feld, Auswahl, Schalter, Dialog, Menü, Tooltip …) kommen aus
  `common-components/` im Repo-Root, nicht aus einer UI-Bibliothek und nicht neu gebaut in
  `apps/web`. Fehlt ein Baustein, wird er dort ergänzt (Aufbau: `common-components/README.md`).

## 6. CSS

- Tokens aus `styles/tokens.css` verwenden (`var(--qv-primary)`), keine harten Farbwerte in
  Komponenten.
- Komponenten in `apps/web` bevorzugt mit Inline-Styles: `style={{ … }}` direkt am Element oder
  `CSSProperties`-Konstanten in derselben Datei, ohne Klassennamen und ohne eigene CSS-Datei.
  Zustände wie Hover oder Bildschirmbreite steuert TypeScript (State, `matchMedia`) statt `:hover`
  oder `@media`. Bestehende CSS Modules werden beim nächsten Anfassen der Komponente umgestellt.
- Das gilt auch für den Graph: Knoten, Preview-Kreise und Legende färben sich inline über die
  Tokens (`canvas/NodeShape.tsx`). Die Klassen des Altsystems müssen nicht mehr erhalten bleiben.
  In `graph.css` bleibt nur, was ohne React gezeichnet oder für viele Elemente auf einmal gesetzt
  wird (Graph-Fläche, Links).
- Erlaubt sind daneben CSS Modules und normales CSS (Vite kann CSS-Nesting nativ verarbeiten). Keine
  CSS-Bibliotheken: keine CSS-in-JS-Bibliothek, kein Tailwind, kein Präprozessor.
- Ausnahme `common-components/`: Jede Komponente liegt in einem eigenen Ordner mit einer normalen CSS-Datei gleichen Namens
  (`Button.tsx` importiert `./Button.css`), mit globalen Klassen `cc-…`. Tokens stehen in
  `common-components/theme.css`, in camelCase und ausgeschrieben, ohne Präfix (`--colorPrimary`,
  `--radiusSmall`). Farben stehen dort einmal als `light-dark(hell, dunkel)`; abgeleitete Töne
  entstehen per `color-mix()`.

## 7. Kommentare

- Kommentieren **warum**, nicht was. Jede übernommene Eigenheit des Altcodes (K1–K12) bekommt an der
  Stelle einen Kommentar `// Legacy quirk K3: ...`.
- Keine auskommentierten Codeblöcke (Altcode-Kommentare in `legacy/` bleiben, wie sie sind).

## 8. Commits (nur auf Anweisung des Nutzers)

- Format: `<type>(<scope>): <summary>` – `type` ∈ `feat, fix, refactor, test, docs, chore, build`,
  `scope` ∈ `core, web, cli, e2e, tools, repo, docs`. Beispiel: `feat(core): add analyzeProject`.
- Body: was und warum, Bezug auf den Schritt (`Plan: P03-S04`).
- **Keine** `Co-Authored-By`-Zeilen, keine Hinweise auf Claude, keine Session-Links.
- Autor/Committer und Push-Regeln stehen in der **lokalen** `CLAUDE.md` im Repo-Root (nicht
  versioniert, siehe `.gitignore`). Ist sie nicht vorhanden: vor dem Commit den Nutzer fragen.
- Ein Schritt = ein Commit. Ausnahmen: kleine Schritte dürfen zusammen in einen Commit (Body mit
  `Plan: Pnn-Syy, Pnn-Syz`; Nutzer, 09.11.2026), sehr große Schritte nach Absprache auf mehrere.
  Vor dem Commit prüft der Nutzer die uncommitteten Änderungen in seiner IDE (README R3).
- Branches: ein Branch pro Phase (`rewrite/pNN-<name>`) mit Abzweig von `rewrite/react`; am Ende der
  Phase ein Pull Request nach `rewrite/react`, den der Nutzer per Merge-Commit übernimmt (Details:
  README, „Branches und Pull Requests“). Review-Korrekturen als neue Commits, nie `--amend` oder
  Force-Push.
- PR-Titel `Pnn: <Phasentitel>`; Beschreibung mit erledigten Schritten, Prüfergebnissen,
  Abweichungen und offenen Punkten; ohne Claude-/KI-Hinweise.
