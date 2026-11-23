# Code-Review Qualivis

**Datum:** 2026-11-22 · **Geprüfter Stand:** Branch `rewrite/react`, HEAD `bfc6c038e9171987c05d148b981c63e89ff5f49d`

**Geprüft:** der gesamte Quellcode und die Tests unter `packages/core` (auch `src/legacy/`), `apps/web`, `common-components` und `tools`, außerdem Konfiguration, CI-Workflows, die zentralen Plan-Dokumente und die letzten 15 Commits. `testdata/`, `legacy/`, Lockfile und Build-Ausgaben wurden nicht angesehen.

**Ausgeführt (nur lesend):**
- `vitest run`: 83 Testdateien grün, 1 übersprungen (die Opt-in-Datei `GraphCanvas.golden.test.tsx`). 643 Tests grün, 26 übersprungen. Laufzeit 16,7 s, davon 98 s kumulierte jsdom-Startzeit.
- `knip`: schlägt mit 2 Befunden fehl (1 ungenutzte Datei, 1 ungenutzter Export).
- **Nicht ausgeführt:** Lint und Typprüfung. `tsc -b` schreibt Build-Infos.
- Hinweis: Der Testlauf schreibt nach `.cache/golden-actual/`. Das Verzeichnis ist per `.gitignore` ausgeschlossen.

**Nachgeprüft:** Stichproben am Code bestätigen P1, B1, B3, B6, E2, E3 und T2:
- `setTimeout(0)` je Datei.
- Kein Lauf-Zähler.
- `id!.name` und `findParent(…)!` in `legacy/traverse.ts`.
- `fitTransform` prüft nur `bounds`, nicht `viewport`.
- `icons/Icon.tsx` und beide CSS-Dateien werden nirgends importiert.
- `knip` fehlt in `check`.

Befunde mit dem Vermerk „Vermutung, prüfen“ sind nicht gemessen bzw. nicht gegen das Altsystem geprüft.

---

## Stand der Umsetzung (22.11.2026, nach dem Review)

Uncommittet im Arbeitsverzeichnis. `pnpm check` ist vollständig grün, einschließlich `knip` (649 Tests, 6 davon neu).

**Umgesetzt:**

| ID | Änderung |
|---|---|
| P1 | `analyzeProjectAsync` gibt vor der ersten Datei und danach höchstens alle 16 ms ab, per `MessageChannel` statt `setTimeout(0)`. Der Fortschritt wird weiter nach jeder Datei gemeldet. Gemessen in Node auf demselben Rechner: `medium` 24,0 s → 4,2 s, `large` 78 s → 33 s. Die asynchrone Analyse ist damit so schnell wie die synchrone (4,5 s bzw. 30 s). Das `setTimeout` stammte aus dem Altsystem (`data.service.ts:51,224`), damit der Fortschrittsbalken gezeichnet wird. |
| B1 | Eine neue Analyse bricht die laufende ab (`signal` in `AnalyzeAsyncOptions`; Abbruch an der nächsten Datei). Fortschritt, Ergebnis und Fehler der alten Analyse werden verworfen. Zwei Tests in `runAnalysis.test.ts`, einer im Kern; im Browser mit zwei schnell nacheinander gestarteten Analysen geprüft. |
| B3 | Nur geprüft, nicht geändert (R5): Der Absturz ist bestätigt für `export default function () {}`, `export default memo(() => …)`, `export default memo(function Card() {…})` und `export default forwardRef((p, ref) => …)`. Kein Absturz bei `const Card = memo(…); export default Card` und `export default memo(Card)`. |
| B4 | Lädt der Layout-Worker nicht, endet das Layout an den Startpositionen (Zoom to fit, kein Stop-Knopf), und der Fehler steht in der Konsole. Kein Rückfall auf den Haupt-Thread. |
| B6 | `fitTransform` gibt bei einem Viewport ohne Breite oder Höhe `undefined` zurück. |
| A3 | Neues `analysisResultAtom`; `viewGraphAtom` hängt nur noch am Ergebnis. |
| E1, E2, E3 | Gelöscht nach Freigabe: `umbau/graph-view.md`, `apps/web/src/features/graph/icons/Icon.tsx`, `apps/web/src/app/App.module.css`, `apps/web/src/features/graph/Legend.module.css`. Kein Verweis mehr im Repo. |
| E4 (Teil) | `previewClassName` ist nicht mehr exportiert (knip). `className` bleibt bis T1. |
| E5 | V1–V6 als Tabelle in `02-analyse-kern.md` §6 und in der Abkürzungstabelle von `AGENTS.md`. Die Verweise auf §8, §11–§13, „visual rules“ und „style reference“ sind durch Altcode-Zeilen ersetzt oder entfernt; die zwei Kopfkommentare in `CodeQualityPanel.module.css` sind zu einem zusammengefasst. |
| E7 (Teil) | `RunningDrag` ist durch eine Abbruch-Funktion ersetzt, das doppelte `runningStore` in `GraphScene` ist entfernt. Kamera-Listener unverändert (der Umbau hätte die Reihenfolge in den Tests verschoben). |
| E8 | `graphLinkPaths` aus `qualivis.info()` entfernt. |
| E9 | Eintrag bleibt, mit Kommentar als bewusste Vorsorge. |
| T2 | `pnpm check` = lint, typecheck, knip, test; `AGENTS.md` und `README.md` nachgezogen. |
| V7 | `MetricList`: Import aus `'jotai'`, `useMemo` entfernt (ADR-020). |

**Offen, wartet auf Entscheidung:**
- B3: Ausnahme von R5 für `legacy/traverse.ts` (Komponente ohne Namen überspringen bzw. `default` nennen) samt Eintrag in ADR-011.
- B2, E10, B5, B7: brauchen eine Paritätsentscheidung.

**Neu aufgefallen:**
- Auch ohne die Pausen braucht der Kern für `large` (1.638 Dateien) rund 30 s. Die nächsten Hebel sind P4 und P5; dafür zuerst ein Profil erstellen.
- Wählt man schnell nacheinander zwei Ordner, gewinnt die Analyse, die zuletzt *startet*. Das muss nicht der zuletzt gewählte Ordner sein, denn das Einlesen der Dateien läuft vorher und kann unterschiedlich lange dauern. Das ist praktisch kaum erreichbar.

---

## Kurzfazit

Die Codebasis ist in einem guten, sehr bewusst gepflegten Zustand.
- **Kern:** Er ist sauber vom DOM getrennt. Die Paritätsprüfungen G1, G2 und G4 laufen in jedem `pnpm check` mit.
- **Graph:** Die neue imperative `GraphScene` (ADR-021) trennt React-Struktur und Frame-Arbeit klar. Ziehen, Kamera, Fading, Labels und Layout sind einzeln ohne React testbar.
- **Große Graphen:** Die Performance-Maßnahmen sind durchdacht (Worker ab 300 Knoten, gebündelte Link-Pfade, Writer schreiben nur Änderungen, Sichtbereich-Culling).

Die größten Hebel liegen außerhalb des Graph-Codes:
- **Analyse wartet unnötig:** Sie gibt nach jeder Datei per `setTimeout(0)` ab. Browser bremsen verschachtelte Timer auf 4 ms. Bei 1.500 Dateien sind das grob 12 s Leerlauf (Vermutung, messen).
- **Absturz bei üblichem React-Muster:** Ein im Altcode übernommener Fehler bricht die ganze Analyse bei `export default memo(() => …)` oder anonymen Default-Funktionskomponenten ab (Vermutung, prüfen; berührt R5).
- **Race-Condition:** Zwei Analysen können sich überholen.
- **Paritätsschutz des Graph-Markups geschwächt:** Der Vergleich gegen das Alt-DOM ist seit `6ee0bdf` nur noch opt-in und „erwartet rot“. Die Farbzuordnung der Knoten prüft also kein Test mehr gegen das Altsystem.

Entfernbar ist vor allem Doku- und Zwischenstand-Ballast:
- `umbau/graph-view.md` (1.014 Zeilen), laut eigener Aussage nach der Umsetzung zu löschen.
- Verweise auf gelöschte Doku (V1–V6, „visual rules §n“, „style reference“).
- Eine ungenutzte Icon-Komponente, zwei ungenutzte CSS-Dateien, die Klassen-Reste in `previewGeometry`.

Die Architektur selbst sollte man nicht umbauen, nur an einigen Stellen verdichten: `LayoutSession` in `LayoutRun`, Kamera-Listener, Alias für `common-components`, gemeinsame Vite/Vitest-Konfiguration.

## Top 10 der wirkungsvollsten Maßnahmen

| # | ID | Maßnahme | Aufwand | Wirkung |
|---|---|---|---|---|
| 1 | P1 | Analyse nicht nach jeder Datei per `setTimeout(0)` abgeben, sondern nach Zeitbudget oder per `MessageChannel` | S | Analyse großer Projekte bis zu mehrere Sekunden schneller (messen) |
| 2 | B3 | Absturz bei `export default memo(() => …)` / anonymer Default-Funktion klären (Mini-Fixture, Paritätsentscheidung) | S–M | Echte Projekte scheitern nicht mehr an einem gängigen Muster |
| 3 | B1 | Laufende Analyse kennzeichnen (Run-ID) und veraltete Ergebnisse und Fortschritte verwerfen | S | Kein falsches Ergebnis nach schnellem Neustart |
| 4 | T1 | Alt-DOM-Golden auf semantische Merkmale umstellen und zurück in `pnpm check`; danach `previewClassName` entfernen | M | Visuelle Parität wieder automatisch geschützt |
| 5 | E1/E5 | `umbau/graph-view.md` löschen, tote Doku-Verweise (V1–V6, §11–§13, „style reference“) bereinigen | S | −1.014 Zeilen, keine toten Verweise |
| 6 | T2 | `knip` in `pnpm check` bzw. CI aufnehmen und die 3 Befunde beheben | S | Toter Code fällt sofort auf |
| 7 | P3 | `buildViewModel`: keine JSON-Tiefenkopie samt Reports, nur Layout-Felder kopieren (durch G2 abgesichert) | S–M | Weniger Arbeit bei jedem Ansichtswechsel, Metrikwechsel und Entfernen |
| 8 | B4/B6 | Worker-Ladefehler auf Haupt-Thread zurückfallen lassen; `fitTransform` bei Viewport 0 abbrechen | S | Kein leerer bzw. unsichtbarer Graph in Randfällen |
| 9 | V1/V2 | Pfad-Alias für `common-components`; gemeinsame Plugin-Konfiguration für `vite.config.ts` und `vitest.config.ts` | S | Weniger Rauschen, keine Konfig-Drift |
| 10 | T3 | Vitest: jsdom nicht 49× neu aufbauen (`pool: 'vmThreads'` oder `isolate: false` prüfen) | S | `pnpm check` spürbar schneller |

---

## 1. Datenfluss von Start bis Ende

```
main.tsx ─► StateProvider (eigener Jotai-Store) ─► App
   App: useUrlState (URL ⇄ componentIdAtom), useDebugConsole (window.qualivis)
   viewModeAtom: 'upload' → UploadView │ 'graph' → GraphPage (+ Progress-Balken)

(1) Eingabe
   UploadView › UploadCard
     ├─ <input webkitdirectory> → readInputFiles          (upload/readInputFiles.ts)
     └─ Drop → useFileDrop → readDroppedFiles             (upload/readDroppedFiles.ts, readEntries bis leer: A7)
   → uploadFileFilter / toProjectFiles                     (upload/toProjectFiles.ts; Kern: isComponentFile,
                                                            isConfigFile, isExcludedFolder, findPythonFolders)
   → ProjectFiles { sources, configs }
   → findAppCandidates (Kern) ≥ 2 → ProjectChoice → appDir

(2) Analyse                                                features/analysis/runAnalysis.ts
   analysisAtom{running}, viewMode='graph', componentId=undefined
   ├─ ohne appDir: analyzeProjectAsync(sources)
   └─ mit appDir:  analyzeWorkspaceAsync               (workspace/analyzeWorkspace.ts)
         createImportResolver → selectAppFiles(scanImports) → rewriteImports → analyzeProjectAsync
   pipeline (analysis/analyzeProject.ts:62):
     sortFiles → isComponentFile → parse + stripTypeWrappers → analyzeModules (escomplex, ein Block)
     → traverse je Datei (legacy/) → filterFileMap → attachReports → generateAppGraph (legacy/)
   → analysisAtom{done, result: {fileMap, appGraph, report}}

(3) Auswahl des Graphen
   viewGraphAtom = selectViewGraph(result, componentIdAtom) → { graph, view }   (state/)

(4) Modell                                                 graph/model/useGraphModel.ts, graphModel.ts
   Reducer 'show' | 'remove' | 'sizeBy' | 'clear' (Dispatch während des Renders)
   buildViewModel (Kern: JSON-Kopie, computeNodeVisual, Links auflösen, jLouvain-Cluster, reactConstraints)
   + withoutNodes (G5) + restoreView(SavedViews: WeakMap<Graph>, A22) → Shown

(5) Szene und Layout                                       graph/scene/*
   useGraphScene: GraphScene einmal; LayoutEffect configure(options) und startRun({shown, method})
   startRun → createLayout ('force' | 'flow'; ≥ 300 Knoten Worker) → LayoutRun → LayoutSession
   (rAF-Bündelung) → writeNodePositions / LinkWriter.write / Camera.writeFrame
   Layout-Ende → zoomToFit (autoZoom, G17) + LabelScheduler (G18) → hiddenLabels-Store

(6) Zeichnen (React)
   GraphView → GraphCanvas → GraphDefs, GraphLinks (6 leere Pfade), GraphNodes → GraphNode (memo)
   → NodeShape / PreviewCircles; Legend; GraphActions (StopButton/ZoomPercentButton per Store)

(7) Rückfluss
   Klick (Delegation, scene/interaction.ts) → selectNodeAtom → selectionAtom → CodeQualityPanel
     → MetricList (Kern: metricRows)
   Doppelklick → componentIdAtom → (3) neu; useUrlState pusht ?id=; useSelectComponentFile (N10)
   Strg+Klick → removeNode → Reducer 'remove' → neuer Lauf
   Strg+Hover/Klick → Fading → writeNodeFade + LinkWriter.setFade
   Ziehen → NodeDrag → engine.drag; Rad/Pan → gestures → Camera; onZoom → Labels; onLinkWidth → Links
   Verlassen einer Ansicht → LayoutRun.stop → saveView (A22)
   Einstellungen: nur defaultSettings (P07 offen); fullScreenAtom → Panel versteckt + useFitOnFullScreen
   Persistenz: noch keine (P07-S05)
```

**Bewertung:** Der Fluss ist gerichtet und gut nachvollziehbar. Es gibt nur wenige Atome, React rendert nur Struktur, und die Frame-Arbeit liegt in der Szene. Schwachstellen:
- Keine Abbruch- oder Versionslogik in der Analyse (B1).
- Der Reducer liest veränderliche Daten (gespeicherte Ansichten, vom Layout geschriebene Positionen). Er wird während des Renders dispatcht. Das funktioniert, ist aber eine stille Annahme (A2).
- „Gleicher Graph“ hängt an der Objektidentität von `ViewGraph` (A3).
- Die Auswahl gehört zu keiner Analyse und bleibt über einen Projektwechsel hinweg stehen (B2).

---

## 2. Architektur

Insgesamt passt die Architektur.
- **Kern:** `analysis/`, `legacy/`, `rules/`, `model/` und `workspace/` sind klar getrennt. `lib` ohne `dom` erzwingt die Grenze.
- **Web:** `app/`, `state/`, `features/` und `lib/` sind schlank. Im Graph-Feature sind `model/`, `layout/`, `scene/`, `canvas/` und `icons/` sauber getrennt.
- **Gut gelöst:** der Index-Vertrag nur in `sceneIndex.ts`, die Naht `LayoutEngine`/`LayoutKey`, der Compiler-Test, `useSyncExternalStore` nur dort, wo Szenenwerte angezeigt werden.

**A1 – Lauf in drei Schichten: `LayoutRun`, `LayoutSession`, `RunContext`**
- **Ort:** `apps/web/src/features/graph/scene/layoutRun.ts:19-63`, `layoutSession.ts:17-91`
- **Ist:** `LayoutSession` wird nur von `LayoutRun` benutzt. `RunContext` reicht neun Interna der Szene durch (`layer`, `viewport`, `autoZoom`, `camera`, `links`, `labels`, `drag`, `views`, `running`).
- **Warum es stört:** Drei Typen für einen Lebenszyklus. Wer den Lauf verstehen will, springt zwischen drei Dateien.
- **Vorschlag:** `LayoutSession` in `LayoutRun` aufgehen lassen (Tick-Bündelung und Zeitmessung als private Methoden). `RunContext` auf das reduzieren, was der Lauf wirklich von außen braucht.
- **Aufwand:** M · **Nutzen:** ca. −40 Zeilen, eine Datei weniger · **Parität:** keins · **R5:** nein

**A2 – Reducer mit Dispatch im Render und unreinen Lesezugriffen**
- **Ort:** `graph/model/useGraphModel.ts:22-34`, `graphModel.ts:64-103`
- **Ist:** `show` liest die `SavedViews`-WeakMap, `remove` und `sizeBy` lesen Positionen, die das Layout geschrieben hat. Der Dispatch passiert während des Renders. Das Speichern geschieht dagegen erst im Cleanup des Layout-Effekts, also nach dem Render.
- **Warum es stört:** Es funktioniert nur, weil Speichern (Commit) und Lesen (nächster Render) zeitlich so liegen. Das ist kommentiert, aber fragil. Unter StrictMode laufen Reducer und `buildViewModel` samt jLouvain doppelt (nur im Entwicklungsmodus).
- **Vorschlag:** Vorerst so lassen. Bei P07 (Persistenz) die Reihenfolge in einem Test festhalten: „Zurück in eine Ansicht stellt den Zustand beim Verlassen wieder her.“
- **Aufwand:** S · **Nutzen:** Absicherung · **Parität:** keins · **R5:** nein

**A3 – `viewGraphAtom` erzeugt bei jeder Änderung von `analysisAtom` ein neues Objekt**
- **Ort:** `apps/web/src/state/viewAtoms.ts:21-24`, `graphModel.ts:80`, `useGraphModel.ts:28-31`
- **Ist:** Das Modell erkennt „anderer Graph“ an `shown.viewGraph !== viewGraph`. Heute ändert sich `analysisAtom` nach dem Ergebnis nicht mehr.
- **Warum es stört:** Sobald P07 dort etwas ergänzt (Speicherstatus, Zeitstempel), verwirft jede solche Änderung entfernte Knoten und startet das Layout neu.
- **Vorschlag:** Ein Zwischenatom `resultAtom = atom(get => get(analysisAtom).result)` einführen. Dann rechnet `viewGraphAtom` nur bei neuem Ergebnis oder neuer Komponente neu.
- **Aufwand:** S · **Nutzen:** Robustheit für P07 · **Parität:** keins · **R5:** nein

**A4 – Auswahlmodell mit Resten des entfernten Dateibaums**
- **Ort:** `apps/web/src/state/selectionAtoms.ts:19-53`, `state/selection.ts`
- **Ist:** Die Auswahl ist ein Array (Datei-Auswahl). `selectFileAtom` und `appIconsAtom` (baut ein komplettes App-Viewmodel samt JSON-Kopie) dienen nur noch N10 (Öffnen einer KV wählt ihre Datei). Das Panel zeigt nur `[0]`.
- **Warum es stört:** Viel Mechanik für die Anzeige eines Elements.
- **Vorschlag:** Erst nach einer Paritätsentscheidung zu N10 und Mehrfachauswahl vereinfachen. Spätestens wenn der Dateibaum zurückkommt, neu zuschneiden. `createNodeSelection` (`selection.ts:21-27`) ist eine reine Durchreiche und kann inline.
- **Aufwand:** S–M · **Nutzen:** ca. −40 Zeilen · **Parität:** gering (N10, A9) · **R5:** nein

**A5 – Drei Styling-Wege nebeneinander**
- **Ort:** CSS Modules in `app/`, `code-quality/`, `upload/ProjectChoice`, `GraphPage`; Inline-Styles im Graph, in `UploadView` und `Legend`; global `graph.css`
- **Ist:** Konventionen §6 bevorzugt seit `2ada15a` Inline-Styles und sieht die Umstellung „beim nächsten Anfassen“ vor. Sieben CSS-Modules sind noch übrig.
- **Vorschlag:** Entweder in einem kurzen Durchgang alle Modules umstellen, oder die Konvention entschärfen („Module erlaubt, wenn `:hover`/`@media` nötig“). Nicht dauerhaft gemischt lassen.
- **Aufwand:** S–M · **Nutzen:** Einheitlichkeit · **Parität:** gering (Sichtvergleich) · **R5:** nein

**A6 – Tiefe relative Importe auf `common-components`**
- **Ort:** 12 Stellen, z. B. `apps/web/src/features/graph/GraphActions.tsx:4` (`'../../../../../common-components'`), `main.tsx:5`
- **Vorschlag:** Alias `common-components` in `vite.config.ts`, `vitest.config.ts` und `tsconfig.json` (`paths`) einführen. Lässt sich mit V2 verbinden.
- **Aufwand:** S · **Nutzen:** lesbarere Importe, Verschieben ohne Pfadrechnen · **Parität:** keins · **R5:** nein

**A7 – Kern-`tsconfig` lockert neuen Code mit**
- **Ort:** `packages/core/tsconfig.src.json` (`noUncheckedIndexedAccess: false`, `noImplicitAny: false` für ganz `src/`)
- **Ist:** Konventionen §3 verlangt `noUncheckedIndexedAccess` für neuen Code. Im Kern gilt die Lockerung aber auch für `rules/`, `workspace/` und `analysis/`.
- **Vorschlag:** Nach P08-S01 eine eigene Konfiguration (oder ein Projekt) für `src/legacy/` mit den Lockerungen, den Rest streng.
- **Aufwand:** M (Fundstellen nachziehen) · **Nutzen:** Typsicherheit · **Parität:** keins · **R5:** nein (nur Typen)

---

## 3. Entfernbares

**E1 – `umbau/graph-view.md` löschen**
- **Ort:** `umbau/graph-view.md:1-1014`
- **Ist:** Die Datei schreibt selbst: „Die Datei wird nach der Umsetzung gelöscht; das Ergebnis steht dann in ADR-021 und in der P08-Doku.“ Umgesetzt in `04140c7`, §13 meldet den Abschluss. Sie enthält außerdem einen ADR-021-Entwurf, der die eingetragene ADR dupliziert.
- **Aufwand:** S · **Nutzen:** −1.014 Zeilen · **Parität:** keins · **R5:** nein

**E2 – Ungenutzte Graph-Icon-Komponente**
- **Ort:** `apps/web/src/features/graph/icons/Icon.tsx:1-76`
- **Ist:** Von `knip` gemeldet; per Suche bestätigt. `graphIcons.tsx` und das Icon aus `common-components` haben sie ersetzt.
- **Aufwand:** S · **Nutzen:** −76 Zeilen · **Parität:** keins · **R5:** nein

**E3 – Ungenutzte CSS-Dateien**
- **Ort:** `apps/web/src/app/App.module.css` (13), `apps/web/src/features/graph/Legend.module.css` (21)
- **Ist:** Werden nirgends importiert (geprüft). Inline-Styles in `App.tsx` und `Legend.tsx` haben sie ersetzt.
- **Aufwand:** S · **Nutzen:** −34 Zeilen · **Parität:** keins · **R5:** nein

**E4 – Klassen-Reste in `previewGeometry`**
- **Ort:** `packages/core/src/rules/previewGeometry.ts:34,40-49,66,70,91`; Export in `packages/core/src/index.ts:30`
- **Ist:** `previewClassName`, `PreviewCircle.className` und `PreviewDots.className` liefern die Altsystem-Klassen. Die Web-App färbt seit `6ee0bdf` über `NodeShape.family/color`. Nur G2 (`rules.golden.test.ts:106`) liest `className` noch.
- **Warum es stört:** Die Klassifizierung existiert doppelt, und G2 prüft die Variante, die nicht gezeichnet wird.
- **Vorschlag:** G2 auf semantische Felder umstellen (`type`, `returnsJSX`, `special`, bzw. dieselbe `family`-Funktion, die auch `NodeShape` nutzt), dann `className` entfernen. `previewDots` sollte `type` statt einer Klasse liefern; dann entfällt die Neuberechnung von `dotsType` in `canvas/PreviewCircles.tsx:10`.
- **Aufwand:** S–M · **Nutzen:** ca. −25 Zeilen, eine Wahrheit für die Farbfamilie · **Parität:** gering (G2 bleibt, prüft dann das Richtige) · **R5:** nein

**E5 – Tote Verweise auf gelöschte Doku**
- **Ort:**
  - `packages/core/src/rules/nodeVisuals.ts:10,28,36,64` (V1, V2, „visual rules §1“)
  - `previewGeometry.ts:52` (V6), `reactConstraints.ts:28` (V4), `cluster.ts:19` (V3), `linkGeometry.ts:7` („visual rules §8“)
  - `apps/web/src/features/graph/scene/zoomMath.ts:133` (V5), `scene/fade.ts:8` (§12), `scene/labelCollision.ts:7` und `labels.ts:26` (§13), `layout/forceSolver.ts:100` (§11)
  - `styles/tokens.css:10` und `code-quality/CodeQualityPanel.module.css:1-2` („style reference“)
- **Ist:** `03-visuelle-regeln.md` und `04-stil-referenz.md` wurden in `d173a26` gelöscht. V1–V6 und die §-Nummern sind seitdem nirgends mehr definiert (geprüft).
- **Vorschlag:** Entweder V1–V6 knapp als Tabelle in `02-analyse-kern.md` §6 bzw. in ADR-011 übernehmen und in der AGENTS-Abkürzungstabelle ergänzen, oder die Verweise in den Kommentaren durch Altcode-Zeilen ersetzen. `CodeQualityPanel.module.css` hat zudem zwei Kopfkommentare übereinander.
- **Aufwand:** S · **Nutzen:** Nachvollziehbarkeit der Eigenheiten · **Parität:** keins · **R5:** nein

**E6 – Ungenutzter Export `describeIconText`**
- **Ort:** `packages/core/src/index.ts:22`
- **Ist:** Die Web-App nutzt ihn nicht; der eigene Test importiert direkt aus `../icons`.
- **Vorschlag:** Aus `index.ts` nehmen (ggf. zusammen mit der Funktion, falls die CLI in P10 sie nicht braucht).
- **Aufwand:** S · **Nutzen:** kleinere API · **Parität:** keins · **R5:** nein

**E7 – Kleine tote Bausteine in der Szene**
- **Ort und Ist:**
  - `scene/nodeDrag.ts:15`: Feld `RunningDrag.stop` wird nie aufgerufen, nur `cancel`.
  - `scene/camera.ts:57-58,103-112`: `onZoom`/`onLinkWidth` mit Listener-Sets und Abmelde-Rückgabe für genau einen Abonnenten (`GraphScene.ts:90,102`), die Rückgabe wird ignoriert.
  - `GraphScene.ts:55,65,77`: `running` und `runningStore` sind dasselbe Objekt.
- **Vorschlag:** Callbacks im Kamera-Konstruktor übergeben, das Feld streichen.
- **Aufwand:** S · **Nutzen:** ca. −20 Zeilen · **Parität:** keins · **R5:** nein

**E8 – Bedeutungslose Kennzahl in `qualivis.info()`**
- **Ort:** `apps/web/src/app/useDebugConsole.ts:179`
- **Ist:** `graphLinkPaths` zählt `g.links path`. Seit `0f8a492` sind das immer 6 (oder 0).
- **Vorschlag:** Durch die Zahl gezeichneter Kanten ersetzen oder streichen.
- **Aufwand:** S · **Parität:** keins · **R5:** nein

**E9 – Toter Eintrag in `stripTypeWrappers`**
- **Ort:** `packages/core/src/analysis/stripTypeWrappers.ts:12`
- **Ist:** `ParenthesizedExpression` entsteht nur mit der Parser-Option `createParenthesizedExpressions`, die `legacy/parser.ts` nicht setzt.
- **Vorschlag:** Streichen oder als bewusste Vorsorge kommentieren (z. B. für Babel 8, P11-S02).
- **Aufwand:** S · **Parität:** keins · **R5:** nein

**E10 – Konsolen-Logs aus Altsystem-Zeiten**
- **Ort:** `apps/web/src/state/selectionAtoms.ts:41,51` („Select node“, „Select file“), `packages/core/src/rules/cluster.ts:37` („Cluster:“ bei jedem KV-Modellbau, auch bei Metrikwechsel und Entfernen)
- **Ist:** Die Panel-Logs wurden schon per Nutzerentscheidung entfernt (STATUS, 16.11.2026).
- **Vorschlag:** Dieselbe Entscheidung für diese drei treffen.
- **Aufwand:** S · **Nutzen:** sauberere Konsole, weniger Kosten bei großen Objekten · **Parität:** keins (Logs sind nicht Teil der Goldens; nur nach Zustimmung) · **R5:** nein

**E11 – Bewusst behaltene, ungenutzte Teile (nur zur Kenntnis)**
- `extractFileTree` und `FileTree` im Kern (`model/fileMap.ts:38`): per Nutzerentscheidung behalten.
- 24 von 35 Komponenten aus `common-components` nutzt die App nicht (u. a. Avatar, Breadcrumb, Kbd, Skeleton, Table, Sheet, Slider, Textarea). P07 braucht Dialog, Switch und Toast. Das widerspricht R1 („nichts auf Vorrat“), ist aber eine bewusste Entscheidung (Basisbibliothek). Falls gewünscht: die nicht eingeplanten streichen (ca. −1.000 Zeilen inkl. Showcase).

**E12 – Generierte Fixtures `large` und `medium`**
- **Ort:** `eaa3289`: rund 2.350 Dateien, ca. 106.000 Zeilen
- **Ist:** Kein Test analysiert sie. Nur `tools/fixtures/generate-fixture.test.mjs` vergleicht sie Byte für Byte mit dem Generator; dafür liest jeder Testlauf alle Dateien.
- **Vorschlag:** Entweder nutzen (siehe T5: Smoke- und Zeittest des Kerns auf `large`) oder nicht versionieren und bei Bedarf erzeugen. Beim Hineinziehen im Browser sind sie als Vorführmaterial praktisch; das spricht fürs Behalten plus Nutzung.
- **Aufwand:** S · **Nutzen:** Klarheit, warum sie existieren · **Parität:** keins · **R5:** nein

---

## 4. Vereinfachungen

**V1 – Alias für `common-components`** (siehe A6)
- **Aufwand:** S · **Parität:** keins

**V2 – `vite.config.ts` und `vitest.config.ts` doppeln die Plugin-Konfiguration**
- **Ort:** `apps/web/vite.config.ts:11-17`, `apps/web/vitest.config.ts:8-14`
- **Ist:** React-Plugin, Compiler-Preset, `exclude` und Alias stehen zweimal. Außerdem fehlt in Vitest der `path` → `path-browserify`-Alias aus `vite.config.ts:20`. Die Web-Tests laufen dort also mit dem `path` von Node (unter Windows `win32`). Der Kern übergibt `pathBrowserify` zwar explizit; ob die gepatchten Pakete `path` noch für Ergebnisse nutzen: Vermutung, prüfen.
- **Vorschlag:** `vitest.config.ts` per `mergeConfig(viteConfig, defineProject({ test: … }))` aufbauen.
- **Aufwand:** S · **Nutzen:** ca. −10 Zeilen, keine Drift · **Parität:** keins

**V3 – Globales `box-sizing: inherit` statt Gegenmittel im Graph**
- **Ort:** `apps/web/src/styles/global.css:14-22`, `features/graph/graph.css:22-28`
- **Ist:** Die Vererbung kostete im Graph bis zu 480 ms pro Frame; `graph.css` setzt sie für alle Kinder des SVG zurück.
- **Vorschlag:** Global `*, *::before, *::after { box-sizing: border-box }` statt `inherit`, dann entfällt die Regel in `graph.css`. Kein Element im Repo setzt `content-box` zum Vererben (geprüft).
- **Aufwand:** S · **Nutzen:** −7 Zeilen, keine Falle mehr für neue SVG-Teile · **Parität:** gering (Sichtvergleich der Panels)

**V4 – `LayoutSession` in `LayoutRun` zusammenlegen** (siehe A1)

**V5 – Kamera-Listener als Konstruktor-Callbacks** (siehe E7)

**V6 – `useUrlState` hat zwei Refs und drei Effekte**
- **Ort:** `apps/web/src/app/useUrlState.ts:39-101`
- **Ist:** Die Logik ist korrekt und gut getestet (`useUrlState.test.tsx`, 178 Zeilen), aber schwer zu lesen (`fromUrlRef`, `replaceNextRef`, `lacksGraph` doppelt).
- **Vorschlag:** Nicht jetzt anfassen. Bei P07-S05 (Persistenz, Deep-Link beim Laden) als kleine Zustandsmaschine mit expliziter Quelle (`url` | `app`) neu schneiden.
- **Aufwand:** M · **Parität:** gering (A1, N5/N9/N13 per Test abgesichert)

**V7 – Uneinheitlicher Jotai-Import**
- **Ort:** `apps/web/src/features/code-quality/MetricList.tsx:2`
- **Ist:** Importiert aus `'jotai/react'`, alle anderen Dateien aus `'jotai'`. Das `useMemo` (Zeile 12) kann laut ADR-020 entfallen; ebenso `useMemo`/`useCallback` in `common-components/components/Icon/IconProvider.tsx:12` und `Tooltip/Tooltip.tsx:60,100`, sobald die Komponente angefasst wird.
- **Aufwand:** S · **Parität:** keins

**V8 – Fixture-Generator als 2.281-Zeilen-Datei**
- **Ort:** `tools/fixtures/generate-fixture.mjs`
- **Ist:** Deterministisch und gut gegliedert, aber ein Monolith ohne Typen.
- **Vorschlag:** In Module (Katalog, Modell, Templates, Ausgabe) teilen, wenn er wieder erweitert wird. Kein Handlungsbedarf, solange er fertig ist.
- **Aufwand:** M · **Parität:** keins

**V9 – Kommentare**
- **Ist:** Die Kommentare sind überwiegend gute „Warum“-Kommentare. Etwas verdichten ließe sich dort, wo Erklärungen sich wiederholen: der Destrukturierungs-Hinweis in `canvas/GraphCanvas.tsx:43` und `canvas/GraphNodes.tsx:34`, die StrictMode-Begründung in `linkWriter.ts:36-40` und `GraphScene.ts:211`.
- **Aufwand:** S · **Nutzen:** gering

---

## 5. Performance

**Positiv:** Worker ab 300 Knoten mit Gegendruck (Ack pro Frame), Gitter-Kollision, gebündelte Link-Pfade mit wiederverwendeten Puffern, Writer schreiben nur Änderungen, Culling während des Layouts, `memo(GraphNode)` mit flachen Props, Labels mit Debounce. Die Messinfrastruktur `qualivis.info()` ist vorbildlich.

**P1 – Analyse wartet nach jeder Datei mindestens 4 ms (Vermutung, prüfen)**
- **Ort:** `packages/core/src/analysis/analyzeProject.ts:32,121`
- **Ist:** `yieldToHost = () => new Promise(r => setTimeout(r, 0))` läuft zweimal pro Komponentendatei. Jede Fortsetzung läuft im Timer-Task des vorigen Timers weiter, die Timer sind also verschachtelt. Browser setzen ab Verschachtelungstiefe 5 mindestens 4 ms an (HTML-Spezifikation).
- **Folge:** Bei 1.500 Dateien ergibt das ca. 3.000 × 4 ms ≈ 12 s reine Wartezeit zusätzlich zur Arbeit. Der Layout-Worker umgeht genau das bereits per `MessageChannel` (`layout/layoutWorker.ts:13-17`).
- **Vorschlag:** Nur abgeben, wenn seit der letzten Abgabe ≥ 16 ms vergangen sind, und/oder per `MessageChannel`/`scheduler.yield()` statt `setTimeout`. Fortschritt bei jeder Abgabe melden. Mit `qualivis.info().perf.durations.analysis` vorher und nachher auf `testdata/fixtures/large` messen.
- **Aufwand:** S · **Nutzen:** potenziell Sekunden bei großen Projekten · **Parität:** keins (Ergebnis identisch; nur die Fortschrittsschritte werden gröber) · **R5:** nein (`analysis/` ist neuer Code)

**P2 – Analyse auf dem Haupt-Thread**
- **Ort:** `features/analysis/runAnalysis.ts`
- **Ist:** escomplex rechnet in einem Block (`analyzeModules`); die Seite steht so lange. Geplant als P08-S04.
- **Vorschlag:** Bei 1.500 Knoten früh einplanen. P1 vorher umsetzen, weil der Worker dieselbe Schleife nutzt.
- **Aufwand:** L · **Nutzen:** bedienbare Seite während der Analyse · **Parität:** gering (G1 über den Worker-Pfad prüfen) · **R5:** nein

**P3 – `buildViewModel` kopiert den ganzen Graphen samt Reports per JSON**
- **Ort:** `packages/core/src/rules/viewModel.ts:67`
- **Ist:** Die Kopie läuft bei jedem `show`, `remove` und `sizeBy` (`graph/model/graphModel.ts:53-54`) und zusätzlich in `appIconsAtom` (`state/selectionAtoms.ts:25`). Reports von escomplex (Halstead-Operanden u. a.) machen den Großteil der Daten aus; das Layout ändert aber nur `x`, `y`, `vx`, `vy`, `fx`, `fy`, `index`.
- **Vorschlag:** Knoten flach kopieren (`{ ...node }`, Report per Referenz). Die Eigenheit „undefined fällt weg“ bleibt erhalten, wenn undefined-Felder beim Kopieren ausgelassen werden. G2 prüft die Ausgabe gegen das Altsystem.
- **Aufwand:** S–M · **Nutzen:** je Ansichts- und Metrikwechsel vermutlich zweistellige ms bei großen App-Graphen (messen) · **Parität:** gering (durch G2 abgesichert) · **R5:** nein

**P4 – Linear wachsende Suchen im Altcode (Vermutung, prüfen)**
- **Ort:**
  - `packages/core/src/legacy/traverseHelper.ts`, `getComponentFileFromImportPath`: `asts.find(…startsWith)` pro Identifier
  - `getComponentDependencies` → `getComponentDependencyByName` → `isReactFunctionComponent(binding…)` traversiert die gebundene Funktion pro Identifier erneut
  - `pushUniqueLink`/`filterInvalidLinks`: `find` in Schleifen
  - `legacy/generateAppGraph.ts:60,133`: `Object.keys(fileMap).find`, `componentFiles.find`
- **Ist:** Grob O(Identifier × Dateien) bzw. O(Kanten × Knoten). Bei 1.500 Dateien vermutlich Hunderte ms bis Sekunden.
- **Vorschlag:** Erst messen (Profil mit `large`). Wenn relevant: Index-Maps würden R5 berühren (Logik gleich, Datenstruktur anders). Nur mit G1 und einer Ausnahme-Entscheidung.
- **Aufwand:** M · **Parität:** hoch, falls falsch umgesetzt (K12-Präfixlogik!) · **R5:** ja

**P5 – Projektweite escomplex-Metriken (Vermutung, prüfen)**
- **Ist:** typhonjs-escomplex-project berechnet u. a. `coreSize` und Sichtbarkeitsmatrizen, die bei vielen Modulen kubisch wachsen können.
- **Vorschlag:** Messen. Abschalten (`noCoreSize`) änderte den Report und damit G1, also nur nach einer Paritätsentscheidung, und nur wenn kein Panel die Werte nutzt.
- **Aufwand:** S zum Messen · **Parität:** hoch · **R5:** nein (Optionen in `analysis/escomplex.ts`), aber Goldens

**P6 – Fading-Breitensuche durchsucht pro Ebene alle Kanten**
- **Ort:** `packages/core/src/rules/connectivity.ts:27-55`
- **Ist:** O(Tiefe × Kanten) pro Fade-Klick bzw. Strg-Hover.
- **Vorschlag:** Einmal eine Adjazenzliste pro Lauf bauen (z. B. in `Fading`) und die BFS darüber laufen lassen.
- **Aufwand:** S · **Nutzen:** gering bei 3.000 Kanten, spürbar bei tiefen Ketten · **Parität:** keins (Menge identisch; Test vorhanden) · **R5:** nein

**P7 – Jede Auswahl rendert `GraphCanvas`/`GraphNodes` mit allen Knoten**
- **Ort:** `features/graph/GraphView.tsx:38-39,87`, `canvas/GraphNodes.tsx:39-56`
- **Ist:** `selectedIds()` baut bei jedem Render ein neues Set. `GraphNodes` mappt 1.500 Knoten und rechnet je Knoten `clusterPaint` (zwei HSL-Umrechnungen). `memo(GraphNode)` verhindert DOM-Arbeit, nicht die Schleife.
- **Vorschlag:** `clusterPaint` je Knoten einmal pro Modell und `showCluster` vorberechnen (Map), oder nur bei `showCluster` rechnen.
- **Aufwand:** S · **Nutzen:** gering bis mittel bei sehr großen Graphen · **Parität:** keins · **R5:** nein

**P8 – Kleinigkeiten**
- `lib/perfStats.ts:41-43`: `values.shift()` auf ein 5.000er-Array pro Messwert; besser ein Ringpuffer.
- `scene/sceneIndex.ts:55`: `indexOf` über alle Kinder pro Zeigerereignis.
- Monorepo-Weg: jede Datei wird zweimal geparst (`scanImports`, dann `pipeline`).
- Alle drei vernachlässigbar · **Aufwand:** S · **Parität:** keins

---

## 6. Korrektheit und Risiken

**B1 – Zwei Analysen können sich überholen**
- **Ort:** `apps/web/src/features/analysis/runAnalysis.ts:26-63`, `app/Toolbar.tsx:14`
- **Szenario:** Großes Projekt hochladen → während der Analyse auf den Titel „Qualivis“ klicken (zurück zur Upload-Ansicht, Analyse läuft weiter) → kleineres Projekt hochladen. Die zweite Analyse endet zuerst, danach überschreibt die erste `analysisAtom` mit dem alten Ergebnis. Der Fortschrittsbalken springt zwischen beiden Läufen hin und her.
- **Vorschlag:** Lauf-Zähler (`let current = 0; const id = ++current;`), `onProgress`, Ergebnis und Fehler nur übernehmen, wenn `id === current`. Mit einem Test über zwei überlappende Fake-Analyzer absichern.
- **Aufwand:** S · **Parität:** keins (nicht im Altsystem modelliert) · **R5:** nein

**B2 – Auswahl überlebt einen Projektwechsel (Vermutung, prüfen)**
- **Ort:** `state/selectionAtoms.ts:12`; kein Zurücksetzen in `runAnalysis.ts`
- **Szenario:** Knoten auswählen → neues Projekt analysieren → das Code-Quality-Panel zeigt weiter Name und Metriken des alten Knotens. Die alten Reports bleiben im Speicher.
- **Vorschlag:** `runAnalysis` setzt `selectionAtom` auf `null` (bzw. `deselectAtom`). Vorher prüfen, ob das Altsystem die Auswahl beim neuen Laden verlor (dort Neuladen der Route).
- **Aufwand:** S · **Parität:** gering · **R5:** nein

**B3 – Häufige React-Muster brechen die ganze Analyse ab (Vermutung, prüfen; berührt R5)**
- **Ort:** `packages/core/src/legacy/traverse.ts:44` und `:60`
- **Szenario 1:** `export default function () { return <div/>; }`. Der `FunctionDeclaration`-Besucher erkennt eine Komponente, `path.node.id!.name` liest aber `null.name` → TypeError.
- **Szenario 2:** `export default memo(() => <div/>)` oder `export default forwardRef(function (props, ref) { … })`. Der Elternknoten ist ein `CallExpression`, `isReactFunctionComponent` ist wahr, `path.findParent(p => p.isVariableDeclarator())!` ist aber `null` → TypeError.
- **Folge:** Dank A5 sieht der Nutzer „Analysis failed: Cannot read properties of null …“; das ganze Projekt ist nicht analysierbar. Der Generator schreibt bewusst `const X = memo(function X…)` (`tools/fixtures/generate-fixture.mjs:1506`), die Fixtures treffen den Fall also nicht.
- **Vorschlag:** Zuerst eine Mini-Fixture mit beiden Mustern gegen den Alt-Build prüfen (vermutlich gleicher Absturz). Danach als bewusste Abweichung entscheiden (neuer ADR-011-Eintrag, etwa „Komponente ohne Namen wird übersprungen bzw. heißt `default`“). Die Änderung in `legacy/traverse.ts` wäre eine Logikänderung, nur mit Ausnahme von R5. G1 bleibt grün, weil die Goldens den Fall nicht enthalten.
- **Aufwand:** S (Code) + M (Fixture, Entscheidung, ADR) · **Parität:** gering (Goldens unberührt), formal eine Abweichung · **R5:** ja

**B4 – Ladefehler des Layout-Workers bleibt unbemerkt**
- **Ort:** `features/graph/layout/workerLayout.ts:16-25`
- **Szenario:** Ab 300 Knoten wird ein Worker gestartet. Lädt er nicht (strenge CSP, Build per `file://` geöffnet trotz `base: './'`, Fehler im Worker), kommt nie ein `tick`/`end`. Die Knoten bleiben auf den d3-Startpositionen, kein „Zoom to fit“, keine Fehlermeldung.
- **Vorschlag:** `worker.onerror`/`onmessageerror` → einmal `createForceLayout(options)` als Ersatz starten und die Listener umhängen, oder zumindest `end` melden und loggen.
- **Aufwand:** S · **Parität:** keins · **R5:** nein

**B5 – „Back to app graph“ ohne Wirkung im Ein-Komponenten-Projekt (Vermutung, prüfen)**
- **Ort:** `features/graph/GraphActions.tsx:52`
- **Ist:** Die Schaltfläche erscheint bei `view === 'component'`. Im Projekt mit genau einer Komponente ist die Ansicht laut N9 `component`, `componentIdAtom` ist aber schon `undefined`; der Klick tut nichts.
- **Vorschlag:** Mit dem Altsystem vergleichen (dort vermutlich an `?id=` gebunden); dann an `componentId !== undefined` koppeln.
- **Aufwand:** S · **Parität:** gering · **R5:** nein

**B6 – Zoom to fit bei Breite 0 setzt Maßstab 0**
- **Ort:** `features/graph/scene/zoomMath.ts:20-37`, `code-quality/CodeQualityPanel.module.css:5` (`flex: 0 0 575px`)
- **Szenario:** Fenster schmaler als ca. 580 px (Smartphone, geteilter Bildschirm). Die Graphfläche ist dann 0 breit, also `width / 0 = ∞` und `k = 0.95 / ∞ = 0`. Der Graph ist unsichtbar, der Zoom-Knopf zeigt „100%“ (Legacy-Eigenheit `0 → 100`), und das Mausrad kann `k = 0` nicht mehr vergrößern (`gestures.ts:48`).
- **Vorschlag:** `fitTransform` gibt `undefined` zurück, wenn `viewport.width` oder `height` ≤ 0 ist. Optional: das Panel bei schmalen Fenstern umbrechen.
- **Aufwand:** S · **Parität:** keins (nur bei Viewport 0) · **R5:** nein

**B7 – Unterschiedliche Testdatei-Regeln je Modus**
- **Ort:**
  - `packages/core/src/legacy/isComponentFile.ts:8-14`: nur `*.test.*`
  - `workspace/projectFiles.ts:12`: zusätzlich `__tests__/`
  - `workspace/selectFiles.ts:45-53`: zusätzlich `__mocks__/`, `.spec.`, `.stories.`
- **Ist:** „Whole project“ analysiert `.spec`- und `.stories`-Dateien sowie `__mocks__`, der Monorepo-Weg nicht. Dasselbe Projekt ergibt je Modus andere Graphen; Stories mit JSX erzeugen zusätzliche Komponenten.
- **Vorschlag:** Paritätsentscheidung (Erweiterung von A19/O18): Upload-Filter an `isTestFile` angleichen. Den Kernfilter unverändert lassen.
- **Aufwand:** S · **Parität:** gering (Goldens nutzen den Kern direkt) · **R5:** nein

**B8 – Einlesefehler nur in der Konsole**
- **Ort:** `features/upload/logReadError.ts`, `UploadView.tsx:143`, `useFileDrop.ts:179`
- **Ist:** Schlägt das Lesen fehl (Datei verschoben, keine Rechte), passiert sichtbar nichts. A5 deckt nur Analysefehler ab. Ebenso ohne Hinweis: ein Upload ohne einzige Komponentendatei endet in einer leeren Graph-Seite.
- **Vorschlag:** Fehler in `analysisAtom.error` (bzw. ab P07 in der Snackbar) melden; bei 0 Quelldateien einen Hinweis zeigen.
- **Aufwand:** S · **Parität:** keins · **R5:** nein

**B9 – Pfade ohne führenden Schrägstrich im Drop-Fallback**
- **Ort:** `features/upload/readDroppedFiles.ts:86,91-92`
- **Ist:** Der Fallback ohne `webkitGetAsEntry` nutzt `file.webkitRelativePath` ohne `/`, `readInputFiles` dagegen `'/' + …`. Der Kern erwartet absolute Pfade (K4, `isExcludedFolder`). Laut Kommentar entspricht das dem Altsystem.
- **Vorschlag:** Bei Gelegenheit vereinheitlichen; der Fallback betrifft praktisch keine aktuellen Browser.
- **Aufwand:** S · **Parität:** gering · **R5:** nein

**B10 – Entwicklungs-Assertion ohne Auffangnetz**
- **Ort:** `scene/sceneIndex.ts:24-30` (`checkNodeGroups` wirft in DEV im Layout-Effekt)
- **Ist:** Ohne Error-Boundary hängt sich die ganze App aus (nur im Entwicklungsmodus). Die Boundary ist für P08 geplant.
- **Aufwand:** — · **Parität:** keins

**Zum StrictMode-Fix (`45265e8`):** Die Analyse stimmt. Die Kanten-Daten gehören zum Lauf, nicht zur Ref-Bindung. `bind(null)` lässt sie jetzt stehen, `GraphScene` gibt sie beim Stop frei. Kein Restfehler gefunden:
- `nodeWriters` arbeiten mit einer WeakMap pro Element; StrictMode bindet dieselben Elemente neu, nicht neue.
- `bindNodes` setzt beim Lösen nur `previousShown` zurück; im Entwicklungsmodus führt das höchstens zu einem zweiten `camera.restore`.

---

## 7. Bezüge zum Legacy-Code

**L1 – `packages/core/src/legacy/` (R5, 1:1 übernommen)**
- **Übernommen:** Parser-Plugins, `traverse*`, `findReport`, `generateAppGraph`, `isComponentFile`, `nestedStringAccess`; außerdem die Eigenheiten K1–K12 (`02-analyse-kern.md` §6).
- **Zusätzlich beim Lesen aufgefallen** (alle berühren R5 und dürfen nur nach einer Paritätsentscheidung geändert werden):
  - Absturzmuster aus B3.
  - Prädikat mit Seiteneffekt: `isReturningJSX(path, skipPath = true)` ruft `path.skip()` auf (`traverseHelper.ts`, Funktion ab Zeile 283).
  - Linear wachsende Suchen (P4).
  - Sehr gesprächiges Logging für große Projekte: `console.error('File path not found…')`, `'Default export not found…'`, `console.warn('Found invalid link')` je Kante (`generateAppGraph.ts:96` mit `logging = true`), `'Report not found'` aus `rules/nodeVisuals.ts:37`.
- **Vorschlag für nach der Migration:** ein Logging-Haken (`onDiagnostic`) statt `console.*`, damit die Web-App sammelt und die CLI zählt.

**L2 – Nachgebildete Eigenheiten außerhalb von `legacy/` (ohne R5, aber paritätsrelevant)**
- `rules/nodeVisuals.ts`: V2 (Breite 20 ohne Report); V1 und die NaN-Größe korrigiert (A8, A11).
- `rules/reactConstraints.ts:28`: V4 (ein Index 0 ist „falsy“, das Paar bekommt keine Bedingung). Eindeutig ein Fehler; Kandidat für eine bewusste Korrektur.
- `rules/previewGeometry.ts:52`: V6 (Radius der Vorschaukreise aus der Elternbreite).
- `scene/zoomMath.ts:133`: V5 (Zoomstil wird beim Herauszoomen nicht zurückgesetzt).
- `ZoomPercentButton.tsx:17`: 0 % zeigt „100%“.
- `rules/cluster.ts`: `constructor`-Umbenennung für jLouvain (sinnvoll, bleibt).
- `rules/icons.ts:106,118`: Links auf `reactjs.org` (heute `react.dev`). Kandidat für eine Aktualisierung; die Texte sind Teil von G2/G4.
- `rules/thresholds.ts:14-16`: Schwellen-Lookup `type.label || id`.
- Setting `colaLayout` (`model/settings.ts:8`, `layout/createLayout.ts:76`): heißt nach WebCola, steuert jetzt das Fluss-Layout. Vor der Persistenz in P07 entscheiden, ob der Schlüssel aus Kompatibilitätsgründen bleibt (sonst Migration der gespeicherten Settings).

**L3 – Paritätsschutz**
- **Automatisch geschützt:** G1 (Analyse), G2 (Darstellungsregeln, auch `buildViewModel`), G4 (Panel), alle in `pnpm check`.
- **Seit `6ee0bdf` nicht mehr automatisch geschützt:** das Markup des Graphen gegen das Alt-DOM (`canvas/__tests__/GraphCanvas.golden.test.tsx`, opt-in via `pnpm test:legacy-dom`, „failures … are expected“). Die Zuordnung Knotentyp → Farbfamilie (`NodeShape.family`), Schraffur, Ringe und Vorschaufarben prüft nur noch der Eigen-Snapshot `GraphView.mini.svg`.
- **T1 – Vorschlag:** Den Test so umstellen, dass er semantische Merkmale vergleicht: Radius, Farbfamilie aus dem `var(--qv-graph-…)`-Token, Schraffur ja/nein, Ring, Vorschaukreise (Familie, JSX, verborgen), Label, Icon-Texte, Kantenzahl. Dann zurück in `pnpm check`. Das löst auch E4.
- **Aufwand:** M · **Nutzen:** hoch für M4–M6 · **Parität:** verbessert · **R5:** nein

**L4 – Verweise auf Altcode-Zeilen**
- 42 Kommentare mit `datei.ts:zeile` und 173 „legacy“-Erwähnungen außerhalb von `legacy/`. Da `legacy/angular/` bleibt (O5), bleiben die Verweise gültig. Nach M6 könnte man sie auf ID-Verweise (G-, N-, K-Nummern) reduzieren.
- **Aufwand:** M · **Parität:** keins

---

## 8. Tooling und Repo-Pflege

**T2 – `knip` läuft nicht im Check**
- **Ort:** `package.json` (Skript `knip` vorhanden, nicht in `check`)
- **Ist:** Aktuell 2 Befunde (E2, E4); `--production` zeigt zusätzlich nur in Tests genutzte Exporte (E6). Das zeigt, dass knip nicht regelmäßig läuft.
- **Vorschlag:** `"check": "pnpm lint && pnpm typecheck && pnpm knip && pnpm test"`.
- **Aufwand:** S · **Parität:** keins

**T3 – Vitest-Laufzeit**
- **Ist:** jsdom wird 49× erzeugt (98 s kumuliert, 50 % der Zeit, Hinweis von Vitest selbst).
- **Vorschlag:** `pool: 'vmThreads'` für das Web-Projekt prüfen (Isolation pro Datei bleibt).
- **Aufwand:** S · **Nutzen:** deutlich schnelleres `pnpm check` · **Parität:** keins

**T4 – Compiler-Test deckt `common-components` nicht ab**
- **Ort:** `apps/web/src/test/reactCompiler.test.ts:15` (nur `apps/web/src`)
- **Ist:** ADR-020 nimmt `common-components/` ausdrücklich mit. Zudem liegt dieser Test nicht in `__tests__/` (Konvention §4). Und der Showcase (`common-components/vite.config.ts`) baut ohne Compiler, also anders als die App.
- **Vorschlag:** Den Ordner in die Quellen des Tests aufnehmen; ggf. den Compiler im Showcase aktivieren.
- **Aufwand:** S · **Parität:** keins

**T5 – Kein Test für große Projekte im Kern**
- **Ist:** RI14 und P08 messen per `qualivis.info()` im Browser. Ein Node-Test, der `testdata/fixtures/large` analysiert (läuft durch, Zahl der Knoten und Kanten stabil, optional Zeitbudget nur lokal), würde P1, P4 und B3 absichern und E12 begründen.
- **Aufwand:** S–M · **Parität:** keins

**T6 – `common-components` ohne eigene Tests**
- **Ist:** Die README kündigt `Button/__tests__/` „später“ an. Tooltip, Select und Accordion sind nur indirekt über App-Tests abgedeckt.
- **Vorschlag:** Für die in der App genutzten Bausteine (Tooltip, Select, Accordion, Toggle, Field) kurze Verhaltenstests; das Vitest-Projekt dafür in die Root-Konfiguration aufnehmen.
- **Aufwand:** M · **Parität:** keins

**T7 – CI**
- **Ist:**
  - `pages.yml` baut und veröffentlicht ohne `pnpm check`, parallel zu `ci.yml`. Ein Push mit roten Tests landet trotzdem auf Pages.
  - Fast alle Commits tragen `[skip ci]`; geprüft wird nur der jeweilige Kopf-Commit eines Pushs.
- **Vorschlag:** Pages per `workflow_run` an einen erfolgreichen CI-Lauf koppeln oder `pnpm check` vorschalten. Änderungen an Workflows nur nach Zustimmung (ADR-016).
- **Aufwand:** S · **Parität:** keins

**T8 – Doku-Kleinigkeiten**
- Root-`README.md` nennt `pnpm showcase`, `pnpm test:parity` und `pnpm knip` nicht.
- `05-konventionen.md:58` nennt `app/ErrorBoundary.tsx` wie vorhanden; die Datei kommt erst mit P08.
- Die P07-Karten S02/S04 nennen noch `apps/web/src/ui/…` (in STATUS als Abweichung vermerkt; vor P07 in die Karten übernehmen).
- **Aufwand:** S

**T9 – Launch-Konfiguration aus `bfc6c03`**
- **Ist:** Der Eintrag `web` startet `vite preview` ohne vorheriges `build` und zeigt so leicht einen veralteten Stand.
- **Vorschlag:** Den Eintrag auf `pnpm start` umstellen, oder es beim Dev-Server belassen.
- **Aufwand:** S

---

## 9. Rückblick auf die letzten Commits

| Commit | Inhalt | Bewertung |
|---|---|---|
| `bbd14f9` | WebCola-Reste, doppelte Helfer entfernt (`thresholdLevel`, `scanImports`-Cache, `round`, Listener) | Gute Aufräumarbeit, gleichzeitig mit Doku nachgezogen |
| `e828402`, `74740dd` | Umstieg auf `common-components`, Dateibaum und Quelltext entfernt, Panel aus Bausteinen | Konsequent; hinterließ aber `App.module.css`, `Legend.module.css` (E3) und das Auswahl-Array (A4) |
| `d173a26` „CQP“ | Sehr breiter Commit (Doku, Kern, Web, Icons, Biome) | Commit-Nachricht verstößt gegen Konventionen §8. Löschte `03-visuelle-regeln.md` und `04-stil-referenz.md`, auf die der Code bis heute verweist (E5) |
| `2ada15a` | React Compiler, Inline-Styles im Upload | Sauber begründet (ADR-020); bringt Babel in den Build und in die Tests |
| `6ee0bdf` | `NodeShape`, Inline-Farben, flache Props | Gute Vereinfachung (−415 Zeilen). Nebenwirkung: Alt-DOM-Golden nur noch opt-in (L3/T1) |
| `0f8a492` | Kanten als 6 Pfade, Positionen per Writer | Großer Performance-Gewinn, gut getestet |
| `04140c7` | `GraphScene` (ADR-021) | Sorgfältig geplant und dreifach reviewt; Ergebnis gut lesbar und testbar. `GraphView` von 391 auf 97 Zeilen. Restposten: Umbau-Plan nicht gelöscht (E1), drei Lauf-Schichten (A1) |
| `45265e8` | StrictMode-Fix der Kanten | Richtige Ursache, minimaler Fix, Test dazu (siehe Abschnitt 6) |
| `eaa3289` | Fixture-Generator und `large`/`medium` | Deterministisch, mit Byte-Vergleich abgesichert. Die Fixtures werden aber noch von keinem Analyse-Test genutzt (E12/T5) |
| `bfc6c03` | Launch-Konfiguration | Unkritisch (T9) |

**Muster:** Die Arbeit ist sehr gründlich: Plan, Reviews, Messwerte, Tests. Was verlässlich liegen bleibt, sind Zwischenstände (Umbau-Plan, gelöschte Referenzdokumente, die noch zitiert werden, ungenutzte CSS-Dateien und Exporte). `knip` im Check (T2) und eine feste „Aufräum-Checkliste“ am Ende jedes Umbaus würden das abfangen.

---

## 10. Priorisierte Maßnahmenliste

Sortiert nach Nutzen pro Aufwand. Kennzeichnung: **R5** = berührt `packages/core/src/legacy/`, **PE** = braucht eine Paritätsentscheidung.

| Rang | ID | Maßnahme | Aufwand | Nutzen | Paritätsrisiko |
|---|---|---|---|---|---|
| 1 | P1 | Analyse nach Zeitbudget bzw. per `MessageChannel` abgeben, vorher und nachher messen | S | hoch (Sekunden bei großen Projekten, Vermutung) | keins |
| 2 | B1 | Run-ID in `runAnalysis`, veraltete Ergebnisse verwerfen | S | hoch (falsches Ergebnis vermeiden) | keins |
| 3 | E1 | `umbau/graph-view.md` löschen | S | −1.014 Zeilen | keins |
| 4 | T2 | `knip` in `pnpm check`; E2, E4-Export, E6 beheben | S | dauerhaft kein toter Code | keins |
| 5 | E2/E3 | `icons/Icon.tsx`, `App.module.css`, `Legend.module.css` löschen | S | −110 Zeilen | keins |
| 6 | E5 | Tote Doku-Verweise (V1–V6, §11–§13, „visual rules“, „style reference“) bereinigen bzw. V-Tabelle wiederherstellen | S | Nachvollziehbarkeit | keins |
| 7 | B6 | `fitTransform` bei Viewport 0 abbrechen | S | kein unsichtbarer Graph | keins |
| 8 | B4 | Worker-`onerror` mit Rückfall auf den Haupt-Thread | S | kein stiller Ausfall ab 300 Knoten | keins |
| 9 | T3 | Vitest-Pool für jsdom optimieren | S | schnelleres `pnpm check` | keins |
| 10 | V1/V2 | Alias für `common-components`, `mergeConfig` für Vitest (inkl. `path`-Alias) | S | weniger Rauschen, keine Drift | keins |
| 11 | A3 | `resultAtom` als Zwischenatom für `viewGraphAtom` | S | robust für P07 | keins |
| 12 | B2 | Auswahl bei neuer Analyse zurücksetzen (Altsystem prüfen) | S | kein veraltetes Panel | gering (PE) |
| 13 | E7/V5 | Kamera-Callbacks, `RunningDrag.stop`, doppeltes `running` | S | −20 Zeilen | keins |
| 14 | E10 | Konsolen-Logs (Auswahl, Cluster) entfernen | S | sauberere Konsole | keins (PE) |
| 15 | P3 | `buildViewModel` ohne JSON-Tiefenkopie (G2 sichert ab) | S–M | weniger Arbeit je Ansichts- und Metrikwechsel | gering |
| 16 | B3 | Mini-Fixture für `export default memo(() => …)` und anonyme Default-Funktion; Abweichung entscheiden | S–M | echte Projekte analysierbar | gering (PE, **R5**) |
| 17 | T1 + E4 | Alt-DOM-Golden semantisch, zurück in `pnpm check`; `previewClassName` und `className` entfernen | M | visuelle Parität wieder geschützt | verbessert |
| 18 | T5 | Kern-Test auf `large` (Durchlauf, Zahlen, optional Zeit) | S–M | sichert P1, P4, B3 ab | keins |
| 19 | B7 | Testdatei-Regeln des Uploads an `isTestFile` angleichen | S | gleiche Graphen in beiden Modi | gering (PE) |
| 20 | B5 | „Back to app graph“ an `componentId` koppeln (Altsystem prüfen) | S | kein toter Knopf | gering (PE) |
| 21 | B8 | Einlesefehler und „keine Komponenten gefunden“ anzeigen | S | Bedienbarkeit | keins |
| 22 | T4 | Compiler-Test um `common-components` erweitern | S | ADR-020 vollständig geprüft | keins |
| 23 | T7 | Pages an erfolgreichen CI-Lauf koppeln (nach Zustimmung) | S | keine rote Version live | keins |
| 24 | V3 | `box-sizing: border-box` global, Gegenregel in `graph.css` streichen | S | −7 Zeilen, keine Falle | gering (Sichtvergleich) |
| 25 | P6/P7 | Adjazenzliste fürs Fading; `clusterPaint` vorberechnen | S | gering bis mittel bei großen Graphen | keins |
| 26 | A1/V4 | `LayoutSession` in `LayoutRun` aufgehen lassen, `RunContext` verkleinern | M | −40 Zeilen, eine Datei weniger | keins |
| 27 | A5 | Styling vereinheitlichen (Module umstellen oder Konvention lockern) | S–M | Einheitlichkeit | gering |
| 28 | A4 | Auswahlmodell (Array, `selectFileAtom`, `appIconsAtom`) nach Entscheidung zu N10 verschlanken | S–M | −40 Zeilen | gering (PE) |
| 29 | L2 | Bewusste Korrekturen nach M6: V4, V5, 0 % → „100%“, `reactjs.org` → `react.dev`, Name `colaLayout` (vor P07 entscheiden) | S je Punkt | Fehler des Altsystems weg | gering bis mittel (PE, neue Goldens) |
| 30 | A7 | Strenge `tsconfig` für Kern ohne `legacy/` (nach P08-S01) | M | Typsicherheit | keins |
| 31 | T6 | Verhaltenstests für genutzte `common-components` | M | Absicherung der Bausteine | keins |
| 32 | P2 | Analyse im Worker (P08-S04) | L | bedienbare Seite während der Analyse | gering (G1 über den Worker-Pfad) |
| 33 | P4/P5 | Altcode-Suchen bzw. escomplex-Projektmetriken: erst messen, dann entscheiden | M | ggf. deutlich schnellere Analyse | hoch (PE, **R5** bei P4) |
| 34 | E12 | Fixtures `large`/`medium`: nutzen (T5) oder nicht versionieren | S | Klarheit | keins |
| 35 | V6 | `useUrlState` bei P07-S05 als kleine Zustandsmaschine | M | Lesbarkeit | gering (Tests vorhanden) |

**Als „Vermutung, prüfen“ gekennzeichnet:** P1 (Größenordnung), P3 (Messwert), P4, P5, B2, B3 (Verhalten des Alt-Builds), B5, V2 (`path` in Web-Tests). Alle anderen Befunde wurden im Code nachgesehen; Ungenutztes ist per Suche bzw. `knip` bestätigt.
