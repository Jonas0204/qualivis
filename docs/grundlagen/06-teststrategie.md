# Teststrategie

## 1. Grundsatz

Tests prüfen **Verhalten**, nicht Implementierungsdetails. Ein guter Test beantwortet: „Was
beobachtet ein Nutzer bzw. ein Aufrufer, wenn …?“ Schlechte Tests prüfen, ob eine interne
Funktion aufgerufen wurde, oder spiegeln den Code nur wider.

| Gut | Schlecht |
|---|---|
| „Knoten mit `sloc.physical = 170` (Schwelle 200) bekommt `warn = true` und Icon `warning/warn`“ | „`getNodeIcons` wurde einmal aufgerufen“ |
| „Klick auf ‚Save‘ speichert `flowLayout: false` in `localStorage['qualivis.settings']`“ | „`setState` wurde mit X aufgerufen“ |
| „Nach Doppelklick auf ‚App‘ zeigt der Graph 11 Knoten und die URL enthält `?id=`“ | Snapshot der ganzen Seite |

Ein Test pro beobachtbarem Verhalten, nicht pro Codepfad. Offensichtlichen Programmfluss
(Weiterreichen von Props, Aufruf-Reihenfolge) nicht eigens testen, wenn ein Verhaltenstest oder
Snapshot ihn schon abdeckt.

## 2. Testebenen

```
                 ┌──────────────┐
                 │  E2E (P09)   │  wenige: Hauptflüsse
                 └──────────────┘
            ┌───────────────────────┐
            │ Komponenten (jsdom)   │  Rollen und Labels
            └───────────────────────┘
      ┌─────────────────────────────────┐
      │ Snapshots der Testprojekte      │  zeigen jede Änderung am Ergebnis
      └─────────────────────────────────┘
 ┌───────────────────────────────────────────┐
 │ Unit (reine Funktionen in core, lib, state) │  schnell, viele, Grenzfälle
 └───────────────────────────────────────────┘
```

| Ebene | Werkzeug | Ort | Läuft in `pnpm check` |
|---|---|---|---|
| Unit | Vitest (node) | `packages/core/src/**/*.test.ts`, `apps/web/src/{lib,state}/**/*.test.ts` | ja |
| Snapshots der Testprojekte | Vitest `toMatchFileSnapshot` | `packages/core/test/*.snapshot.test.ts`, `apps/web/src/**/*.snapshot.test.tsx`, Dateien in `testdata/snapshots/` | ja |
| Komponenten | Vitest (jsdom) + Testing Library + user-event + `TestProvider` (Jotai) | `apps/web/src/**/*.test.tsx` | ja |
| Snapshot | Vitest `toMatchInlineSnapshot`/`toMatchSnapshot` | bei reinen Anzeige-Bausteinen | ja |

### Zustand im Test: `TestProvider` (Jotai)

Komponenten lesen geteilten Zustand aus Jotai-Atomen. Damit jeder Test mit einem bekannten,
isolierten Zustand startet, laufen alle Komponenten- und Hook-Tests über die Testhilfen aus
`apps/web/src/test/`.

- `TestProvider` = Jotai-`Provider` (eigener Store) + `useHydrateAtoms`, das die Startwerte vor dem
  ersten Rendern setzt (Muster aus der Jotai-Testanleitung).
- `initial(atom, value)` erzeugt einen Startwert; TypeScript prüft, dass der Wert zum Atom passt.
- `renderWithState(ui, { initialValues, store })` → `{ store, user, …render }`;
  `renderHookWithState(hook, { initialValues, store })` → `{ store, …renderHook }`.

```tsx
const { store, user, getByRole } = renderWithState(<SomeComponent />, {
  initialValues: [initial(someAtom, someValue)],
});
await user.click(getByRole('button', { name: 'Save' }));
expect(store.get(someAtom)).toEqual(expectedValue);
```

Regeln:
1. Jeder Test hat seinen eigenen Store (Standard von `renderWithState`). Nie den globalen
   Jotai-Default-Store benutzen und nie Atome zwischen Tests „aufräumen“.
2. Startwerte gehören in `initialValues`, nicht in ein `store.set` nach dem Rendern, sonst rendert
   die Komponente zuerst mit dem Standardwert. `act(() => store.set(…))` nur, um eine Änderung
   **während** des Tests zu simulieren. `useHydrateAtoms` setzt jeden Wert pro Store nur einmal;
   andere Startwerte brauchen einen neuen Store, kein erneutes Rendern.
3. Geprüft wird, was der Nutzer sieht (Rollen, Texte, Attribute), und mit `store.get(…)` der
   gespeicherte Zustand, nicht interne Funktionsaufrufe.
4. Reine Atom-Logik (abgeleitete Atome, Schreib-Atome, `runAnalysis(project, appDir, store)`) braucht kein
   React: `const store = createStore(); store.set(…); expect(store.get(…))…`.
5. `atomWithStorage` schreibt beim Hydrieren in `localStorage`. Deshalb leert `src/test/setup.ts` ab
   P07-S01 nach jedem Test auch `localStorage`.

## 3. Snapshots der Testprojekte

Für `mini` und `realworld` (`testdata/fixtures/`) liegen die Ergebnisse als JSON in
`testdata/snapshots/<fixture>/`:

| Datei | Inhalt |
|---|---|
| `report.json`, `filemap.json`, `appgraph.json` | Analyse-Ergebnis |
| `views.json` | Darstellung der App-Ansicht und jeder Komponenten-Ansicht: Größe, Warnung, Cluster, Icons, Vorschaukreise, Kanten |
| `panels.json` | Code-Quality-Panel jedes Knotens |

Sie sind kein Maßstab für „richtig“, sondern zeigen, **was sich ändert**. Eine Änderung am Kern
oder an den Regeln macht den Test rot; ist sie gewollt (z. B. neue Syntax wird erkannt), werden die
Dateien mit `pnpm test:update` neu geschrieben. Der Diff der JSON-Dateien gehört in den Review und
wird im Commit erklärt. Ob ein neuer Wert richtig ist, prüft ein eigener kleiner Test (z. B. "`a ?? b`
erhöht die zyklomatische Komplexität um 1").

In der CI schreibt Vitest keine fehlenden Snapshot-Dateien, dort schlägt der Test fehl. Lokal legt
Vitest eine fehlende Datei still an; neue Snapshot-Dateien gehören deshalb in denselben Commit.
Andere Datei- und Inline-Snapshots (einzelne Komponenten) aktualisiert
`pnpm exec vitest run -u <datei>`.

## 4. Snapshots kleiner Bausteine – wann ja, wann nein

Ja: kleine, reine Anzeige-Bausteine mit festem Markup (Legende, Metrik-Balken, Icon-Beschreibung,
SVG-Knoten für einen festen Eingabeknoten). Inline-Snapshots bevorzugen (im Review sichtbar).
Größeres festes Markup (Legende, SVG eines kleinen Graphen) als Datei-Snapshot
(`toMatchFileSnapshot`), wo er mehrere Einzelprüfungen ersetzt; SVG über `test/svgSnapshot.ts`
mit sortierten Attributen, weil die Szene Attribute nach React schreibt.
Nein: ganze Seiten, Komponenten mit Zufall/Zeit, große Graphen. Snapshot-Änderungen werden im
Review begründet, nie blind aktualisiert (`-u` nur nach Prüfung).

## 5. Befehle

| Befehl | Inhalt |
|---|---|
| `pnpm test` | alle Vitest-Projekte (Unit, Snapshots, Komponenten) |
| `pnpm test:snapshots` | nur die Snapshot-Tests der Testprojekte |
| `pnpm test:update` | Snapshot-Dateien der Testprojekte nach einer gewollten Änderung neu schreiben, danach den Diff prüfen |
| `pnpm exec vitest --project web` | nur Web-Tests (Entwicklung, Watch-Modus) |