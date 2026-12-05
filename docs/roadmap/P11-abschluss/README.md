# P11 – Abschluss

> Kompakte Karten; vor Beginn verfeinern (S00).

## S00 – Phase verfeinern (S)

## S01 – Dokumentation (S)
- Root-`README.md` final („Qualivis“: Zweck, Screenshot, Bedienung, Entwicklung auf Windows/macOS,
  Architekturbild). Keine Klarnamen; kein Lizenzabschnitt (privat).
- `CONTRIBUTING.md`: Konventionen, Snapshot-Regeln, Befehle.

## S02 – Babel 8 (L, Frist: vor Juni 2027)
- Babel 7 bekommt Sicherheitsupdates bis Juni 2027. Babel 8 ändert AST-Formen (dynamischer Import →
  `ImportExpression`, TS-Knoten-Umbenennungen) und entfernt `pipelineOperator: minimal`.
  1. Spike in eigenem Branch: Babel 8 + escomplex – welche AST-Knoten ändern sich, welche
     Parser-Plugins entfallen?
  2. Anpassungen im Kern (`parser.ts`, `traverseHelper.ts` React.lazy-Erkennung, ggf. escomplex-Patch
     für neue Knotentypen).
  3. Snapshot-Diff auswerten: jede Abweichung erklären, dann mit `pnpm test:update` übernehmen.
- Hängt mit der Frage zusammen, ob escomplex durch eine eigene Berechnung der Metriken ersetzt wird
  (Risiko RI17).
