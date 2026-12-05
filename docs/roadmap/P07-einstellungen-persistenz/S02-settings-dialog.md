# P07-S02 – Einstellungsdialog, Schalter, Dialog-Baustein

Abhängig von: P07-S01 · Umfang M

## Ziel
Zahnrad rechts in der Toolbar öffnet „Settings“ mit sieben Schaltern; „Cancel“ verwirft, „Save“
übernimmt.

## Kontext
Schalter in dieser Reihenfolge (Label links, Schalter rechts):

| Label | Schlüssel | Standard |
|---|---|---|
| Vertical flow layout | `flowLayout` | `true` |
| Hide overlapping labels | `hideOverlappingLabels` | `true` |
| Fade out disconnected nodes on selection | `fade` | `true` |
| Show indirect connected nodes (eingerückt 16 px) | `highlightIndirectNodes` | `true` |
| Highlight nodes with errors/warnings based on the currently selected size metric (Tooltip identisch) | `currentSizeMetricErrorHighlighting` | `false` |
| Auto zoom to fit | `autoZoom` | `true` |
| Node sizes based on metrics | `nodeSizesBasedOnMetrics` | `true` |

Nicht im Dialog: `text` (Labels anzeigen) und `fullScreen` (über den Graph-Button).

## Dateien
`Dialog`, `Switch` und `Button` aus `common-components` (dort ergänzen, was fehlt; im Showcase
zeigen), `apps/web/src/features/settings/SettingsDialog.tsx` (+ Test), `apps/web/src/app/Toolbar.tsx`.

## Schritte
1. `Dialog` mit `title="Settings"` und den Knöpfen in `footer`; Escape und Schließen = Cancel.
   Startfokus auf „Save“.
2. Je Einstellung ein `Switch` mit `label`, kontrolliert aus dem Formularzustand.
3. `SettingsDialog`: lokaler Formularzustand = Kopie der aktuellen Einstellungen beim Öffnen;
   Schalter in der Reihenfolge der Tabelle. „Cancel“ schließt ohne Änderung, „Save“
   (`variant="primary"`) → `updateSettingsAtom` mit dem Formular und schließen.
4. Toolbar: rechts ein Icon-`Button` mit Icon `settings`, `aria-label="Settings"` → Dialog öffnen.
5. Tests (mit `renderWithState`, Startwerte per `initial(settingsAtom, …)`, `06-teststrategie.md` §2):
   Dialog zeigt sieben Schalter mit den Labels in Reihenfolge und aktuellen Werten;
   Umschalten + Cancel ändert nichts; Umschalten + Save speichert (`store.get(settingsAtom)` +
   `localStorage`); Escape = Cancel; Fokus startet auf „Save“.

## Akzeptanzkriterien
- [ ] Dialog wie beschrieben, Aussehen der Basis-Komponenten.
- [ ] Tests grün; `pnpm check` grün.

## Fallstricke
- jsdom unterstützt `HTMLDialogElement.showModal` je nach Version nur teilweise – im Test bei Bedarf
  `showModal`/`close` auf dem Prototyp stubben (nur im Test-Setup).

## Commit-Vorschlag
`feat(web): add settings dialog`
