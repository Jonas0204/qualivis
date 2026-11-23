# P07-S02 – Einstellungsdialog, Schalter, Dialog-Baustein

Meilenstein M4 · Abhängig von: P07-S01 · Umfang M

## Ziel
Zahnrad rechts in der Toolbar öffnet „Settings“ mit den sieben Schaltern in Altsystem-Reihenfolge;
„Cancel“ verwirft, „Save“ übernimmt.

## Kontext
- Funktionsinventar §7 (Labels exakt, Reihenfolge, Einrückung, Tooltip)
  (Dialog, Schalter, Farben)
- Altcode: `components/settings-modal/*`, `app.component.ts:30-39`

## Dateien
`Dialog`, `Switch` und `Button` aus `common-components` (dort ergänzen, was fehlt; im Showcase
zeigen), `apps/web/src/features/settings/SettingsDialog.tsx` (+ Test), `apps/web/src/app/Toolbar.tsx`.

## Schritte
1. `Dialog` mit `title="Settings"` und den Knöpfen in `footer`; Escape und Schließen = Cancel.
   Startfokus auf „Save“ (wie Altsystem). Aussehen der Basis-Komponente, nicht das Material-Aussehen.
2. Je Einstellung ein `Switch` mit `label`, kontrolliert aus dem Formularzustand.
3. `SettingsDialog`: lokaler Formularzustand = Kopie der aktuellen Einstellungen beim Öffnen
   (kontrolliert); Schalter in Reihenfolge §7; „Show indirect connected nodes“ mit 16 px Einrückung;
   „Highlight nodes …“ mit identischem `title`. „Cancel“ schließt ohne Änderung,
   „Save“ (`variant="primary"`) → `updateSettingsAtom` mit dem Formular und schließen.
4. Toolbar: rechts ein Icon-`Button` mit Icon `settings`, `aria-label="Settings"` → Dialog öffnen.
5. Tests (mit `renderWithState`, Startwerte per `initial(settingsAtom, …)`, `06-teststrategie.md` §2):
   Dialog zeigt sieben Schalter mit exakten Labels in Reihenfolge und aktuellen Werten;
   Umschalten + Cancel ändert nichts; Umschalten + Save speichert (`store.get(settingsAtom)` +
   `localStorage`); Escape = Cancel; Fokus startet auf „Save“.

## Akzeptanzkriterien
- [ ] Verhalten wie Altsystem, Aussehen der Basis-Komponenten.
- [ ] Tests grün; `pnpm check` grün.

## Fallstricke
- jsdom unterstützt `HTMLDialogElement.showModal` je nach Version nur teilweise – im Test bei Bedarf
  `showModal`/`close` auf dem Prototyp stubben (nur im Test-Setup).

## Commit-Vorschlag
`feat(web): add settings dialog with slide toggles`
