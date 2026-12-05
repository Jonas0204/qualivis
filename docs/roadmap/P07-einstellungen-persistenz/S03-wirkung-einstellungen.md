# P07-S03 – Wirkung aller Einstellungen

Abhängig von: P07-S02 · Umfang M

## Ziel
Jede Einstellung wirkt wie in der Tabelle; Speichern startet den Graph neu (außer reiner
Vollbild-Wechsel → nur „Zoom to fit“).

## Wirkungstabelle (Abnahmegrundlage)

| Einstellung | Wirkung | Prüfbar durch |
|---|---|---|
| `flowLayout` | Fluss-Layout: d3-force mit Fluss-Regeln (an) / reines Kraft-Layout (aus) | Komponententest mit Engine-Spion |
| `hideOverlappingLabels` | Label-Kollision an/aus | `scene/__tests__/labels.test.ts`, GraphView-Test |
| `fade` | Ausblenden bei Klick/Strg+Hover an/aus | `scene/__tests__/fade.test.ts`, GraphView-Test |
| `highlightIndirectNodes` | Indirekte Knoten bleiben sichtbar + `#fafafa`-Füllung | Test |
| `currentSizeMetricErrorHighlighting` | Klassen `warn`/`error` an Overlay/innerem Kreis | Test |
| `autoZoom` | Einpassen nach erstem Layout-Ende | Test (Fake-Engine) |
| `nodeSizesBasedOnMetrics` | bei aus: Größe fest 48; Icons und Warnstufen bleiben | Test |
| `fullScreen` | Seitenspalten aus, danach Einpassen, **kein** Neustart | Test |
| `text` | (nicht im Dialog) Labels anzeigen | – |

## Schritte
1. `GraphView` liest `settingsAtom`. Änderung **nur** von `fullScreen` → `zoomToFit()` nach
   dem nächsten Frame; jede andere Änderung → Graph neu aufbauen und Layout neu starten
   (`autoZoom` greift erneut).
2. `GraphView` bekommt die Einstellungen bisher als Prop `settings` (Standard `defaultSettings`)
   und reicht sie an `GraphCanvas` (Darstellung) und über `useGraphScene` an die Szene weiter
   (`scene.configure`, Layout-Schlüssel `layoutKey`). Die Prop durch `settingsAtom` ersetzen und
   fehlende Wirkungen nachziehen. Bekannte Lücke: Wechselt `flowLayout` bei einer ruhend
   wiederhergestellten Ansicht, bekommt die neue Engine `restore: { running: false }`, endet sofort
   und legt nicht neu aus; `restore` nur für ein neu gezeigtes Modell übergeben (`GraphScene.startRun`).
3. Je Zeile der Tabelle ein Verhaltenstest (jsdom, Fake-Engine; Einstellung per
   `initial(settingsAtom, { ...defaultSettings, <schalter>: … })`, Änderung während des Tests per
   `act(() => store.set(settingsAtom, …))`).

## Akzeptanzkriterien
- [ ] Alle Zeilen der Tabelle getestet und im Browser nachvollzogen.
- [ ] `pnpm check` grün.

## Fallstricke
- Engine-Wechsel, Größenmetrik und Entfernen behalten die Positionen (`keepPositions` und
  `placeLike` in `GraphView`). „Node sizes based on metrics“ baut ein neues Ansichtsmodell und
  startet heute von vorn; beim Anschluss an `settingsAtom` wie bei der Größenmetrik vorher
  `keepPositions()` aufrufen.

## Commit-Vorschlag
`feat(web): apply all settings`
