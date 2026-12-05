# P07-S04 – Snackbar und einmalige Hinweise

Abhängig von: P07-S03 · Umfang S

## Ziel
Eine Snackbar zeigt Hinweise (8 s, optional mit Aktion). Der Tipp zum Doppelklick erscheint je
Browser nur einmal; Fehler (Analyse, Speichern) werden ebenfalls als Snackbar gezeigt.

## Dateien
`Toast` aus `common-components`, `apps/web/src/state/snackbarAtoms.ts` (+ Test),
`apps/web/src/lib/onceFlags.ts` (+ Test), Anbindung in `App`, `GraphView`, `runAnalysis` (Fehler).

## Schritte
1. `snackbarAtom` + Schreib-Atom `showSnackbarAtom`: `show({ message, action?: { label, run },
   durationMs = 8000 })`; eine Meldung gleichzeitig (neue ersetzt alte).
2. Ein `Toast` für die aktuelle Meldung, `duration` aus der Meldung; schließt nach Dauer, Aktion oder
   Schließen. Aussehen und Platz der Basis-Komponente.
3. `onceFlags`: `runOnce(key, fn)` → wenn `qualivis.once.<key>` fehlt: setzen und `fn()` ausführen.
   Schlüssel: `toastDoubleClickComponent`.
4. Tipp: Klick auf eine Komponente mit Funktionen → einmalig „Tip: You can double click a component
   that has inner functions to open it!“ (ohne Aktion).
5. Fehler: `runAnalysis`-Fehler → Snackbar „Analysis failed: …“ (ersetzt die Fehlerzeile mit
   `role="alert"` in `UploadView.tsx`); Speicherfehler (S05) → „Could not save the analysis in this
   browser (storage full or disabled).“
6. Tests: Tipp nur einmal (zweiter Klick zeigt nichts); Snackbar verschwindet nach 8 s (Fake-Timer).

## Akzeptanzkriterien
- [ ] Texte wie oben.
- [ ] Tests grün; `pnpm check` grün.

## Commit-Vorschlag
`feat(web): add snackbar, one-time tips and error messages`
