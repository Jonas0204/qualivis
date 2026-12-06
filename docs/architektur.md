# Architektur

## Pakete und Grenzen

```
apps/web (@qualivis/web)   React 19, Vite 8, Jotai 3
  ├─ @qualivis/core        Analyse und Darstellungsregeln, TypeScript ohne DOM und React
  └─ @qualivis/qualicomps  UI-Bausteine, React und @emotion/css, ohne Fachbegriffe
```

- `core` importiert nie aus `apps/`, nie React, nie DOM-APIs. Sein `tsconfig` hat `lib` ohne
  `dom`, und pnpm legt nur deklarierte Pakete an: Verstöße sind Typ- bzw. Auflösungsfehler.
- `apps/web` importiert nur die Paket-Einstiege (`@qualivis/core`, `@qualivis/qualicomps`).
  `exports` der Pakete gibt nichts anderes frei; knip meldet ungenutzte Exporte des Kerns.
  Ausnahme: `@qualivis/core/testing` (Fixtures, Test-Units) nur für die Tests der App.
- In `apps/web` dürfen Features einander nutzen, aber ohne Zyklen. Was mehrere Features ohne
  fachliche Zuordnung brauchen, liegt in `lib/`.

## Analyse-Ergebnis

`analyzeProject(files)` (oder `analyzeProjectAsync` mit Fortschritt) liefert ein
`AnalysisResult` (`packages/core/src/model/analysis.ts`):

- `components`: Map von `"<pfad>#<Name>"` auf `Component` mit Datei, Name, `unit` und dem
  Komponenten-Graphen (`graph`, fehlt nur bei einer `connect()`-Komponente).
- `appGraph`: Komponenten und ihre Beziehungen (Komposition, Vererbung); leer bei einem Projekt
  mit nur einer Komponente.
- Knoten sind `Unit`s: `ComponentUnit` oder `FunctionUnit` mit flachen `Metrics` (`loc`,
  `cyclomatic`, `halsteadDifficulty` …). Die Funktions-Units sind in allen Graphen dieselben
  Objekte; eine Komponente hat im App-Graphen und in ihrem Komponenten-Graphen je eine eigene Unit.

Intern läuft Babel (Parsen, `traverse*`) und typhonjs-escomplex (Metriken). Die escomplex-Daten
werden einmal in `buildResult` auf `Metrics` abgebildet und nicht an die App weitergegeben;
Projektmetriken stehen nur im Snapshot `report.json`. Zwei escomplex-Pakete sind gepatcht
(`patches/`, zugeordnet in `pnpm-workspace.yaml`): Absturz bei unbekannten AST-Knoten und
dynamisches `require` im Plugin-Manager. Einen Patch ändern: `pnpm patch` / `pnpm patch-commit`,
nur nach Nachfrage.

Darstellungsregeln sind reine Funktionen in `core/src/rules/` (Knotengröße, Icons, Schwellen,
Cluster, Vorschaukreise). `buildViewModel` macht aus einem Graphen `VisualNode`s: eine Referenz
auf die Unit plus Position, Größe, Icons und Cluster.

## Graph-Ansicht: imperative Szene

- `GraphScene` (`apps/web/src/features/graph/scene/`, ohne React) besitzt Kamera, Layout-Lauf,
  Writer, Label-Messung, Ziehen und Ereignisse. React rendert die Struktur und liest Szenenwerte
  per `useSyncExternalStore`, nur wo sie angezeigt werden.
- Was sich pro Frame ändert (Positionen, Kamera, Fading), schreiben Writer direkt ins DOM, nur bei
  Änderung. Deshalb bleiben diese Werte Inline-Styles.
- Ein Lauf ist `scene.startRun(shown)` bis `stop`. Modellwechsel sind ein Reducer
  (`model/graphModel.ts`). Ereignisse per Delegation an der Knoten-Ebene; der Index-Vertrag
  (`children[i]` ↔ `nodes[i]`) steht nur in `scene/sceneIndex.ts`.
- Neue Layout-Verfahren ändern nur `layout/` (Naht `LayoutEngine`); große Graphen rechnet ein
  Worker.
- Der React Compiler übersetzt jede Komponente und jeden Hook (`test/reactCompiler.test.ts`);
  `memo` nur als Listengrenze (`GraphNode`, flache Props).

## Zustand (Jotai)

- `main.tsx` gibt der App einen eigenen Store (`Provider`). Aktionen mit mehreren Schritten sind
  Funktionen mit dem Store als Parameter (`runAnalysis(project, appDir, store)`) oder
  Schreib-Atome.
- Die Komponenten-Ansicht steht nur in der URL: `componentIdAtom` liest `?id=` und schreibt per
  `pushState`; Zurück und Vor im Browser wechseln die Ansicht. `viewGraphAtom` leitet daraus den
  gezeigten Graphen ab. Das Ergebnis wird nicht gespeichert: Nach einem Reload ist ein erneuter
  Upload nötig.
- Die Auswahl hält Unit-Referenzen und die Ansicht, in der gewählt wurde. In einer
  Komponenten-Ansicht ohne eigene Auswahl gelten die Komponenten ihrer Datei als gewählt.

## Styling

- Tokens: `packages/qualicomps/theme.css` (Basis, camelCase, `light-dark()`), App-Farben in
  `apps/web/src/styles/tokens.css`. Beide sind globale CSS-Dateien, wie Reset und Schrift.
- Komponenten-Styles mit `@emotion/css` (Regeln in `AGENTS.md`). Klassen, die andere Selektoren
  ansprechen, tragen zusätzlich einen festen Namen (`qc-icon`, `qc-button`, `qv-graph`), weil eine
  Emotion-Klasse in einem anderen `css`-Aufruf ihre Styles einsetzt statt ihres Namens.

## Risiken und offene Fragen

- Babel 7 bekommt Sicherheitsupdates bis Juni 2027; Babel 8 hängt mit einem eigenen Ersatz für
  escomplex zusammen.
- escomplex bricht bei neuerer Syntax ab (z. B. JSX, `as` oder `?.` im Schleifenkopf, Spread in
  Parameter-Defaults), und damit die ganze Analyse.
- Offen: Repo privat machen (es ist ein Fork); Barrel-Dateien und `exports` der Pakete auflösen;
  Bibliothekskomponenten anders darstellen; Testdateien mit Suffix `Test` erkennen.
