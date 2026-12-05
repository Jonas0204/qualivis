# P08 – Härtung und Qualität

**Ziel:** Die Codebasis wird robuster, strenger typisiert, besser getestet, barrierearm, sicher
konfiguriert und auch für große Projekte flüssig.

> Die Karten sind bewusst kompakt. **Vor Beginn** wird jede Karte zu einer eigenen Datei
> `Sxx-….md` ausgearbeitet (Schritt S00), weil sich bis dahin Details aus der Umsetzung ergeben.

## S00 – Phase verfeinern (S)
Karten S01–S09 als Einzeldateien ausarbeiten, Notizen aus `STATUS.md` einarbeiten, mit dem Nutzer
abstimmen.

## S01 – Kern: `noImplicitAny` und Report-Typen (M)
- `packages/core/tsconfig.src.json`: `noImplicitAny: true`. Fehler in den Analyse-Dateien mit
  Typannotationen beheben (Parameter-Typen wie `path: NodePath<t.ClassDeclaration>`; bei Unklarheit
  `NodePath`).
- `model/report.ts` präzisieren (Methoden-, Klassen-, Modul-Report gemäß escomplex-Struktur, siehe
  `testdata/snapshots/mini/report.json`); Index-Signaturen entfernen, wo möglich. Das `any` am Feld
  `report` in `model/graph.ts` entfällt.
- **Abnahme:** Snapshots unverändert, `pnpm check` grün.

## S02 – Kern: Analyse-Dateien im Biome-Override auf Projektstand bringen (M)
- Die Dateien im Biome-Override (`02-qualitaetskriterien.md` §1) formatieren und die Lint-Regeln
  einschalten (heute etwa 120 Meldungen: Arrow-Funktionen, `!`, `any`, Komplexität). Danach den
  Override entfernen.
- Pro Datei: umbauen → Snapshots → Diff-Review. Ändert sich ein Snapshot, ist das eine
  Verhaltensänderung: erklären oder zurücknehmen.

## S03 – Fixture `features` und Fall-Tests der Erkennung (M)
- `testdata/fixtures/features/src/` mit je einer kleinen Datei pro Erkennungsfall der
  `traverse*`-Dateien (z. B. `export default withRouter(Comp)`, `React.lazy(loadX)` mit Identifier,
  Re-Export eines Default-Imports, `PureComponent`, `React.PureComponent`, Getter/Setter,
  `connect()` mit/ohne Argument, TS-Typannotation als Komponentenabhängigkeit,
  `index.js`-Auflösung, absolute Imports über `/src/`, `useCallback` in Funktionskomponente,
  verschachtelte Funktionen, Funktion liefert `null`/JSX gemischt, `??` und `?.`).
- Snapshot-Tests um `features` erweitern.
- Gezielte Unit-Tests mit kleinen ASTs für `isReturningJSX` und `getMaxJSXNesting`; die internen
  Helfer `getAbsolutePath` und `mergeAliasesWithOriginals` über ihre exportierten Aufrufer
  `getImportPathFromImportSpecifier` und `postProcessing`.

## S04 – Code-Splitting (M)
- Die Analyse läuft im Haupt-Thread: `large` braucht in Node etwa 2,5 s, der längste Block ohne
  Pause etwa 0,75 s; der Fortschrittsbalken läuft mit. Das Layout großer Graphen rechnet ein Worker.
- Die Analyse (Parser, traverse, escomplex) erst beim Analysieren laden (`import()`) → Haupt-Bundle
  deutlich kleiner. Die Oberfläche importiert Konstanten und Regeln statisch aus `@qualivis/core`;
  dafür braucht die Analyse einen eigenen Einstieg des Pakets (`03-architektur.md` §2, Regel 2).
  Ziel: Haupt-Chunk < 300 KB gzip (heute ein Chunk von etwa 1,3 MB, gzip etwa 330 kB; Vite warnt
  ab 500 kB). Ergebnis messen und notieren.
- **Abnahme:** Snapshots unverändert; der Fortschrittsbalken bewegt sich während der Analyse von
  `realworld`.

## S05 – Fehlerbehandlung (S)
- Kern: Option `onFileError?: (path, error) => 'skip' | 'throw'` (Standard `'throw'`), Tests. Web:
  übersprungene Dateien als Snackbar-Liste („3 files could not be parsed: …“). Heute loggt
  `analyzeProject.ts` einen Parsefehler mit dem Pfad der Datei und wirft ihn weiter;
  `onFileError` setzt an dieser Stelle an.
- `app/ErrorBoundary.tsx` um `GraphPage` mit Hinweis und Button „Back to upload“.

## S06 – Testlücken schließen (M)
- Ohne Zusatzwerkzeug (kein Coverage-Paket): Liste aller Module in `core/src` und
  `web/src/{state,lib,features}` gegen vorhandene Testdateien abgleichen; für jedes Modul ohne Test
  einen **Verhaltenstest** ergänzen; keine Tests, die nur Zeilen abdecken.
- Die Eigenprüfung (P10) zeigt zusätzlich Funktionen über den Schwellenwerten des Tools.
- Quelltext-Eingaben in Kern-Tests stehen als Zeilenliste mit `[…].join('\n')` (z. B.
  `packages/core/src/analysis/__tests__/analyzeProject.test.ts`). Lesbarer machen: Template-String
  mit kleinem Helfer, der den ersten Zeilenumbruch entfernt, oder Fixture-Dateien.
- Stellen mit dem Kommentar „Known quirk“ (z. B. Schwelle 0 zählt als keine, unter 0,5 % zeigt der
  Zoom 100 %): mit dem Nutzer je Fall entscheiden, ob beheben (Snapshot-Diff erklären) oder als
  gewollt beschreiben.
- Bei unbekannter Komponenten-ID zeigt `selectViewGraph` den App-Graph als App-Ansicht. Prüfen, ob
  der Fall nach dem Bereinigen der URL (`useUrlState`) noch eintreten kann; sonst vereinfachen.

## S07 – Barrierefreiheit (M)
- Tastaturbedienung: Toolbar, Aktionsleiste, Dialog, Select vollständig.
- Graph: Knoten fokussierbar (`tabIndex`, `role="button"`, `aria-label` „<Typ> <Name>, <Warnungen>“),
  Enter = Auswahl, Shift+Enter = Drill-down; sichtbarer Fokusrand.
- Kontrast prüfen, im hellen und im dunklen Modus.
- `prefers-reduced-motion`: Übergänge und Layout-Animation verkürzen.

## S08 – Sicherheit und Lieferkette (S)
- `index.html`: Content-Security-Policy per `<meta http-equiv>`: `default-src 'self'; script-src 'self';
  style-src 'self' 'unsafe-inline'` (React setzt Inline-Styles), `img-src 'self' data:`,
  `font-src 'self'`, `worker-src 'self'`, `connect-src 'self'`, `object-src 'none'`, `base-uri 'none'`.
  Prüfen, dass Dev und Build funktionieren.
- `pnpm audit --prod` dokumentieren; `THIRD_PARTY_LICENSES.md` erzeugen (Lizenzen aller
  Laufzeitpakete aus `pnpm licenses list --prod`), Hinweis MPL-2.0 (escomplex) und ISC/MIT.
- Prüfen, dass keine Netzwerkzugriffe zur Laufzeit erfolgen (offline nutzbar).

## S09 – Performance und Layout großer Graphen (M)
Testprojekte: `medium` (650 Komponenten) und `large` (1.500 Komponenten) aus
`tools/fixtures/generate-fixture.mjs`. Messen mit `qualivis.info()` (Analyse, Layout, Frame-Zeiten;
`export()` speichert JSON ohne Namen).

- **Analyse im Browser messen:** In Node braucht `large` etwa 2,5 s; im Browser nicht gemessen.
- **Schritt schneller:** Nach der Gitter-Kollision braucht die Abstoßung (Barnes-Hut von d3) den
  größten Teil der Schrittzeit. Selbst geschrieben etwa 100 Zeilen für etwa doppelte
  Geschwindigkeit; angehen, wenn 2.000+ Knoten es brauchen.
- **Wiederhergestellte Ansicht:** `forceLayout.ts` startet eine wiederhergestellte, noch laufende
  Ansicht mit alpha 1 neu statt mit dem alten Wert.
- **Gebündelte Kanten:** Alle Kanten sind sechs SVG-Pfade; wo sich Linien eines Pfads kreuzen, wird
  die Kreuzung nicht dunkler. Mit dem Nutzer klären, ob das so bleibt.
- **Besserer Aufbau** (Zusammengehöriges näher zusammen), jeweils messen und erst dann weitergehen:
  1. Schwerkraft und begrenzte Reichweite der Abstoßung, unverbundene Teile packen.
  2. Start in Ebenen mit Schwerpunkt-Reihenfolge, Ebenen kurz halten; das Kraft-Layout verfeinert.
  3. Ordner als Gruppen-Kraft (Schalter), falls Zusammengehöriges ohne Kante noch zu weit
     auseinander liegt.
  4. Mehrstufiges Layout, wenn Graphen mit mehreren tausend Knoten Ziel werden.
  5. Streng geschichtetes Layout als zusätzliche Art (eventuell mit Bibliothek, nach Nachfrage).
- **Güte messen:** mittlere Kantenlänge, Anteil sehr langer Kanten, Kreuzungen, Fläche,
  Verletzungen der Fluss-Regel und Überlappungen (müssen 0 sein), Zeit bis zur Ruhe. Die erzeugten
  Testprojekte haben zufällige Kanten und taugen dafür nicht; nötig sind echte Projekte, z. B. über
  einen Export des Graphen ohne Namen.
- **Offene Fragen:** Gilt ein neues Layout für alle Graphen oder nur für große? Sollen Ordner im
  Graph sichtbar werden? Darf die Zahl der gezeigten Kanten wählbar sinken (transitive Reduktion)?
