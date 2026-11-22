# Umbau GraphView – Zielbild und Umsetzungsplan (temporär)

- Zweck: Arbeitsgrundlage für einen Umbau in einem Stück. Die Datei wird nach der Umsetzung
  gelöscht; das Ergebnis steht dann in ADR-021 und in der P08-Doku.
- Basis: Commit `0f8a492` auf `rewrite/react`.
- Rahmen: Feature-Freeze. Kein neues Verhalten, nur Struktur, Lesbarkeit, Leistung.
  Abweichungen vom heutigen Verhalten nur, wo §9 sie nennt.
- Architektur (Nutzer, 22.11.2026): **GraphScene** – eine TS-Klasse besitzt alles Imperative
  (Kamera, Layout-Lauf, Writer, Labels, Ziehen, Ereignisse); React rendert nur Struktur (§2).
- Maßstab: Code, der ohne weiteren Umbau bleibt; spätere Layout-Verfahren (P08 C4, M1–M9)
  passen ohne Änderung an GraphView/GraphScene hinein (§8).

---

## 1. Ist-Zustand (Fakten)

### 1.1 Kennzahlen `features/graph/GraphView.tsx`

| Größe | Wert |
|---|---|
| Zeilen | 391 |
| Hooks aufgerufen | 11 eigene (useLayout, useLabelCollision, usePanZoom, useFade, useNodeDrag, useSizeMetric, useSavedViews, useRestoreZoom, useSaveView, useElementSize, useStableHandlers) + 8 Jotai (4 `useAtomValue`, 1 `useAtom`, 3 `useSetAtom`) |
| `useEffect` | 4 (Labels bei `ends` Z. 185, Auto-Fit Z. 233, Vollbild-Fit Z. 245, N10 Z. 264) |
| Refs | 6 (`areaRef`, `nodesBeforeRestartRef`, `canvasRef`, `lastZoomRef`, `fittedRun`, `fullScreenRef`) |
| `useState` | 4 (`showCluster`, `removal`, `zoomStyle`, `styleRun`) |
| Prop-Objekte an GraphCanvas | 5 pro Render neu (`zoom`, `events`, `highlight`, `labels`, Legend-Kind) |

### 1.2 Fünf Aufgaben in einer Komponente

| # | Aufgabe | Zeilen | Inhalt |
|---|---|---|---|
| 1 | Berechnen (Modell) | 100–141, 272–290 | View-Modell-Kopie, entfernte Knoten (G5), Größenmetrik, gespeicherte Ansicht (A22), Positionen vor Neustart |
| 2 | Layout | 143–175 | Engine-Lebenszyklus, Frames → `canvas.move`, Bereichsfilter großer Graphen |
| 3 | Kamera | 191–250 | Pan/Zoom, Labelgröße/Linienbreite (V5), Fit nach erstem Ende (G17), Fit bei Vollbild (G13), Zoom wiederherstellen |
| 4 | Interaktion | 252–343 | Auswahl (G1, G4), Fading (§12, G6, G7), Ziehen, Entfernen (G5), Doppelklick (G3), Datei wählen (N10) |
| 5 | Zeichnen | 177–189, 345–390 | GraphCanvas, Legend, GraphActions, Label-Kollision (G18) |

### 1.3 Lauf-Buchhaltung („run“) an fünf Stellen

| Stelle | Mechanismus | Zweck |
|---|---|---|
| `GraphView` `styleRun` | State-während-Render | Zoomgröße bei Neustart zurücksetzen |
| `GraphView` `fittedRun` | Ref + Effekt | nur nach erstem Ende eines Laufs einpassen |
| `useFade` `focus.run` | Vergleich im Render | Fading bei Neustart aufheben |
| `useLabelCollision` `measured.run` | Vergleich im Render | ausgeblendete Labels bei Neustart zeigen |
| `GraphView` `nodesBeforeRestartRef` | Ref, im `useMemo` gelesen, `placeLike` erst im Effekt (Z. 152) | Positionen in nächsten Lauf übernehmen |

Dazu:
- `useLayout` zählt `run` und `ends` nur, damit Aufrufer per Effekt reagieren können.
- Deps-Trick `size !== undefined` in `useLayout` (Engine nicht bei Resize neu starten).
- `version`-State in `useLayout`: Render, wenn `onFrame` nicht schreiben konnte
  (`layout.frameRender`).

### 1.4 Kreisabhängigkeit

- `useLayout.onFrame` braucht `panZoom.getTransform` (Bereichsfilter).
- `usePanZoom.onZoom` → `handleZoom` → `updateLabels` (aus `useLabelCollision`).
- `useLabelCollision` braucht `layout.run`.
- Folge: `panZoom` wird in Z. 171 vor seiner Deklaration (Z. 203) benutzt.

### 1.5 React Compiler überspringt (still)

Geprüft mit `babel-plugin-react-compiler` und Logger über alle Quellen in `apps/web/src`.

| Datei | Funktion | Grund | Zeile |
|---|---|---|---|
| `GraphView.tsx` | GraphView | Zugriff auf `panZoom` vor Deklaration | 171 |
| `canvas/GraphCanvas.tsx` | GraphCanvas | Schreibt `zoomGroupRef.current` (Prop) | 146 |
| `useLayout.ts` | useLayout | `??=` nicht unterstützt | 79 |
| `zoom/usePanZoom.ts` | usePanZoom | `\|\|=` und `??=` nicht unterstützt | 188, 217 |
| `zoom/useZoomTransition.ts` | useZoomTransition | `??=` nicht unterstützt | 77 |
| `savedViews.ts` | useSavedViews | Ref im Render gelesen/geschrieben | 97–100 |
| `savedViews.ts` | useSaveView | Ref im Render geschrieben | 129 |
| `labels/useLabelCollision.ts` | useLabelCollision | Ref im `useMemo`-Callback; `refsRef` in `labelRef` (im Render von GraphNode aufgerufen) | 68, 101–115 |

- Nach Beheben der Kreisabhängigkeit käme in GraphView als nächster Abbruch:
  `nodesBeforeRestartRef.current` im `useMemo` (Z. 134).
- `placed = model.nodes.every(isPlaced)` (Z. 346) liest engine-mutierte Objekte im Render; in
  kompiliertem Code würde das Ergebnis auf `model` gecacht (Knoten erschienen nie).

### 1.6 Render-Kosten

| Vorgang | Heute | Ursache |
|---|---|---|
| Pan, jede Zeigerbewegung | 1 Render GraphView + GraphCanvas | `transform` ist React-State in `usePanZoom` |
| Pinch-Zoom, jede Bewegung | wie Pan | wie Pan |
| Wheel-Schritt | 1 Render, dann rAF-Animation 100 ms in `useZoomTransition` | zwei Animationssysteme |
| Zoom to fit / 100 % | 1 Render pro Frame, 250 ms ≈ 15 Renders | `animateTo` ruft `apply` → `setTransform` je Frame |
| Hineingezoomt über Kappung (Labels k > 1,43, Links k > 2) | jede Transform-Änderung setzt neuen `zoomStyle` → GraphLinks schreibt 6 Pfade neu | `nextZoomStyle` liefert dort jedes Mal ein neues Objekt (`zoomMath.ts:136-146`) |
| Fading (Klick auf Knoten) | alle 1.500 `GraphNode` rendern + alle Link-Pfade neu | Prop `opacity` an jedem Knoten; Bündel neu (`GraphLinks.tsx:89-104`) |
| Knoten-Handler | 7 Closures × Knoten pro Render von GraphNode | `on(handler)` in GraphNode |
| Neustart Entfernen/Metrik | alle Knotengruppen unmounten + neu, ≥ 1 leerer Frame | neue Knoten ohne Position → `noNodes` (Z. 346, 352) |

Messwerte (1.500 Knoten, 4.517 Kanten, verwoben; Stand `0f8a492`):

| Messung | Wert |
|---|---|
| Fade-Klick, JS | 10–14 ms |
| Fade-in, JS | 5–6 ms |
| anderer Knoten im Fading, JS | 7–9 ms |
| Style/Layout beim Fading | 17–19 ms |
| Layout-Frame schreiben | 5,3 ms |
| Start bis Ende Layout | 1,43 s |

### 1.7 Tests

- `features/graph/__tests__/GraphView.test.tsx` (971 Zeilen, 37 Fälle) und `Legend.test.tsx`
  (434 Zeilen) gelöscht in `d173a26` („CQP“). Werden nicht zurückgeholt (§6.1).
- Heute für GraphView: `GraphView.test.tsx` (94 Zeilen, Frames ohne React-Render),
  `GraphPage.test.tsx` (2 Fälle).

### 1.8 Weitere Befunde

- Standardwerte doppelt: `settings.x ?? true` 6× (GraphView 4×, useFade 2×) und in 2 Tests
  (`rules.golden.test.ts:78`, `GraphCanvas.golden.test.tsx:69`), obwohl `defaultSettings` sie
  enthält. `Settings` ist der Legacy-Typ mit nur optionalen Feldern.
- `useStableHandlers` nur, damit `GraphNode` (memo) stabile Handler bekommt; einziger Nutzer.
- GraphCanvas mischt Props für Zeichnen (`nodes`, `links`) mit Kamera (`zoom`, `svgRef`,
  `zoomGroupRef`) und Labels (`labels.hidden`, `labels.ref` → bis in jeden GraphNode).
- Pan/Pinch halten das `<svg>` vom Gestenbeginn (`usePanZoom.ts:174, 189`).

---

## 2. Zielbild

### 2.1 Grundregeln (→ ADR-021)

1. **Eine Szene besitzt alles Imperative.** `GraphScene` (reines TS, ohne React) hält Kamera,
   Layout-Lauf, Writer, Label-Messung, Ziehen, Fading und Ereignisse. Ein Objekt pro GraphView.
2. **React rendert Struktur, nicht Bewegung.** React zeichnet, *welche* Knoten es gibt und wie
   sie aussehen (Modell, Auswahl, Cluster, verborgene Labels). *Wo* sie stehen und *wie sichtbar*
   sie sind (Position, Kamera, Fading), schreibt die Szene direkt ins DOM.
3. **Ein Lauf ist ein Methodenaufruf.** `scene.startRun(...)` gibt `stop` zurück; Lauf-Zustand
   (Engine, rAF, Fading, „schon eingepasst“, „beendet“) lebt im Lauf-Objekt und endet mit ihm.
   Kamera, Zoomstil und Labels gehören der Szene und werden beim Laufstart zurückgesetzt. Kein
   `run`-Zähler, kein Remount, kein Vergleich im Render.
4. **Berechnen ist ein Reducer.** Modellwechsel (`show`, `remove`, `sizeBy`, `clear`) ohne Refs,
   ohne Effekte, ohne React testbar.
5. **React liest Szenenwerte nur per `useSyncExternalStore`** und nur dort, wo sie angezeigt
   werden (Prozent im Button, Laufstatus im Stop-Button, verborgene Labels in GraphNodes).
6. **Ereignisse per Delegation.** Native Listener an `svg` und `g.nodes`, gebunden über
   Ref-Callbacks der Szene; GraphNode ist reine Darstellung ohne Handler.
7. **Ein Index-Vertrag.** `g.nodes.children[i]` ↔ `nodes[i]`; nur `scene/sceneIndex.ts` kennt
   ihn (Positionen, Fading, Labels, Ereignisse). Gilt erst wieder nach `startRun`: Das Cleanup
   eines Layout-Effekts (`stop()`) läuft in der Mutationsphase, wenn die Kinder schon zu den
   neuen Knoten gehören → `stop()` schreibt nie über den Index. Dev-Prüfung
   `layer.children.length === nodes.length` in `startRun` und im Frame-Write.
8. **Compiler übersetzt jede Komponente und jeden Hook.** Keine Refs im Render, keine Mutation
   von Props, kein `??=`/`||=` in Komponenten/Hooks. Kein `memo`/`useCallback`/`useMemo` für
   Stabilität; `memo(GraphNode)` bleibt als Listengrenze (Leistung, §3.12).
9. **Effekte nur zur Synchronisation** mit Szene/DOM nach dem Commit (Optionen, Lauf starten,
   Vollbild-Fit, N10).
10. **Lebenszyklus in drei Ebenen, ohne `connect`/`dispose`:** Konstruktor ohne Seiteneffekte
    (StrictMode ruft den `useState`-Initializer doppelt), Ref-Callbacks für DOM und Listener
    (React 19 Cleanup; `bindSvg`-Cleanup bricht Kamera-Animation ab), Läufe für Engine, rAF und
    Label-Timer.
11. **Kleine Fassade.** React sieht nur drei Stores (`running`, `percent`, `hiddenLabels`), drei
    Befehle (`zoomToFit`, `zoomTo100`, `halt`), `configure`, `startRun` und die Binder. Kamera,
    LinkWriter, Labels, Ziehen und Interaktion sind privat; Tests erreichen sie über das DOM.
12. **Writer vergleichen mit ihrem letzten Stand** (Fading, `display`, Linienbreite) und
    schreiben nur Änderungen.

### 2.2 Komponentenbaum

```
GraphPage
└─ GraphView                       Container: Atome, Optionen, Modell, Szene (≤ 60 Zeilen)
   ├─ useGraphModel                Reducer graphModel.ts
   ├─ useGraphScene                new GraphScene, configure/startRun
   ├─ useFitOnFullScreen           G13
   ├─ useSelectComponentFile       N10 (Effekt wie heute, eigene Datei)
   ├─ <GraphCanvas scene nodes view …>     nur Struktur
   │  ├─ <svg ref={scene.bindSvg}>
   │  ├─ GraphDefs
   │  └─ <g ref={scene.bindZoomGroup}>    Kamera schreibt transform + CSS-Variablen
   │     ├─ GraphLinks <g ref={scene.bindLinks}>   6 leere Pfade, Szene schreibt `d`
   │     └─ GraphNodes <g ref={scene.bindNodes}>   memo(GraphNode)[]; liest hiddenLabels
   ├─ <Legend view>                (Kind von GraphCanvas wie heute)
   └─ <GraphActions scene …>       außerhalb jeder Lauf-Grenze (kein Remount)
      ├─ <StopButton>              liest scene.running
      └─ <ZoomPercentButton>       liest scene.percent (nur er rendert je Prozentwechsel)
```

### 2.3 Szene intern

```
GraphScene                     (alle Teile privat, §2.1 Regel 11)
├─ views: SavedViews           WeakMap<Graph, SavedView>, Lebensdauer = GraphView (wie heute)
├─ viewport                    Größe des svg: ResizeObserver beim Binden, synchron beim Laufstart
├─ camera: Camera              Transform, Zoomstil, Prozent, Animation (2 Modi), Fit, Restore
│  └─ gestures                 Pan, Pinch, Wheel (native Listener an svg)
├─ links: LinkWriter           Bündel, Fade-Split, 6 Pfade, Pfeilköpfe nach Linienbreite
├─ index: SceneIndex           Index-Vertrag Knoten ↔ DOM
├─ labels: LabelScheduler      250 ms nach Ende/Zoomwechsel messen; Store hiddenLabels
├─ interaction                 native Listener an g.nodes / svg (G1, G3–G7)
├─ drag: NodeDrag              d3-drag-1.x-Verhalten
└─ run?: Run                   ein Layout-Lauf: LayoutSession + Fade + fitted + ended
   └─ session: LayoutSession   Engine, rAF-Bündelung, perfStats
```

### 2.4 Datenfluss

```
viewGraphAtom ─► useGraphModel ─► state { sizeMetric, shown?: { viewGraph, model, restored, … } }
                                       │
     useLayoutEffect ─► scene.startRun({ shown, method })  ─► stop()
                                       │
   Engine-Tick ─► session (rAF) ─► nodeWriters/links.write(area?)      (kein React)
   Engine-Ende ─► write(final) ─► fit once (G17) ─► labels.schedule ─► running.set(false)
   Wheel/Pan/Fit ─► camera ─► writeFrame(group) ─► onZoom(k) ─► labels.schedule
                         └─► percent-Store ─► Prozent-Button (useSyncExternalStore)
   Klick ─► interaction ─► actions.selectNode/removeNode/openComponent (Jotai/Reducer)
                      └─► run.fade ─► writeNodeFade + links.write (kein React)
```

### 2.5 Wer schreibt was

| Was | Wer | Auslöser |
|---|---|---|
| Knotengruppen, Kreise, Labels, Icons, Preview-Kreise, Tooltip | React | Modell, Einstellungen, Auswahl, Cluster, verborgene Labels |
| 6 Link-Pfade (leere Elemente), `<g>`-Gerüst, Defs | React | einmal |
| Knoten `transform`, `display` (außerhalb Bereich, unplatziert) | `writeNodePositions` | Frame, Laufstart, neue Knoten |
| Link-Pfade `d`, Opazität der Gruppe `rest` | `LinkWriter` | Frame, Laufstart, Fading, Linienbreite |
| Zoom-Gruppe `transform`, `--qv-label-font-size`, `--qv-link-stroke-width` | `Camera.writeFrame` | Pan, Pinch, Wheel, Fit, 100 %, Restore, Laufstart |
| Knoten `opacity`, `--qv-node-fill` (indirekt) | `writeNodeFade` | Fading |
| Label `display` während des Messens | `LabelScheduler` | Messen (wie heute) |

---

## 3. Module (Ziel-API und Regeln)

Ordner: `features/graph/scene/` (neu), `features/graph/model/` (neu). Jede Datei ≤ 250 Zeilen.

### 3.1 Einstellungen – kein `resolveSettings`

- Kein Aufrufer übergibt heute `settings` an GraphView (`GraphPage.tsx:11`,
  `GraphView.test.tsx:73`, `useUrlState.test.tsx:151`). P07-S01 plant `validateSettings` (mit
  Standardwerten zusammenführen) und streicht die `?? true` (`S01-settings-store.md:22-35`).
  Ein Resolver jetzt wäre eine Zwischenschicht bis P07 → entfällt.
- core: `defaultSettings: Required<Settings>` (nur Typschärfe; Ortsregel des Nutzers: core
  braucht keins der 9 Felder, die CLI P10-S02 auch nicht).
- web, in `GraphView.tsx` exportiert:
  ```ts
  export type GraphOptions = Omit<Required<Settings>, 'fullScreen'>;   // fullScreen bleibt Atom
  // GraphViewProps: settings?: GraphOptions = defaultSettings
  ```
- Tests übergeben `{ ...defaultSettings, fade: false }`.
- Entfällt: 6× `?? true` in web, 2× in Tests; keine Datei `state/settings.ts`.

### 3.2 Modell – `model/graphModel.ts` (Reducer) + `model/useGraphModel.ts`

```ts
type GraphModelState = {
    sizeMetric: string;                // überlebt show und clear (heute State in GraphView)
    shown: Shown | undefined;          // undefined ohne viewGraph
};
type Shown = {
    viewGraph: ViewGraph;
    removedIds: readonly string[];     // G5, nur für diesen viewGraph
    nodeSizesBasedOnMetrics: boolean;
    model: ViewModel;                  // Kopie; Engine mutiert x/y
    restored: SavedView | undefined;   // A22
};
type GraphModelAction =
    | { type: 'show'; viewGraph: ViewGraph; nodeSizesBasedOnMetrics: boolean; saved: SavedViews }
    | { type: 'clear' }                               // shown undefined, sizeMetric bleibt
    | { type: 'remove'; nodeId: string }
    | { type: 'sizeBy'; metric: string };             // ohne shown: nur sizeMetric
export const graphModel = (state: GraphModelState, action: GraphModelAction): GraphModelState => …;
```

Regeln (heutiges Verhalten):
- `show` mit anderem `viewGraph`: `removedIds` leer; N11/N13: Komponenten-View +
  `componentOnly`-Metrik → `graphSettings.defaultSizeMetric`; Modell neu;
  `restored = restoreView(saved.get(graph), model.nodes, sizing)`.
- `show` mit gleichem `viewGraph`, anderem `nodeSizesBasedOnMetrics`: Modell neu,
  `restoreView` scheitert am Sizing → Layout neu (wie heute).
- `remove`/`sizeBy`: Modell neu, `placeLike(neu, alt.model.nodes)` **im Reducer** (heute im
  Effekt, Z. 152) → Knoten haben vor dem ersten Render Positionen, kein leerer Frame (§9);
  `restored` undefined.
- Gemeinsame Pipeline `buildModel(viewGraph, removedIds, sizing)` =
  `buildViewModel(withoutNodes(graph, removedIds), …)` – spätere Modell-Transformationen
  (M9: transitive Reduktion, Ordnerknoten) hängen sich hier an (§8).
- Nicht streng rein: liest engine-mutierte Positionen (`remove`/`sizeBy`) und die WeakMap der
  gespeicherten Ansichten (`show`). StrictMode-Doppelaufruf unkritisch: neue Objekte,
  `placeLike` mutiert nur die neuen Knoten.

Hook:
```ts
useGraphModel(viewGraph: ViewGraph | undefined, nodeSizesBasedOnMetrics: boolean): {
    state: GraphModelState; views: SavedViews;
    removeNode(id: string): void; sizeBy(metric: string): void;
}
```
- `useReducer`; Wechsel von `viewGraph` oder `nodeSizesBasedOnMetrics` per
  State-während-Render (`if (…) dispatch(show | clear)`), kein Effekt.
- `views = useState(() => new WeakMap())[0]`: Lebensdauer = GraphView wie heute
  (`useSavedViews`); geht als `saved` in `show` und als `SceneEnv.views` an die Szene (§3.11).
  Ein Atom brächte nichts: neue Analyse/Restore liefert ohnehin neue `Graph`-Objekte.
- Entfällt: `Removal`, `removedIds`-Ableitung, `noNodeIds`, `nodesBeforeRestartRef`,
  `keepPositions`, `built`-Memo, `useSizeMetric`-Hook. `sizeMetricOptions` zieht nach
  `GraphActions.tsx` (einziger Nutzer); `useSizeMetric.ts` wird gelöscht.

### 3.3 Container – `GraphView.tsx`

```tsx
export const GraphView = ({ createLayout = createDefaultLayout, settings = defaultSettings, measure, measureLabel }: GraphViewProps) => {
    const viewGraph = useAtomValue(viewGraphAtom);
    const selection = useAtomValue(selectionAtom);
    const graph = useGraphModel(viewGraph, settings.nodeSizesBasedOnMetrics);
    const scene = useGraphScene({ createLayout, measure, measureLabel, views: graph.views, options: settings, shown: graph.state.shown, removeNode: graph.removeNode });
    useFitOnFullScreen(scene);
    useSelectComponentFile(viewGraph);
    const [showCluster, setShowCluster] = useState(false);   // G15, bleibt über Views
    const shown = graph.state.shown;
    return (
        <div className="qv-graph-area">
            {shown && (
                <GraphCanvas scene={scene} nodes={shown.model.nodes} view={shown.viewGraph.view}
                    options={settings} showCluster={showCluster} selected={selectedIds(selection)}>
                    <Legend view={shown.viewGraph.view} />
                </GraphCanvas>
            )}
            {shown && <GraphActions scene={scene} view={…} cluster={…} sizeMetric={{ value: graph.state.sizeMetric, onChange: graph.sizeBy }} />}
        </div>
    );
};
```
- Keine Größe in React: die Szene misst das gebundene `svg` (§3.5). `.qv-graph` ist absolut
  100 % von `.qv-graph-area` (`graph.css:12-16`), also gleiche Fläche. `useElementSize.ts`
  (einziger Nutzer `GraphView.tsx:94`) entfällt, damit auch ein GraphView-Render je Resize.
- `selectedIds` als reine Funktion; der Compiler memoisiert auf `selection`.
- `GraphActions` bleibt montiert, solange ein Graph da ist (heute `viewGraph &&`, Z. 372) → kein
  Fokusverlust beim Metrikwechsel (B3).

### 3.4 Szene verbinden – `scene/useGraphScene.ts`

```ts
const [scene] = useState(() => new GraphScene({ createLayout, measure, measureLabel, views, actions }));
const { fade, highlightIndirectNodes, autoZoom, hideOverlappingLabels, text } = options;
const method = layoutKey(options);
useLayoutEffect(
    () => scene.configure({ fade, highlightIndirectNodes, autoZoom, hideOverlappingLabels, text }),
    [scene, fade, highlightIndirectNodes, autoZoom, hideOverlappingLabels, text]);
useLayoutEffect(() => (shown ? scene.startRun({ shown, method }) : undefined), [scene, shown, method]);
return scene;
```
- Deps nur aus Primitiven und `shown` (Biome `useExhaustiveDependencies`).
- `actions` sind stabil: Jotai-Setter (`selectNodeAtom`, `deselectAtom`, `componentIdAtom`) und
  `removeNode` (Reducer-Dispatch). Keine Effect-Events nötig.
- `createLayout`, `measure`, `measureLabel`, `views` gelten fest je Szene (Test-Nähte, ändern
  sich nie); heute stünde `createLayout` in den Deps (`GraphView.tsx:164`) → §9.
- `useLayoutEffect` für `startRun`: Restore von Zoom/Positionen und erster Frame vor dem Paint
  (heute `useRestoreZoom`, Layout-Effekt). Kind-Refs (svg, Zoom-Gruppe, Links, Knoten) sind zu
  diesem Zeitpunkt gebunden.
- StrictMode: start → stop → start; der Konstruktor hat keine Seiteneffekte, also ist das
  doppelte Initializer-Objekt folgenlos; eine laufende Engine.
- Größe: `startRun` liest `measure.viewport(svg)` synchron (heutiger erster Wert von
  `useElementSize`, ebenfalls vor dem Paint); ein ResizeObserver aus `bindSvg` hält die Fläche
  für Fit/Bereichsfilter aktuell, **kein Neustart** (heutige Regel ohne Deps-Trick).

### 3.5 `scene/GraphScene.ts` – Fassade

```ts
type SceneEnv = {
    createLayout: LayoutFactory;
    measure?: CameraMeasure;            // heute PanZoomMeasure (jsdom); auch Größe fürs Layout
    measureLabel?: LabelMeasure;
    views: SavedViews;                  // aus useGraphModel (§3.11)
    actions: SceneActions;
};
type SceneActions = {
    selectNode(node: SelectableNode): void;      // G1, G4 (selectNodeAtom)
    deselect(): void;                            // G7
    openComponent(id: string): void;             // G3
    removeNode(id: string): void;                // G5
};
type SceneOptions = Pick<GraphOptions, 'fade' | 'highlightIndirectNodes' | 'autoZoom' | 'hideOverlappingLabels' | 'text'>;
type RunInput = { shown: Shown; method: LayoutKey };

class GraphScene {
    readonly running: Store<boolean>;             // Stop-Button
    readonly percent: Store<number>;              // Prozent-Button (aus Camera)
    readonly hiddenLabels: Store<ReadonlySet<string>>;   // GraphNodes (aus LabelScheduler)
    bindSvg: RefCallback<SVGSVGElement>;          // Klassenfelder (Pfeilfunktionen) → stabil
    bindZoomGroup: RefCallback<SVGGElement>;
    bindLinks: RefCallback<SVGGElement>;
    bindNodes: RefCallback<SVGGElement>;
    configure(options: SceneOptions): void;
    startRun(input: RunInput): () => void;
    zoomToFit(): void; zoomTo100(): void;         // Prozent-Button, Vollbild (G13)
    halt(): void;                                 // Stop-Button
}
```
- Binder einzeln: `bindZoomGroup` gibt der Kamera die Gruppe und schreibt den aktuellen Frame;
  `bindSvg` hängt Gesten, Interaktion (svg-Teil) und ResizeObserver an; `bindNodes` die
  Knoten-Listener; `bindLinks` den LinkWriter. Ohne Gruppe schreibt die Kamera nichts, ohne svg
  gibt es keine Gesten. Cleanup von `bindSvg`: Listener weg, Kamera-Animation abbrechen (heute
  `usePanZoom.ts` beim Unmount).

Lauf (`startRun`, privat `Run`), genau in dieser Reihenfolge:
1. Zurücksetzen: `running` false, `fitted`/`ended` false, Fading aus mit
   `writeNodeFade(undefined)`, `labels.reset()` (hidden leer, Timer weg).
2. `camera.resetStyle(restoredZoomStyle(restored))` (heute `styleRun`; auch beim Engine-Wechsel,
   denn heute zählt jeder Engine-Start als neuer `run`).
3. Zoom wiederherstellen **nur, wenn `shown` neu ist** (`shown !== previousShown`): ein
   Engine-Wechsel springt nicht zurück (B4; heute `useRestoreZoom` Deps
   `[restored, restore]`). Restore löst `onZoom` → `labels.schedule()` aus wie heute
   (`GraphView.tsx:196-199`), deshalb nach Schritt 1.
4. Engine `createLayout(method, { …, ...viewport, restore: layoutRestore(restored) })`. Erst die
   Engine platziert neue Knoten (`forceSimulation(nodes)`, `forceSolver.ts:74`,
   `workerLayout.ts:39-40` „drawn before the worker answers“).
5. `links.setLinks(model.links, view)`, `writeNodePositions` + `links.write()` vollständig: ab
   hier hat jeder Knoten eine Position; große Graphen sind sofort sichtbar.
6. Engine-Listener anmelden (Tick → rAF-Frame, Ende).
7. `session.start()`: Engines können darin schon enden (restauriert ruhend,
   `forceLayout.ts:219-222`, `workerLayout.ts:98`; Fake in `useUrlState.test.tsx:120`) → das
   Ende geht nicht verloren, weil 1 und 6 davor liegen (heute `useLayout.ts:118-120`).

Danach:
- Frame (rAF, laufend): `write(area)` mit
  `area = runsInWorker(nodes) ? drawnArea(camera.transform, viewport) : undefined`.
- Ende (sofort, ohne rAF): `write()` vollständig → einmal pro Lauf einpassen, wenn
  `autoZoom && !isRestoredAtRest(restored)` (G17; misst DOM synchron, kein Effekt nötig) →
  `labels.schedule()` (G18) → `running.set(false)`, `ended = true`.
- `stop()`: Engine stoppen, rAF und Label-Timer abbrechen, Ziehen abbrechen, Ansicht speichern
  (`saveView(env.views, …)`, §3.11), wenn alle Knoten platziert. **Kein DOM-Schreiben** (§2.1
  Regel 7).

Fassade bleibt dünn: Logik in den Teilmodulen; `GraphScene.ts` verdrahtet nur (Ziel ≤ 200 Zeilen).

### 3.6 `scene/layoutSession.ts` – ersetzt `useLayout.ts`

```ts
class LayoutSession {
    constructor(engine: LayoutEngine, callbacks: { frame(): void; end(): void; running(value: boolean): void });
    start(): void; stop(): void; halt(): void;
    readonly engine: LayoutEngine;               // für NodeDrag
}
```
- Bleibt aus `useLayout`: rAF-Bündelung der Ticks, Ende schreibt sofort (rAF abbrechen),
  `running` ab erstem Tick (auch nach Ziehen), perfStats `layout.frameGap`, `layout.frameWrite`,
  `layout.startToEnd`.
- Entfällt: `version`, `run`, `ends`, `deps`, `layout.frameRender`, Rückgabewert `boolean` von
  `onFrame` (Writer kann immer schreiben, B5).
- `onEnd` wird auch der Punkt für Gütemessung (C6).

### 3.7 `scene/camera.ts`, `scene/cameraAnimation.ts`, `scene/gestures.ts` – ersetzen `usePanZoom` + `useZoomTransition` + Zoomstil in GraphView

Zustand (Felder, nie React-State):
- `transform` (logisch, für Ziehen/Bereichsfilter/Speichern), `shown` (auf dem Bildschirm),
  `style: ZoomStyle` (V5, `nextZoomStyle` bei jedem k-Wechsel), `percent: Store<number>`
  (`zoomLevel(k)`; setzt nur bei geänderter Ganzzahl → Listener nur dann).

API:
```ts
class Camera {
    readonly percent: Store<number>;
    get transform(): ZoomTransform;
    get style(): ZoomStyle;
    bindSvg(svg: SVGSVGElement | null): void;     // Gesten; null bricht Animation ab
    bindGroup(group: SVGGElement | null): void;   // schreibt aktuellen Frame beim Binden
    zoomToFit(): void; zoomTo100(): void;
    restore(transform: ZoomTransform): void;
    resetStyle(style: ZoomStyle): void;
    onZoom(listener: (k: number) => void): () => void;   // jede Änderung von k (Legacy lastZoomValue)
    onLinkWidth(listener: (width: number) => void): () => void;  // Pfeilköpfe, nur bei neuem Wert
}
```
- `onLinkWidth` feuert nur bei geändertem Wert: `nextZoomStyle` liefert beim Pan neue Objekte
  mit gleichen Werten (`zoomMath.ts:136-146`).
- Einziger Schreibweg `writeFrame(group, { transform, labelFontSize, linkStrokeWidth })`:
  `transform`-Attribut + 2 CSS-Variablen. GraphCanvas rendert `transform`/`style` der
  Zoom-Gruppe nicht (B1).
- `percent` nur in `ZoomPercentButton`: `useSyncExternalStore(scene.percent.subscribe,
  scene.percent.get)` → Fit-Animation zeigt Prozent mit (wie heute, Z. 383), rendert nur den
  Button (B2).
- Animation `animate(to, { duration, ease, mode })`, höchstens eine laufende:
  - `mode: 'target'` (Wheel, 100 ms, `easeOut`): logische Transform sofort aufs Ziel; der
    Bildschirm gleitet **vom gezeigten Frame** (zwei schnelle Wheel-Schritte), Transform und
    beide Größen (Labelgröße, Linienbreite) interpoliert (`useZoomTransition.ts:20-24`);
    `onZoom` einmal (heute `usePanZoom.ts:139` + `useZoomTransition`).
  - `mode: 'follow'` (Fit/100 %, 250 ms, `easeCubicInOut`): startet **von der logischen
    Transform** (`usePanZoom.ts:270`), die je Frame folgt; `onZoom` je Frame
    (`usePanZoom.ts:224`).
  - Abbrechen einer `target`-Animation schreibt den logischen Frame sofort (kein Einfrieren):
    heute setzen Hintergrund-`pointerdown`, Strg- und anderer Button `transition=false`, der
    Layout-Effekt springt aufs Ziel (`usePanZoom.ts:210`, `useZoomTransition.ts:66-71`).
  - Pan, Pinch, Restore: sofort, laufende Animation abbrechen (wie oben).
- `gestures.ts` aus `usePanZoom`: native `pointerdown` an `svg` (Pan, Pinch), `wheel`
  (`passive: false`); d3-zoom-1.x-Verhalten unverändert (Wheel um Zeiger, kein
  Doppelklick-Zoom, Strg/anderer Button → nichts, dritter Finger → nichts, `suppressNextClick`
  nach Pan, Strg+Wheel zoomt (A12)). Liest das **aktuell gebundene** `svg` je Bewegung, nicht
  das vom Gestenbeginn.
- `CameraMeasure` = heutiges `PanZoomMeasure`/`browserMeasure` (Tests ohne Layout).
- Kein `??=`/`||=` nötig (Klasse, nicht vom Compiler übersetzt; trotzdem lesbar halten).
- Zeilen: `camera.ts` ≤ 200, `cameraAnimation.ts` ≤ 80, `gestures.ts` ≤ 200.

### 3.8 `scene/sceneIndex.ts` – Index-Vertrag

```ts
export const nodeGroups = (layer: SVGGElement): HTMLCollection;              // children
export const nodeAt = (layer: SVGGElement, nodes: readonly VisualNode[], target: EventTarget | null):
    { node: VisualNode; group: SVGGElement; part?: 'overlay'; fn?: number } | undefined;
export const labelOf = (group: SVGGElement): SVGTSpanElement | null;        // text > tspan:first-child
```
- `nodeAt`: `target.closest('g.node')` → `indexOf.call(layer.children, group)` → `nodes[i]`;
  `closest('[data-function]')` → `fn`; `closest('[data-part="overlay"]')` → `part`.
- Einzige Stelle, die den Vertrag kennt; Writer, Labels und Interaktion benutzen sie.

### 3.9 Writer – `scene/nodeWriters.ts`, `scene/linkWriter.ts`

`nodeWriters.ts` (aus `canvas/nodePositions.ts`):
- `writeNodePositions(layer, nodes, area?)`: wie heute; **unplatzierte Knoten** (`x`/`y`
  undefined) → `display: none` (B5; ersetzt `placed`/`noNodes`/`noLinks`).
- `writeNodeFade(layer, nodes, fade?)`: `group.style.opacity = opaque ? '' : fadeOpacity` bzw.
  `''` ohne Fading; indirekte Knoten `--qv-node-fill: var(--qv-graph-indirect-fill)`, sonst
  entfernen. NodeShape-Hauptkreis `fill: var(--qv-node-fill, <Cluster-/Typfarbe>)`.
- Beide vergleichen mit dem zuletzt geschriebenen Stand je Gruppe (WeakMap wie heute `hidden`)
  und schreiben nur Änderungen → weniger JS und weniger Style-Invalidierung bei „anderer
  Knoten“ und Fade-in (§4).
- `fadeTransition` am Knoten bleibt (React-Style, ändert sich nie).

`linkWriter.ts` (aus `GraphLinks`):
```ts
class LinkWriter {
    bind(layer: SVGGElement | null): void;        // 2 Gruppen × 3 Pfade in fester Reihenfolge
    setLinks(links: readonly VisualLink[], view: View): void;
    setFade(opaque: ReadonlySet<VisualLink> | undefined): void;   // Fade-Split wie useFadeSplit
    setStrokeWidth(width: number): void;          // Pfeilköpfe (camera.onLinkWidth)
    write(area?: Bounds): void;
}
```
- Bündel (`bundleLinks`) nur neu bei neuen Links oder geänderter opaker Menge (gleiche Menge →
  nichts tun); Frames schreiben nur `d`.
- Gruppe `rest`: `style.opacity = fadeOpacity` beim Fading, sonst `''`; Transition bleibt.
- Links mit unplatziertem Ende überspringen (`linkPathData`).
- `GraphLinks.tsx` rendert nur `<g ref={scene.bindLinks}>` mit 2 × 3 leeren `<path>` und
  statischen Styles; kein `memo`, keine Props außer `bind`.

### 3.10 Fading – `scene/fade.ts`

- Aus `useFade`: `fadeGraph` (rein, bleibt), `fadeTransition` (Konstante, zieht hierher),
  `FadeState` pro Lauf: `fadeTo(id)`, `fadeIn()`, `dragging`-Sperre.
- Optionen `fade`/`highlightIndirectNodes` aus `configure`; `fade` aus → sofort `fadeIn`.
- Anwenden: `writeNodeFade` + `links.setFade` + `links.write()`; 0 React-Renders.
- Neustart = neuer Lauf → Fading aus (heute `focus.run`).

### 3.11 Gespeicherte Ansichten (A22) – `savedViews.ts`

- `views` (WeakMap) aus `useGraphModel` (§3.2), Lebensdauer = GraphView wie heute. Ersetzt
  `useSavedViews` (Ref im Render); kein Atom (neue Analyse/Restore liefert neue `Graph`-Objekte,
  `selectViewGraph.ts`, `runAnalysis.ts:51`).
- Speichern in `Run.stop()` (Szene): `saveView(env.views, graph, nodes, { running: !ended,
  transform: camera.transform, zoomStyle: camera.style, sizing })`; heute `useSaveView`
  (Layout-Effekt-Cleanup bei neuem `nodes`/Unmount).
- Reine Funktionen bleiben: `placeLike`, `isPlaced`, `restoreView`, `layoutRestore`,
  `isRestoredAtRest`, `restoredZoomStyle`; neu `saveView`.
- Entfällt: `useSavedViews`, `useSaveView`, `useRestoreZoom`.

### 3.12 Zeichnen – `canvas/*`

`GraphCanvas.tsx`:
```ts
type GraphCanvasProps = {
    scene: Pick<GraphScene, 'bindSvg' | 'bindZoomGroup' | 'bindLinks' | 'bindNodes' | 'hiddenLabels'>;
    nodes: readonly VisualNode[];
    view: View;
    options: Pick<GraphOptions, 'text' | 'currentSizeMetricErrorHighlighting'>;
    showCluster: boolean;
    selected: ReadonlySet<string>;
    children?: ReactNode;               // Legend
};
```
- Entfällt: `links`, `zoom`, `canvasRef`/`GraphCanvasHandle`/`move`, `svgRef`, `zoomGroupRef`,
  `events`, `highlight`, `labels`, `GraphZoom`, `zoomFrame`, `zoomGroupStyle`, `unscaled`,
  `setGroup`, Aufruf von `useZoomTransition`.
- Bleibt: Defs-Ids (`useId`), `GraphDefsContext`, Hatch-Pattern.
- Kein `biome-ignore`: native Listener, keine JSX-Handler (Biome meldet ungenutzte
  Unterdrückungen). Tastaturzugang (P08-S07) später als roving tabindex auf derselben Ebene.

`GraphNodes.tsx`: `<g ref={scene.bindNodes} className="nodes">`, `hidden =
useSyncExternalStore(scene.hiddenLabels.subscribe, scene.hiddenLabels.get)`, rendert
`memo(GraphNode)` je Knoten. Kein `memo` an GraphNodes, kein `useCallback`, kein Writer.

`GraphNode.tsx` Props, alle flach (05-konventionen §5 „unter memo flache Props“): `node`,
`view`, `text`, `currentSizeMetricErrorHighlighting`, `selected`, `fill?`, `stroke?`
(Cluster, Strings wie heute `GraphNodes.tsx:82-83`), `labelHidden`. Kein `paint`-Objekt:
`clusterPaint` liefert je Aufruf ein neues Objekt (`core/src/rules/color.ts:105-116`) und
bräche `memo` bei jeder Auswahl. Entfällt: `events`, `opacity`, `fill` (indirekt), `labelRef`,
`on()`.
- `memo` bleibt: der Compiler memoisiert `nodes.map(…)` als Ganzes, nicht pro Element → ohne
  `memo` rendert jede Auswahl 1.500 Knoten (B6). Kommentar am `memo` mit diesem Grund.

`NodeShape.tsx`: `data-part="overlay"` am Overlay-Kreis; Hauptkreis-Fill über
`var(--qv-node-fill, …)`; Prop `onOverlayClick` entfällt. Innerer Ring ist kein Overlay
(Klick dort nur Fading, wie heute).

`PreviewCircles.tsx`: `data-function={index}` je Kreis; `onClick` entfällt.

### 3.13 Interaktion – `scene/interaction.ts`

Native Listener, gebunden in `bindNodes`/`bindSvg` (React 19 Ref-Callback mit Cleanup).

| Ereignis | Ziel | Verhalten (wie heute) |
|---|---|---|
| `pointerdown` an `g.nodes` | Knoten | `drag.start(node, event)` (links, ohne Strg), `stopPropagation` → kein Pan |
| `pointerdown` an `svg` | Hintergrund | Pan/Pinch (`gestures`) |
| `click` an `g.nodes` | `fn` (Preview) | `selectNode({ id, label, type, report })` (G4, Q5), dann `fadeTo(node)`; Strg entfernt nichts |
| | `part === 'overlay'` | Strg → `removeNode(node.id)`, kein Fading, `stopPropagation` (G5); sonst `selectNode(node)` (G1), dann `fadeTo(node)` |
| | übriger Knoten (Ring, Icons) | `fadeTo(node)` |
| `click` an `svg` | `target === svg` | `fadeIn()` + `deselect()` (G7) |
| `dblclick` an `g.nodes` | Knoten | `id.startsWith('/') && functions.length ≥ 1` → `openComponent(id)` (G3) |
| `pointerover`/`pointerout` an `g.nodes` | Knoten ≠ `nodeAt(relatedTarget)` | mit Strg: Enter → `fadeTo`, Leave → `fadeIn` (G6); `relatedTarget === null` = Leave |

- Reihenfolge-Prüfung im Klick: erst `fn`, dann `part`, dann Knoten (ein Listener statt
  Bubbling über drei).
- Klick nach Pan/Ziehen: `suppressNextClick` (Capture an `window`) greift vor den Listenern
  (unverändert).
- `scene/nodeDrag.ts` aus `useNodeDrag`: Engine aus `run.session.engine`, Transform aus
  `camera.transform`, `svg` aus der aktuellen Bindung; `dragging` → `run.fade` (kein Fading
  beim Ziehen).

### 3.14 Labels – `scene/labels.ts`

```ts
class LabelScheduler {
    readonly hidden: Store<ReadonlySet<string>>;
    configure(enabled: boolean, measure: LabelMeasure): void;
    schedule(): void;      // 250 ms debounce (legacy debouncedHideOverlappingLabels)
    reset(): void;         // Laufstart: hidden leer, Timer weg
    cancel(): void;
}
```
- Auslöser: Ende des Laufs (auch nach Ziehen) und `camera.onZoom` (k-Wechsel).
- Messen: über `sceneIndex` (`labelOf(group)` je Gruppe, Reihenfolge = `nodes`), alle Labels
  vor dem Messen zeigen, danach alte `display` zurück (wie heute); `hiddenLabels(rects)` (rein,
  zieht nach `scene/labelCollision.ts`); gleiche Menge → kein `set` (kein Render).
- Ohne `text` oder mit `hideOverlappingLabels` aus: nichts messen, `hidden` leer.
- Entfällt: `useLabelCollision.ts`, `labelRef`, `refsRef`, `labelsRef`, `byDocumentOrder`.

### 3.15 Kleine Hooks und Stores

- `scene/store.ts`: `createStore<T>(initial): Store<T>` mit `get`, `set` (nur bei `!Object.is`),
  `subscribe` (für `useSyncExternalStore`). ≤ 30 Zeilen.
- `useFitOnFullScreen(scene)` (in `scene/useGraphScene.ts`): Effekt auf
  `fullScreenAtom`, nicht beim Mount, auch ohne Auto-Zoom → `scene.zoomToFit()` (G13;
  Fläche ändert sich erst mit dem Commit).
- `useSelectComponentFile(viewGraph)` (`features/graph/useSelectComponentFile.ts`): der heutige
  N10-Effekt (Z. 264) unverändert, `fileOf(id)` = `id.split('#')[0]` als benannte Funktion.
  Bewusst kein Schreib-Atom: Popstate während laufender Analyse und erneutes Mounten wählen die
  Datei heute; ein Atom verlöre beides (Review I5).

### 3.16 GraphActions

- Props: `scene: Pick<GraphScene, 'running' | 'percent' | 'zoomToFit' | 'zoomTo100' | 'halt'>`,
  `view`, `cluster`, `sizeMetric`.
- `StopButton` und `ZoomPercentButton` als eigene kleine Komponenten in `GraphActions.tsx`,
  jede mit ihrem `useSyncExternalStore`: ein Store oben in GraphActions würde je Prozentwechsel
  (≈ 15 je Fit) Select, Schalter und Tooltips mitrendern. Stop: `onClick = scene.halt`;
  Prozent: `zoomTo100`/`zoomToFit`.
- `sizeMetricOptions` aus `useSizeMetric.ts` hierher.
- Zurück-Button setzt weiter `componentIdAtom` (unverändert).

---

## 4. Leistung – Ziele und Messung

Messaufbau wie P08 A2: generiertes verwobenes Projekt, 1.500 Knoten, 4.517 Kanten (LCG Seed 42),
JS-Zeit per `MessageChannel`, Style/Layout per erzwungenem `getBBox`/`offsetHeight`;
Zähler über `qualivis.info()` (`perfStats`).

| Vorgang | Heute | Ziel |
|---|---|---|
| Pan, Renders pro Bewegung (auch hineingezoomt) | 1 (GraphView + GraphCanvas) | 0 |
| Fit-Animation, Renders | ≈ 15 | nur `ZoomPercentButton` (je Prozentwechsel), 0 sonst |
| Wheel-Schritt, Renders | 1 | nur `ZoomPercentButton` |
| Resize, Renders | 1 GraphView (`useElementSize`) | 0 |
| Fade-Klick, JS | 10–14 ms | ≤ 6 ms; getrennt messen: `fadeGraph`, Link-Write, Knoten-Write |
| Fade-in, JS | 5–6 ms | ≤ 5–6 ms (Writer schreiben nur Änderungen) |
| anderer Knoten im Fading, JS | 7–9 ms | ≤ 6 ms |
| Style/Layout beim Fading | 17–19 ms | < 17 ms (nur geänderte Gruppen) |
| Fade-Klick, React-Renders | 1.500 GraphNode + GraphLinks | 0 (Auswahl rendert 2 GraphNode, s. u.) |
| Auswahl-Klick, GraphNode-Renders | 2 (alt + neu) | 2 |
| Layout-Frame schreiben | 5,3 ms | ≤ 5,3 ms |
| Neustart Entfernen/Metrik | alle Gruppen neu + leerer Frame | Gruppen per Key wiederverwendet, kein leerer Frame |
| Engine-Wechsel | DOM wiederverwendet | DOM wiederverwendet (kein Remount) |
| Start bis Ende | 1,43 s | unverändert |

Zähler, die Tests prüfen: `render.GraphView`, `render.GraphNodes`, `render.GraphNode`,
`render.GraphLinks`, `render.ZoomPercentButton`; neue Zeitmessungen `fade.apply`,
`labels.measure` (bleibt).

---

## 5. Verhalten, das gleich bleiben muss (Checkliste)

- [ ] G1 Klick auf Overlay wählt Knoten, Fading auf Knoten
- [ ] G3 Doppelklick auf Komponente mit Funktionen öffnet Komponenten-View; ohne Graph nichts
- [ ] G4 Klick auf Preview-Kreis wählt Funktion (ohne Icons, Q5), Fading auf Knoten; Strg
      entfernt nichts
- [ ] G5 Strg+Klick entfernt Knoten nur in diesem Graphen, kein Fading, Neustart von Positionen;
      bleibt über Neustarts, anderer Graph zeigt alle
- [ ] G6 Strg-Hover fadet, Verlassen mit Strg zeigt alles (auch über Kind-Elemente des Knotens)
- [ ] G7 Klick auf Hintergrund: Fading aus, Auswahl null
- [ ] G13 Vollbild-Wechsel passt ein, auch ohne Auto-Zoom
- [ ] G15 Cluster-Farben, Zustand bleibt beim View-Wechsel
- [ ] G17 Fit nach erstem Ende jedes Laufs (auch Engine-Wechsel) mit Auto-Zoom; spätere Enden
      nicht; restaurierte ruhende Ansicht behält Zoom
- [ ] G18 Label-Kollision 250 ms nach Ende/Zoomwechsel, Tooltip, alle Labels vor Messung sichtbar,
      Neustart zeigt alle bis zum neuen Ende, Setting aus → keine
- [ ] N10 Komponenten-View wählt Datei (auch per URL, auch wenn das Ergebnis später kommt)
- [ ] N11/N13 Komponenten-View: `componentOnly`-Metrik → Standard
- [ ] §12 Fading: indirekte Knoten hell gefüllt, Setting „fade“ aus → kein Fading, kein Fading
      beim Ziehen, Links blenden zurück
- [ ] V5 Labelgröße/Linienbreite gekappt beim Hineinzoomen, behalten beim Herauszoomen;
      Neustart → Standard; Restore → gespeichert; Pfeilköpfe folgen der Linienbreite
- [ ] A12 Strg+Wheel zoomt Graph
- [ ] A22 Ansicht kommt mit Positionen und Zoom zurück; neue Analyse/andere Metrik → neu;
      Engine-Wechsel springt nicht auf den gespeicherten Zoom zurück
- [ ] P08-S09 Frames ohne React-Render; Stop-Button hält Layout an; große Graphen: außerhalb des
      Bereichs während Worker-Layout ausgelassen
- [ ] Zoom-Anzeige animiert während Fit mit
- [ ] Wheel: zwei schnelle Schritte, Pan direkt nach Wheel, Ziehen direkt nach Wheel wie heute
- [ ] Layout nimmt Größe beim Start, Resize startet nicht neu
- [ ] Großer Graph (Worker) ist sofort mit Startpositionen sichtbar, nicht erst nach der ersten
      Antwort des Workers
- [ ] Engine-Wechsel (Flow an/aus) ohne Reload, alte Engine gestoppt, gleiche Knotenobjekte
- [ ] StrictMode: eine laufende Engine; Unmount stoppt alle
- [ ] Modell ist Kopie, Analyse-Ergebnis bleibt ohne Positionen
- [ ] Pan vs. Drag: Hintergrund pannt, Knoten zieht ohne Pan; Klick nach Pan unterdrückt
- [ ] Metrik-Select behält Fokus nach Wechsel

---

## 6. Tests

### 6.1 Regeln (Nutzer, 22.11.2026; gelten für den ganzen Umbau)

- Alte Tests aus `d173a26^` **nicht** zurückholen. Neu und knapp schreiben, gegen die neue API.
- Nicht aufblähen: ein Test pro beobachtbarem Verhalten (IDs aus §5), nicht pro Codepfad.
- Snapshots erlaubt, wo sie Tests kürzer machen: `toMatchInlineSnapshot` für kleines Markup,
  `toMatchSnapshot`/`toMatchFileSnapshot` für größeres (Legende, SVG eines kleinen Graphen,
  Reducer-Zustand). Ein Snapshot ersetzt mehrere Einzel-`expect`s auf dasselbe Markup.
- Nicht eigens testen: offensichtlichen Programmfluss, Weiterreichen von Props,
  Aufruf-Reihenfolge, was ein anderer Test oder Snapshot schon abdeckt.
- Keine Tests, die Implementierung spiegeln (Teststrategie §1); Render-Zähler (`perfStats`) nur
  für die Leistungsziele §4.
- SVG-Snapshots über einen kleinen Serialisierer mit sortierten Attributen
  (`test/svgSnapshot.ts`): Attribute, die die Szene schreibt (`transform`, `style`), ändern
  sonst die Reihenfolge und machen den Snapshot unruhig.
- `06-teststrategie.md` §1/§4 werden entsprechend angepasst (§7).

### 6.2 Testdateien (Ziel)

| Datei | Inhalt | Form |
|---|---|---|
| `model/__tests__/graphModel.test.ts` | show (neu, Restore A22, N11/N13, gleiches Graph + anderes Sizing), clear, remove (G5, bleibt über Neustart, anderer Graph alle, Positionen übernommen), sizeBy, Modell ist Kopie | reine Funktion; 1 Snapshot des Zustands |
| `__tests__/GraphView.test.tsx` | Integration mit Fake-Engine und echten Klicks: Zeichnen + G17 (erstes Ende, ohne Auto-Zoom, restaurierte ruhende Ansicht, Engine-Wechsel ohne Zoom-Sprung B4), Frames ohne Render, Stop, StrictMode, Neustart setzt Fading/Labels/Zoomstil zurück und behält Gruppen, G1, G3, G4 (+ Strg nichts), G5, G6, G7, G13, G18, N10 (auch Ergebnis später), Fokus des Metrik-Selects (B3). Dazu: **Index-Vertrag** nach Strg+Klick auf einen mittleren Knoten (jede `g.node` hat die Transform ihres Knotens; Klick, Hover und Label treffen den richtigen); **Render behält Szenen-Writes** (Fading, dann Auswahl-Klick: Opazität und Transform bleiben); **Unmount im Lauf** → `vi.getTimerCount() === 0`, kein rAF offen | 1 Datei-Snapshot des gezeichneten Mini-Graphen |
| `scene/__tests__/camera.test.ts` | aus `usePanZoom.test.tsx`: Pan/Pinch/Wheel/Fit/100 % schreiben ins DOM, Prozent-Store, V5-Kappung, Restore, `onZoom`, beide Animationsmodi (2 Wheel-Schritte, Pan/Ziehen nach Wheel), Strg+Wheel (A12), Klick nach Pan unterdrückt, aktuelles svg nach Neubindung | ohne React, jsdom-DOM |
| `scene/__tests__/layoutSession.test.ts` | aus `useLayout.test.tsx`: rAF-Bündelung, Ende sofort, Status, halt, stop | Fake-Engine, ohne React |
| `scene/__tests__/nodeWriters.test.ts` | `writeNodePositions` (Bereich, unplatziert), `writeNodeFade` | DOM-Attribute |
| `scene/__tests__/linkWriter.test.ts` | aus `GraphLinks.test.tsx`: Pfade, Fade-Split, Linienbreite, unplatzierte Enden | Inline-Snapshot der 6 `d` |
| `scene/__tests__/labels.test.ts` | 250 ms, gleiche Menge kein Set, reset, aus | ohne React; reine Kollision in `scene/__tests__/labelCollision.test.ts` (verschoben) |
| `scene/__tests__/nodeDrag.test.ts` | aus `useNodeDrag.test.tsx` | ohne React |
| `scene/__tests__/fade.test.ts` | `fadeGraph` (direkt, indirekt, aus), Ziehen-Sperre | ohne React; Ablauf im Graph über `GraphView.test` |
| `canvas/__tests__/GraphCanvas.test.tsx` | Struktur, Defs-Ids, Cluster, Hatch | 1–2 Inline-Snapshots statt Einzelprüfungen; Kamera-/move-Fälle → Szenen-Tests |
| `canvas/__tests__/GraphNode.test.tsx` | ohne events/opacity; `data-part`, `data-function` | bestehend kürzen |
| `__tests__/Legend.test.tsx` | Legende (heute ohne Test) | 1–2 Datei-Snapshots (App-/Komponenten-View) |
| `__tests__/GraphActions.test.tsx` | Prozent/Stop über Szenen-Stores; Fit rendert nur `ZoomPercentButton` (`render.*`) | bestehend anpassen |
| `canvas/__tests__/GraphCanvas.golden.test.tsx` | `scene` als Prop, Lauf mit träger Fake-Engine (`startRun`), damit der LinkWriter die Pfade schreibt; **Prüfung der Zahl durchgezogener/gestrichelter Linien bleibt** (heute Z. 163-171) | anpassen; erwartete Abweichung: Attribute `data-part`/`data-function`, `fill: var(--qv-node-fill, …)` |
| `app/__tests__/useUrlState.test.tsx` | Fake-`LayoutFactory` (Z. 120) auf neue Signatur `(method, options)` | anpassen |
| `test/reactCompiler.test.ts` | Compiler-Prüfung §6.3 | ein Test |
| gelöscht | `useLayout.test.tsx`, `useNodeDrag.test.tsx`, `useSizeMetric.test.ts`, `zoom/__tests__/usePanZoom.test.tsx`, `canvas/__tests__/useFade.test.tsx` (→ fade in GraphView.test + `fadeGraph`-Fälle in `scene/__tests__/fade.test.ts`), `canvas/__tests__/GraphLinks.test.tsx`, `lib/__tests__/useStableHandlers.test.ts`, Tests von `useElementSize` falls vorhanden | Inhalt wandert wie oben |

### 6.3 Prüfungen

- [ ] Sicherheitsnetz zuerst: neuer `GraphView.test.tsx` (Fälle, die heute schon gelten) gegen
      `0f8a492` grün; danach Umbau ohne Änderung der Erwartungen außer §9.
- [ ] `pnpm check` grün; `pnpm test:legacy-dom` wie bisher (Fehler nur an Klassen/Attributen).
- [ ] Compiler-Prüfung als Vitest-Test `apps/web/src/test/reactCompiler.test.ts`
      (`@vitest-environment node`): Babel mit Compiler-Plugin und `logger` über
      `src/**/*.{ts,tsx}` ohne Tests, erwartet kein `CompileError`/`CompileSkip`. Läuft in
      `pnpm check`, keine Config-Änderung, keine neue Abhängigkeit (`@babel/core` und
      `babel-plugin-react-compiler` stehen schon in `apps/web/package.json:23,33`). Ein Skript
      unter `tools/` fände sie nicht (pnpm strikt; tools ohne Abhängigkeiten, 03-architektur §1).

---

## 7. Dateien

| Datei | Änderung |
|---|---|
| `features/graph/GraphView.tsx` | Container ≤ 60 Zeilen |
| `features/graph/useSelectComponentFile.ts` | neu (N10-Effekt aus GraphView) |
| `features/graph/model/graphModel.ts`, `model/useGraphModel.ts` | neu |
| `features/graph/scene/GraphScene.ts` | neu (Fassade, Lauf) |
| `features/graph/scene/useGraphScene.ts` | neu (+ `useFitOnFullScreen`) |
| `features/graph/scene/camera.ts`, `cameraAnimation.ts`, `gestures.ts` | neu (aus `zoom/usePanZoom.ts`, `zoom/useZoomTransition.ts`) |
| `features/graph/scene/layoutSession.ts` | neu (aus `useLayout.ts`) |
| `features/graph/scene/nodeDrag.ts` | neu (aus `useNodeDrag.ts`) |
| `features/graph/scene/fade.ts` | neu (aus `canvas/useFade.ts`) |
| `features/graph/scene/labels.ts` | neu (aus `labels/useLabelCollision.ts`) |
| `features/graph/scene/interaction.ts`, `sceneIndex.ts`, `store.ts` | neu |
| `features/graph/scene/nodeWriters.ts` | neu (aus `canvas/nodePositions.ts`) |
| `features/graph/scene/linkWriter.ts` | neu (Logik aus `canvas/GraphLinks.tsx`) |
| `features/graph/canvas/GraphCanvas.tsx` | nur Struktur, Props §3.12 |
| `features/graph/canvas/GraphNodes.tsx`, `GraphNode.tsx`, `NodeShape.tsx`, `PreviewCircles.tsx`, `GraphLinks.tsx` | §3.12 |
| **verschieben** nach `scene/` (mit Tests) | `canvas/linkPaths.ts` (+ unplatzierte Enden überspringen; `point` aus `nodePositions.ts` inline), `zoom/zoomMath.ts`, `zoom/pointerGesture.ts`, `labels/labelCollision.ts` → Ordner `zoom/` und `labels/` entfallen; `GraphDefs.tsx` importiert `arrowMarker` aus `scene/linkPaths` |
| `features/graph/savedViews.ts` | `saveView`; Hooks weg |
| `features/graph/GraphActions.tsx` | `StopButton`, `ZoomPercentButton`, `sizeMetricOptions` |
| `features/graph/layout/createLayout.ts` | `layoutKey(options)`, `LayoutFactory(method, options)` (§8) |
| `packages/core/src/model/settings.ts` | `defaultSettings: Required<Settings>` |
| `packages/core/test/golden/rules.golden.test.ts` | `?? true` weg |
| `app/useDebugConsole.ts` | nur falls Zähler sich ändern (`layout.frameRender` weg) |
| `app/__tests__/useUrlState.test.tsx` | Fake-`LayoutFactory` neue Signatur |
| `test/reactCompiler.test.ts`, `test/svgSnapshot.ts` | neu (§6.1, §6.3) |
| **löschen** (Bestätigung mit dem Plan) | `useLayout.ts`, `useNodeDrag.ts`, `useSizeMetric.ts`, `useElementSize.ts`, `zoom/usePanZoom.ts`, `zoom/useZoomTransition.ts`, `labels/useLabelCollision.ts`, `canvas/useFade.ts`, `canvas/nodePositions.ts`, `lib/useStableHandlers.ts` + zugehörige Tests (§6.2) |
| bleiben | `layout/*` (außer `createLayout.ts`), `GraphDefs.tsx` (Import), `Legend.tsx`; `drawnArea` liegt in `zoomMath.ts:52` (zieht mit), nicht in `largeGraph.ts` |
| `docs/migration/00-grundlagen/05-konventionen.md` | §5: „Keine Klassen“ + Ausnahme „imperativer Code ohne React in `features/graph/scene/`“ |
| `docs/migration/00-grundlagen/07-entscheidungen.md` | ADR-021 (§9.1) |
| `docs/migration/00-grundlagen/06-teststrategie.md` | §1: offensichtlichen Programmfluss nicht eigens testen; §4: Datei-Snapshots erlaubt, wo sie Tests kürzen |
| `docs/migration/phasen/P08-haertung/README.md`, `grosse-graphen-und-layout.md` | Szene, Writer, Delegation, Messwerte §4 |
| `docs/migration/00-grundlagen/03-architektur.md` | Feature-Struktur Graph, falls dort beschrieben |

---

## 8. Erweiterbarkeit: spätere Layout-Verfahren (nicht jetzt, Feature-Freeze)

Bezug: `docs/migration/phasen/P08-haertung/grosse-graphen-und-layout.md` C4 (M1–M9), C5, C6.

- Jetzt (ohne neues Verhalten): `layoutKey(options): LayoutKey` in `layout/createLayout.ts`
  liefert heute `'force' | 'flow'` aus `colaLayout`; `LayoutFactory` wird von
  `(flowLayout: boolean, options)` (`createLayout.ts:12`) zu `(method: LayoutKey, options) =>
  LayoutEngine`. GraphView/GraphScene kennen nur den Schlüssel → ein neues
  Verfahren ändert nur `layout/`.
- Keine Fähigkeits-Flags: Die Szene bleibt verfahrensneutral, die Naht ist `LayoutEngine` +
  `LayoutKey`. Der Vertrag deckt M7 (Schichtlayout, einmalig) schon ab: eine Engine darf in
  `start()` enden, `drag` verschiebt den Knoten und meldet einen Tick.
- Startpositionen (M3 „Strukturierter Start statt Spirale“): Startstufe im Solver
  (`LayoutSolver`/`forceSolver`), nicht in Szene/React; `LayoutRestore` bleibt der Weg für
  gespeicherte Positionen.
- Mehrstufig (M4), Gruppen (M5): nur Solver/Worker; `LayoutOptions` trägt Gruppen generisch.
- Modell-Transformationen (M9: transitive Reduktion, Ordnerknoten): Pipeline `buildModel` im
  Reducer (§3.2), nicht Layout.
- Worker-Schwelle `runsInWorker` bleibt die einzige Größenregel; Bereichsfilter gilt für jedes
  Verfahren.
- Gütemessung (C6): `LayoutSession`-Ende in der Szene.

---

## 9. Bewusste Abweichungen

| Punkt | Heute | Nach Umbau | Bewertung |
|---|---|---|---|
| Neustart Entfernen/Metrik | alle Gruppen neu, ≥ 1 leerer Frame (`noNodes`) | Positionen vor erstem Render (`placeLike` im Reducer), Gruppen bleiben | sichtbar besser, kein Aufblitzen |
| Neustart, während gefadet ist | Gruppen neu montiert, sofort voll sichtbar | Gruppen bleiben, blenden über `fadeTransition` (250 ms) zurück | sanfter, kein Aufblitzen |
| `createLayout`-Prop ändert sich | Neustart (Deps `GraphView.tsx:164`) | fest je Szene | nur Test-Naht, ändert sich nie |
| Setting `fade` aus → an | Fokus bleibt (`useFade.ts:66`) | Fokus weg | erst ab P07 erreichbar (Einstellungen) |
| Setting `hideOverlappingLabels` aus → an | gemessene Menge bleibt (`useLabelCollision.ts:120`) | neu gemessen beim nächsten Ende/Zoom | erst ab P07 erreichbar |
| DOM-Attribute | – | `data-part="overlay"`, `data-function`, `fill: var(--qv-node-fill, …)` | Golden-DOM-Test zeigt diese Abweichung |
| StrictMode (nur Dev) | simuliertes Unmount speichert Ansicht mit `running: true` | gleich | unverändert, notiert |
| Neustart innerhalb von 100 ms nach einem Mausradschritt | Bildschirm gleitet weiter zu den neuen Größen | Übergang endet sofort am Ziel (`resetStyle`) | kaum sichtbar (Review 3, M11) |
| Engine-Wechsel bei ruhend wiederhergestellter Ansicht | neue Engine endet sofort, legt nicht neu aus | gleich | unverändert, erst ab P07 erreichbar; in P07-S03 notiert (Review 3, M12) |

Entschieden (Nutzer, 22.11.2026):
- Architektur GraphScene (§2).
- Alte Tests nicht zurückholen, neu und knapp schreiben (§6.1); gilt auch für die Legende.
- ADR anlegen (§9.1).
- Einstellungen: nur web braucht sie (§3.1); nach Review 2 ganz ohne Resolver (P07 liefert
  vollständige Einstellungen).

### 9.1 ADR-021 (Entwurf, wird mit dem Umbau in `07-entscheidungen.md` eingetragen)

Thema: die Grundregeln §2.1 als Projektregel, damit spätere Änderungen sie nicht wieder
aufweichen.

```
### ADR-021 Graph-Ansicht: imperative Szene, React nur für Struktur
**Kontext:** GraphView vereinte Modell, Layout, Kamera, Interaktion und Zeichnen (391 Zeilen) und
hielt den Layout-Lauf an fünf Stellen von Hand nach (`run`-Vergleiche, Refs). Pan, Fit-Animation
und Fading renderten bis zu 1.500 Knoten; der React Compiler übersprang acht Dateien (ADR-020).
**Entscheidung (Nutzer, 22.11.2026):**
- `GraphScene` (TypeScript ohne React) besitzt Kamera, Layout-Lauf, Writer, Labels, Ziehen und
  Ereignisse. React rendert Struktur (welche Knoten, wie sie aussehen) und liest Szenenwerte nur
  per `useSyncExternalStore`, wo sie angezeigt werden.
- Was sich pro Frame ändert (Positionen, Kamera, Fading), schreiben Writer direkt ins DOM.
- Ein Layout-Lauf ist `scene.startRun()` → `stop`; Lauf-Zustand lebt im Lauf-Objekt.
- Modellwechsel sind ein Reducer; Ereignisse per Delegation an einer Ebene; ein Index-Vertrag
  (`children[i]` ↔ `nodes[i]`) in `sceneIndex.ts`.
- Jede Komponente und jeder Hook muss der Compiler übersetzen (`test/reactCompiler.test.ts`);
  `memo` nur als Listengrenze (`GraphNode`, flache Props).
- Klassen sind in `features/graph/scene/` erlaubt (Ausnahme zu 05-konventionen §5 „Keine
  Klassen“): imperativer Code mit eigenem Lebenszyklus, ohne React.
**Folgen:** Neue Layout-Verfahren und Startpositionen ändern nur `layout/`. Die Szene ist ohne
React testbar. Imperativer Code ist auf `scene/` begrenzt; Komponenten bleiben rein.
```

---

## 10. Umsetzung (ein Change, interne Reihenfolge)

1. Neuen `GraphView.test.tsx` (§6.2, Fälle, die heute gelten) schreiben, gegen `0f8a492` grün.
2. `defaultSettings: Required<Settings>` (core), `GraphOptions`, Reducer + Test.
3. Verschieben nach `scene/` (§7); `scene/store.ts`, `sceneIndex.ts`, `nodeWriters.ts`,
   `linkWriter.ts` + Tests.
4. `camera.ts`, `cameraAnimation.ts`, `gestures.ts` + Test.
5. `layoutSession.ts`, `nodeDrag.ts`, `fade.ts`, `labels.ts`, `interaction.ts` + Tests.
6. `GraphScene.ts`, `useGraphScene.ts`, `useFitOnFullScreen`.
7. Canvas-Komponenten auf Struktur (§3.12), `memo` nur an GraphNode.
8. GraphView als Container, `useSelectComponentFile`, GraphActions (`StopButton`,
   `ZoomPercentButton`).
9. `layoutKey`/`LayoutFactory` (§8, ohne neues Verfahren), Fake in `useUrlState.test.tsx`.
10. Alte Dateien löschen (§7), `knip`.
11. `test/reactCompiler.test.ts`; Lauf ohne Befund.
12. Messung §4 im Browser (1.500 Knoten), Werte in P08-Doku.
13. Doku (§7, ADR-021, Teststrategie), `pnpm check`, `pnpm test:legacy-dom`.
14. Unabhängiges Review des Codes (nur lesen), Befunde einarbeiten.

Definition of Done:
- [ ] Checkliste §5 vollständig, jede ID durch einen Test oder Snapshot (§6.2) abgedeckt
- [ ] Ziele §4 erreicht oder Abweichung begründet (Messwerte in P08-Doku)
- [ ] `test/reactCompiler.test.ts` grün: keine übersprungene Komponente/Hook in `apps/web/src`
- [ ] Dev-Prüfung des Index-Vertrags (§2.1 Regel 7) schlägt in keinem Test an
- [ ] `pnpm check` grün, `knip` ohne neue Befunde
- [ ] Keine `run`-Vergleiche, keine Refs im Render, kein `useStableHandlers`, keine
      Event-Handler-Props an GraphNode/NodeShape/PreviewCircles
- [ ] GraphView ≤ 60 Zeilen, keine Quelldatei im Graph-Feature > 250 Zeilen (Tests
      ausgenommen; `layout/__tests__/forceLayout.test.ts` hat heute 398)

---

## 11. Unabhängiges Review (22.11.2026) – Stand der Einarbeitung

Status: ✔ am Code nachgeprüft, ○ plausibel. Alle Punkte sind in §1–§10 eingearbeitet.

| # | Befund | Wo eingearbeitet |
|---|---|---|
| B1 ✔ | `zoomStyle` als React-State rendert hineingezoomt bei jedem Pan/Fit-Frame | §3.7 (Stil nur in Kamera), §1.6 |
| B2 ✔ | `percent` ändert sich je Wheel-Schritt und Fit-Frame | §3.7, §3.16 (Store nur im Button) |
| B3 ✔ | GraphActions in gekeyter Lauf-Komponente → Fokusverlust | entfällt (kein Remount), §3.3, §5 |
| B4 ✔ | Engine-Wechsel würde gespeicherten Zoom erneut anwenden | §3.5 Schritt 3 (`shown !== previousShown`) |
| B5 ✔ | `placed`/`version` lesen engine-mutierte Objekte im Render | §3.9 (Writer verbirgt unplatzierte), §3.6 |
| B6 ✔ | ohne `memo(GraphNode)` rendert jede Auswahl alle Knoten | §3.12, §2.1 Regel 8 |
| I1 ✔ | Neustart baut DOM schon heute neu | §1.6, §9 |
| I2 ✔ | Wheel und Fit führen die logische Transform verschieden | §3.7 (`mode`) |
| I3 ✔ | Fade schreibt alle Link-Pfade | §4 (≤ 6 ms) |
| I4 ○ | `final` doppelt geschrieben | §3.5 Schritte 6–7 (ein Schreiben am Ende) |
| I5 ✔ | N10 als Atom verliert Fälle | §3.15 (Effekt bleibt, eigene Datei) |
| I6 ○ | Reducer-Lücken (`clear`, Sizing-Wechsel, `sizeMetric`) | §3.2 |
| I7 ✔ | `labelRef` liest Refs im Render | §3.14 (Messen über Index) |
| I8 ○ | Snapshots/Golden-Test/fehlende Testdateien | §6.2, §9 |
| I9 ○ | offene Oder-Stellen; `useMemo` für WeakMap | festgelegt; §3.2 `useState`-WeakMap (Review 2 I1) |
| I10 ✔ | Zeilenlimit, Compiler-Check fehlt im Repo | §3.7 Aufteilung, §6.3 (Vitest-Test), §7 |
| I11 ○ | Key `colaLayout` fest, Naht für M7/M9 | §8, §3.2 |
| S1–S7 | Zählung Jotai, `Omit<…,'fullScreen'>`, Delegations-Details, Fit-Ausnahme, Tests, altes svg, StrictMode | §1.1, §3.1, §3.13, §2.1 Regel 9, §6.2, §3.7, §9 |

## 12. Zweites unabhängiges Review (22.11.2026) – Stand der Einarbeitung

Alle Punkte am Code nachgeprüft (✔) oder plausibel (○); alle eingearbeitet.

| # | Befund | Wo eingearbeitet |
|---|---|---|
| X1 ✔ | Positionen vor der Engine geschrieben → große Graphen bis zur Worker-Antwort unsichtbar | §3.5 Schritte 4–5, §5 |
| X2 ✔ | `paint`-Objekt bricht `memo(GraphNode)` | §3.12 flache Props |
| X3 ✔ | Golden-Test ohne Lauf zeichnet keine Links | §6.2 (Lauf mit träger Fake-Engine) |
| I1 ✔ | `savedViewsAtom` unnötig, Quelle der Map offen | §3.2, §3.11 (`useState`-WeakMap), §9 Zeile entfällt |
| I2 ✔ | `resolveSettings` ist eine Zwischenschicht bis P07-S01 | §3.1, §3.3 |
| I3 ✔ | `tools/compiler-check.mjs` findet Babel nicht | §6.3 Vitest-Test |
| I4 ✔ | 05-konventionen §5 „Keine Klassen“ | §7, ADR-021 |
| I5 ✔ | Reihenfolge in `startRun` (Restore-Labels, Ende in `start()`) | §3.5 Schritte 1–7 |
| I6 ✔ | `connect` leer, Fassade zu breit, Teilbindung offen | §2.1 Regeln 10–11, §3.4, §3.5 |
| I7 ✔ | Fade-Ziele unvollständig | §4, §3.9 (Writer vergleichen) |
| I8 ○ | Prozent-Store oben in GraphActions rendert alles | §3.16 `ZoomPercentButton` |
| I9 ✔ | `clear` verliert `sizeMetric` | §3.2 `{ sizeMetric, shown? }` |
| I10 ○ | Index-Vertrag während des Commits | §2.1 Regel 7, DoD |
| I11 ✔ | fehlende Tests (Index, Render behält Writes, Unmount, useUrlState) | §6.2 |
| Minor | `drawnArea`-Ort, `linkPaths`-Import, `biome-ignore`, Deps, `createLayout`, Animation, weitere Abweichungen, Regel 3, `frame(running)`, DoD-Zeilen, Snapshot-Rauschen, `lastRestored`, Fähigkeits-Flags | §7, §3.12, §3.4, §9, §3.7, §2.1, §3.6, §10, §6.1, §3.5, §8 |
| Größe | Szene misst das svg selbst, `useElementSize` entfällt | §3.3, §3.4, §4 |

## 13. Umsetzung und drittes Review (22.11.2026)

Umgesetzt in einem Stück; `pnpm check` grün. Abweichungen vom Plan:
- `StopButton.tsx`, `ZoomPercentButton.tsx` als eigene Dateien (Konvention: eine Komponente pro
  Datei) statt in `GraphActions.tsx` (§3.16).
- Zeilenziele: `GraphView.tsx` 97 Zeilen (Komponente ≈ 50; Typen `GraphOptions`/`GraphViewProps`
  stehen in der Datei), `camera.ts` 247, `GraphScene.ts` 247 (Lauf in `scene/layoutRun.ts`);
  alle unter der harten Grenze 250.
- Kanten-Cache: der LinkWriter merkt sich die Pfaddaten je Kante; ein Fade setzt nur neu zusammen
  (Messung: Kanten 4,7 → 0,9 ms, Fade-Klick 10–14 → 5,3 ms).
- `GraphCanvas`/`GraphNodes` destrukturieren `scene`: sonst hält der Compiler das Objekt, dessen
  Member an `ref` gehen, selbst für eine Ref und überspringt die Komponente.

Drittes Review, alle Punkte am Code geprüft und eingearbeitet:

| # | Befund | Umsetzung |
|---|---|---|
| I1 | Verdrahtung ohne Test (Ziehen, Bereichsfilter, Fläche, Engine-Wechsel, Pfeilköpfe) | GraphView-Test: Ziehen ohne Pan und Fading, Neustart beim Ziehen, Engine-Wechsel, Pfeilköpfe; `scene/__tests__/GraphScene.test.tsx`: großer Graph |
| I2 | Compiler-Test bestünde auch ohne Übersetzung | prüft zusätzlich übersetzte Dateien (`CompileSuccess`) |
| I3 | Plan nennt den Reviewer | entfernt |
| M1 | Laufende ohne `dragEnd` → Knoten bleibt gepinnt | `NodeDrag.cancel` vor `session.stop` |
| M3 | `running` öffentlich beschreibbar | `Store<boolean>` |
| M4 | `pointerover` sucht Knoten ohne Strg | Strg zuerst |
| M5 | gleicher Fokus bündelt neu | `Fading` schreibt nur bei geändertem Fokus/Option |
| M6 | ein Objekt je Kante und Frame | zwei wiederverwendete Puffer |
| M7 | Linienbreite schreibt alle Kanten je Zeigerbewegung | einmal je Frame (`writeLinksSoon`) |
| M8 | Umgebung der Szene fest | an `SceneEnv`/`GraphViewProps` dokumentiert |
| M9 | `startRun` ohne Schutz vor laufendem Lauf | stoppt ihn; `stop` idempotent |
| M10 | Modell bleibt nach `clear` gehalten | `bindNodes`-/`bindLinks`-Cleanup lässt los |
| M11, M12 | Abweichung bzw. alter Fall | §9, P07-S03 |
| M13 | P07-Karten zeigen auf gelöschte Dateien | angepasst |
| M14 | `fittedRef` | `fullScreenRef` |
| M15 | Gleitkomma-Rauschen im Snapshot | `svgMarkup` rundet auf drei Stellen |
| M2, M16 | Zeilenziele, Dateiaufteilung | oben unter Abweichungen |
