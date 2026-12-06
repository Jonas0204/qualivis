# AGENTS.md

Einstieg für KI-Agenten (Claude Code, Copilot, Codex). Mehr ist vorab nicht zu lesen.

Qualivis zeigt Struktur und Code-Qualität von React-Anwendungen als Graph, ganz im Browser:
Analyse-Kern `@qualivis/core`, Oberfläche `apps/web` (React 19), UI-Bausteine
`@qualivis/qualicomps`. Mögliche weitere Funktionen: `docs/ideen.md`.

**Zusätzlich lesen**, wenn die Aufgabe die Graph-Ansicht, den Zustand (Jotai) oder Paketgrenzen
anfasst: `docs/architektur.md`. Für UI-Bausteine: `packages/qualicomps/README.md`. Für
Testprojekte: `testdata/README.md`. Nicht lesen: `pnpm-lock.yaml`; `testdata/snapshots/**` nur
gezielt durchsuchen oder als Diff ansehen.

## Regeln

- Nur die Aufgabe, nichts auf Vorrat. Bei Widerspruch, Unklarheit oder unerklärlichem Fehler:
  stoppen, Befund melden, fragen.
- Änderungen bleiben **uncommittet**, bis der Nutzer sie geprüft hat. Am Ende melden: Ergebnis,
  Prüfausgabe, `git status` in Kurzform, Commit-Vorschlag. Ehrlich berichten, auch was fehlschlug.
- Commit, Push, Pull Request nur nach Nachfrage. Nie mergen, kein Force-Push, keine
  History-Umschreibung, keine Änderung an Git-Config oder Remotes. Gemergt wird vom Nutzer.
- `pnpm install`/`pnpm add` nur nach Nachfrage: Befehl, Pakete mit Version und Zweck nennen.
  Versionen nur über den Catalog in `pnpm-workspace.yaml`, fest gepinnt. Neue Versionen müssen
  3 Tage alt sein; keine `minimumReleaseAgeExclude`-Einträge. Bricht `strictDepBuilds` wegen eines
  Install-Skripts ab: stoppen und fragen.
- Tests nie abschwächen oder löschen, um grün zu werden. Ändert sich ein Snapshot: die Änderung
  erklären, erst nach Prüfung übernehmen.
- **Das Repository ist öffentlich.** Keine personenbezogenen Daten (Klarnamen, private
  E-Mail-Adressen, lokale Pfade mit Benutzernamen), keine Secrets, keine KI-Hinweise oder
  Session-Links in Dateien, Commits und PRs.
- Commit-Identität und Push-Regeln: lokale `CLAUDE.md` im Repo-Root (nicht versioniert); fehlt sie,
  vor jedem Commit fragen. Rechner- oder sitzungsspezifisches gehört dorthin, nicht ins Repo.
- `.github/workflows/` nur ändern, wenn die Aufgabe es verlangt, und nach Nachfrage.
- Fertig ist eine Aufgabe, wenn sie erledigt und `pnpm check` grün ist.

## Konventionen

- Code, Kommentare, Commits und Testnamen auf Englisch; Doku Deutsch.
- `type` statt `interface`, Arrow-Funktionen statt `function`, keine Enums (String-Unions), kein
  `any`, keine Default-Exports (außer in Konfigurationsdateien). Biome erzwingt das.
- Einfach bleiben: keine Parser oder Laufzeitprüfungen für Daten mit fester, bekannter Struktur,
  keine Abstraktion für einen einzigen Fall. Was sich entfernen lässt, wird entfernt.
- Kommentare erklären **warum** und den heutigen Stand, keine Geschichte. Kein auskommentierter
  Code. Doku ebenso: Überholtes wird gestrichen.
- React: nur Funktionskomponenten und Hooks. Geteilter Zustand in Jotai-Atomen (`state/`),
  abgeleitete Werte als abgeleitete Atome. Atome auf Modulebene. `useEffect` nur zur
  Synchronisation mit Externem. Fachwerte rechnet `@qualivis/core`, nicht die Komponente.
- CSS mit `import { css, cx } from '@emotion/css'` und `className={css`…`}`. Feste Styles als
  Konstanten auf Modulebene (bei großen Komponenten in `X.styles.ts` daneben), zustandsabhängige
  Teile über Props/State oder Data-Attribute (`&[data-highlighted]`). Werte, die sich pro Element
  und Frame ändern (Graph-Knoten), bleiben Inline-Styles. Farben nur über Tokens
  (`theme.css` der qualicomps, `apps/web/src/styles/tokens.css`).
- UI-Bausteine kommen aus `@qualivis/qualicomps` und heißen `QualiButton`, `QualiAccordion` usw.
  Fehlt einer: dort ergänzen und im Showcase zeigen, nicht in `apps/web` bauen.
- Tests prüfen Verhalten (was Nutzer oder Aufrufer sehen), nicht Aufrufe. Komponententests mit
  `renderWithState` (eigener Jotai-Store); Atom-Logik mit `createStore()`. Tests liegen in
  `__tests__/` neben dem Code.
- Commits: `<type>(<scope>): <summary>`, type ∈ feat, fix, refactor, test, docs, chore, build;
  scope ∈ core, web, qualicomps, tools, repo, docs. Reine Doku-Commits mit `[skip ci]`. Keine
  `Co-Authored-By`-Zeilen. Review-Korrekturen als neue Commits.

## Befehle

| Befehl | Zweck |
|---|---|
| `pnpm check` | Lint (Biome), Typprüfung, ungenutzter Code (knip), alle Tests |
| `pnpm format` | formatieren, automatisch behebbare Lint-Fehler beheben |
| `pnpm test:snapshots` / `pnpm test:update` | Snapshot-Tests der Testprojekte / nach gewollter Änderung neu schreiben |
| `pnpm exec vitest run -u <datei>` | andere Datei- und Inline-Snapshots einer Testdatei neu schreiben |
| `pnpm dev`, `pnpm build`, `pnpm start` | App starten, bauen, Build lokal starten |
| `pnpm showcase` | Showcase der qualicomps (http://127.0.0.1:5174) |

## Wo liegt was

| Pfad | Inhalt |
|---|---|
| `packages/core/` | Analyse-Kern: kein DOM, kein React, läuft in Node und Browser |
| `packages/qualicomps/` | UI-Bausteine mit Hell-/Dunkelmodus und Showcase |
| `apps/web/` | React-App |
| `docs/` | `architektur.md`, `ideen.md` |
| `testdata/` | Testprojekte und ihre Snapshots |
| `tools/` | Node-Versionsprüfung, Generator der Testprojekte `large` und `medium` |
| `patches/` | pnpm-Patches für zwei alte escomplex-Pakete |

Subagenten dürfen lesen (Suche, Recherche, Review), aber nichts ändern, installieren oder
committen; ihre Ergebnisse werden vor der Weitergabe geprüft.
