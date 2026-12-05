# P07-S05 – Analyse speichern/wiederherstellen, Drop-Overlay

Abhängig von: P07-S04 · Umfang M

## Ziel
Die letzte Analyse überlebt ein Neuladen (inkl. `?id=`-Deep-Link), und auf die Graph-Ansicht kann ein
neuer Ordner gezogen werden („Drop files here“).

## Kontext
- Architektur §5 (Persistenz)

## Dateien
`apps/web/src/state/analysisPersistence.ts` (+ Test), `apps/web/src/features/upload/DropOverlay.tsx`
(+ CSS, + Test), `GraphPage.tsx`, `App.tsx`.

## Schritte
1. `analysisPersistence`:
   - `saveAnalysis(result)` → `writeJson('analysis', { version: 1, fileMap, appGraph, report })`.
     Aufruf nach erfolgreicher Analyse **und** bei `pagehide`.
     Bei `false` → Snackbar (S04-Text), nur einmal pro Sitzung.
   - `loadAnalysis()` → validiert `version === 1` und Grundstruktur; sonst `undefined`.
2. Start (`App`): gespeicherte Analyse vorhanden → `analysisAtom` = `done` mit Ergebnis,
   `view = 'graph'`, `componentId` aus der URL (`useUrlState`). Keine gespeicherte Analyse →
   Upload-Ansicht. Toolbar-Titel → Upload-Ansicht, Analyse bleibt.
3. `DropOverlay`: Graph-Seite nutzt `useFileDrop`; während des Ziehens Overlay („Drop files here“,
   `rgba(0,0,0,.55)`, 32 px weiß, zentriert, `pointer-events: none`, `z-index 999`). Drop → `runAnalysis`
   (setzt Auswahl zurück: `deselect()`). Monorepo: Hat der Drop mindestens zwei App-Kandidaten,
   braucht es dieselbe App-Auswahl wie in der Upload-Ansicht (`ProjectChoice`), hier mit dem
   `Dialog` aus S02. Vorher mit dem Nutzer klären: ob sie mit dem Dialog auch in der Upload-Ansicht
   ein Pop-up wird und ob sie gespeichert wird (O19).
4. Neue Analyse ersetzt die gespeicherte.
5. Tests: Speichern/Laden-Rundlauf (`toEqual`); defekte/alte Daten → `undefined`; Start mit
   gespeicherter Analyse und `?id=` öffnet die Komponenten-Ansicht; Drop auf Graph-Seite startet
   Analyse; Overlay sichtbar nur beim Ziehen.

## Akzeptanzkriterien
- [ ] Neuladen in der Komponenten-Ansicht bleibt dort (Deep-Link funktioniert).
- [ ] `realworld` passt in `localStorage` (Größe der gespeicherten Daten in `STATUS.md` notieren).
- [ ] Tests grün; `pnpm check` grün.

## Fallstricke
- Das gespeicherte Objekt enthält den Quelltext aller Dateien – bei großen Projekten kann die Größe
  das Limit überschreiten → Meldung, kein Absturz.

## Commit-Vorschlag
`feat(web): persist analysis and support dropping onto the graph page`
