# Entscheidungen, offene Fragen und Risiken

## 1. Entscheidungen und offene Fragen des Nutzers

IDs werden nicht neu vergeben; neue Fragen bekommen die nächste freie ID (O20 …).

| ID | Frage | Stand | Folgen |
|---|---|---|---|
| O2 | Lizenz / Veröffentlichung | **keine Lizenz**, keine npm-Veröffentlichung. Das Repo selbst ist öffentlich (GitHub-Fork, O14) | alle Pakete `"private": true`; keine personenbezogenen Daten im Repo (RI13) |
| O14 | Repo privat machen? | **offen.** Das Repo ist ein Fork und lässt sich so nicht privat stellen. Möglich: Settings → Danger Zone → „Leave fork network“, danach als eigenständiges Repo privat stellen (Issues, PRs und Kommentare gehen dabei verloren, die Commits bleiben). Folgen von privat: begrenzte Actions-Minuten, Pages nur mit Bezahl-Abo und trotzdem öffentlich | bis zur Entscheidung: als öffentlich behandeln (RI13) |
| O16 | Barrel-Dateien (`index.ts` mit `export … from`) und `exports`-Tabellen der `package.json` auflösen? | **offen.** Das Ziel-Monorepo braucht es nicht | bei Bedarf eigener Schritt; `workspace/` ist die Stelle dafür |
| O17 | Bibliothekskomponenten im Graphen anders darstellen als App-Komponenten? | **offen** | neue Darstellung |
| O18 | Testdateien mit Suffix `Test` außerhalb von `__tests__/` erkennen? | **offen.** Ein Suffix-Muster träfe auch Komponenten wie `Contest.tsx` | bis dahin nur `__tests__/`, `__mocks__/`, `.test.`, `.spec.`, `.stories.` (`isTestFile`) |
| O19 | App-Auswahl speichern und beim Drop auf den Graphen erneut fragen? | **offen**, in P07-S05 klären | P07-S05 (Hinweis in der Karte) |

## 2. Risiken

| ID | Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|---|---|---|---|---|
| RI1 | Babel 7 läuft im Juni 2027 aus | sicher | mittel | P11-S02 rechtzeitig angehen; die Snapshots zeigen jede Änderung |
| RI2 | Ausnutzbare Sicherheitsmeldung in escomplex/jLouvain oder deren Abhängigkeiten | gering | mittel | `pnpm audit --prod` je Phase; dann Ersatz prüfen |
| RI3 | Feste Versionen + Mindestalter verzögern Sicherheitsupdates | mittel | gering | Version gezielt anheben (≥ 3 Tage alt), Nutzer fragen; später Renovate |
| RI6 | jsdom-Grenzen (Layout) verleiten zu schwachen Tests | mittel | mittel | Messfunktionen injizieren; E2E für Echtes |
| RI8 | TypeScript 7 / Werkzeuge haben Kinderkrankheiten | gering | mittel | bei Problemen TS 6.0 als Rückfall |
| RI9 | `localStorage`-Limit (≈ 5 MB) bei großen Projekten | mittel | gering | `try/catch`, Meldung; später IndexedDB |
| RI10 | Installationen ohne Rückfrage | gering | mittel | Installationen nur nach Nachfrage mit Befehl, Paketen und Zweck (README R4); Hook des Nutzers prüft zusätzlich |
| RI11 | Unterschiede Windows/macOS (Pfade, Dateiüberwachung, Browser-Kanal) | mittel | gering | `path-browserify`, `.gitattributes eol=lf`, plattformneutrale Befehle; `pnpm dev` auf dem Mac prüft der Nutzer (offen) |
| RI12 | Jotai 3 ist neu (09/2026); Beispiele im Netz meist v2 | mittel | gering | nur Grund-API nutzen (`atom`, `useAtom*`, `atomWithStorage`, `createStore`, `Provider`); Doku der installierten Version |
| RI13 | Öffentliches Repo: personenbezogene Daten oder Secrets gelangen in Dateien, Commits oder PRs | mittel | hoch | Regel in `AGENTS.md` und README R2; Commits mit noreply-Adresse; vor jedem Commit den Diff auf Klarnamen, private E-Mail-Adressen und lokale Pfade mit Benutzernamen prüfen. Was einmal gepusht ist, bleibt in der Historie |
| RI14 | Große Bibliotheken (mehrere hundert Dateien) machen Auswahl und Analyse im Browser langsam | mittel | mittel | nur erreichbare Dateien analysieren; Import-Scan nur mit Parse, ohne `traverse` (`scanImports`); Zeit mit `qualivis.info()` messen (Wert `analysis`) |
| RI15 | Die Dateiauswahl des Browsers zählt bei einem Monorepo-Ordner auch `node_modules` auf (langsam, viel Speicher) | hoch | mittel | Ordner hineinziehen: Dabei werden ausgeschlossene Ordner übersprungen (`isExcludedFolder`) |
| RI16 | tsconfig-Regeln (`extends`, `baseUrl`, `paths` ersetzt statt mischt, `references`) falsch nachgebaut → fehlende Kanten | mittel | mittel | Regeln nach der TypeScript-Doku einzeln getestet (`pathMappingFor`, `createImportResolver`); Unauflösbares melden statt raten |
| RI17 | escomplex bricht bei neuerer Syntax ab, und mit ihm die ganze Analyse. Sein Code-Generator, den es nur für Schleifenköpfe, Parameter, berechnete Schlüssel und `extends` aufruft, kennt viele Babel- und TS-Knoten nicht. Beispiele: `for (const m of s.matchAll(/x/g))`, `function f(p = { ...d })`, JSX, `as` oder `?.` im Schleifenkopf | mittel | hoch | Test- und Python-Ordner werden schon nicht analysiert. Möglich: den Patch für `typhonjs-escomplex-commons` erweitern (Technologie-Stack §4) oder die Metriken selbst berechnen; Fehlerbehandlung in P08-S05 |
