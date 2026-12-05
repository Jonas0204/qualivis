# AGENTS.md – Einstieg für KI-Agenten

Diese Datei ist der **einzige Pflicht-Einstieg** für Agenten (Claude Code, GitHub Copilot, Codex
u. a.). Sie sagt, was du lesen musst und was nicht. Alles Weitere erreichst du über Verweise.

## Projekt in drei Sätzen

Qualivis zeigt Struktur und Code-Qualität von React-Anwendungen als Graph, ganz im Browser:
Analyse-Kern `@qualivis/core`, Oberfläche in React 19. Gearbeitet wird nach der Roadmap in
`docs/roadmap/` (Phasen P07–P11 mit nummerierten Schritt-Karten); der Nutzer darf jederzeit neu
entscheiden. Snapshots der Testprojekte zeigen jede Änderung am Ergebnis.

## Leseweg pro Aufgabe (sonst nichts)

1. Diese Datei.
2. `docs/README.md`, nur Abschnitt „Regeln für die Umsetzung“ (R1–R8).
3. `docs/STATUS.md`, Tabelle „Schritte“: der Schritt, den der Nutzer nennt, sonst die erste
   Zeile mit ☐.
4. Phasen-README `docs/roadmap/Pnn-*/README.md` und die Schritt-Karte `Syy-*.md`.
5. Nur die Abschnitte, auf die die Karte unter „Kontext“ verweist (Abkürzungen: Tabelle unten).
   Große Dateien nicht ganz lesen: Überschriften suchen (`grep -n '^#' <datei>`), dann nur den
   Abschnitt lesen.
6. Zusätzlich nur, wenn der Schritt es braucht:

| Wenn der Schritt … | dann lesen |
|---|---|
| Code in `packages/` oder `apps/` schreibt | `docs/grundlagen/05-konventionen.md` §1–§7 |
| Tests schreibt oder Snapshots ändert | `docs/grundlagen/06-teststrategie.md` §1–§3 |
| Ordner, Pakete oder Importe zwischen Paketen anlegt | `docs/grundlagen/03-architektur.md` §2 |
| die Graph-Ansicht anfasst | `03-architektur.md` §3 |
| Zustand (Jotai) anfasst | `03-architektur.md` §4, `06-teststrategie.md` §2 |
| UI-Bausteine (Button, Feld, Auswahl, Dialog, Tooltip …) braucht oder baut | `common-components/README.md` |

Richtwert: Die Punkte 1–5 sind zusammen etwa 3.000–5.000 Wörter. Mehr zu lesen kostet Kontext und
Genauigkeit.

**Nicht lesen:** `pnpm-lock.yaml`. `testdata/snapshots/**` sind große JSON-Dateien: nie ganz lesen,
gezielt suchen oder den Diff ansehen.

## Harte Regeln (Kurzfassung; maßgeblich sind README R1–R8)

- Änderungen direkt im Arbeitsverzeichnis machen und **uncommittet** lassen. Am Ende melden:
  Ergebnis, Prüfausgabe, `git status` in Kurzform, Commit-Vorschlag (aus der Karte, falls sie
  einen hat).
- **Kein** Commit, Push oder Pull Request ohne Anweisung bzw. Nachfrage beim Nutzer. Nie mergen,
  nie Force-Push, keine History-Umschreibung, keine Änderung an Git-Config oder Remotes.
- **Keine** Installation (`pnpm install`/`pnpm add`) ohne Nachfrage: Befehl, Pakete mit Version
  und Zweck nennen, Zustimmung abwarten.
- Tests nie abschwächen, um grün zu werden (R6). Ändert sich ein Snapshot, die Änderung erklären
  und erst nach Prüfung mit `pnpm test:update` übernehmen.
- Ein Schritt nach dem anderen, nichts auf Vorrat (R1). Bei Widerspruch, Unklarheit oder
  unerklärlichem Fehler: stoppen, Befund melden, fragen (R7).
- **Das Repository ist öffentlich.** Keine personenbezogenen Daten (Klarnamen, private
  E-Mail-Adressen, lokale Pfade mit Benutzernamen), keine Secrets, keine Hinweise auf KI, keine
  Session-Links in Dateien, Commits oder PRs.
- Commit-Identität, Push- und PR-Regeln: lokale `CLAUDE.md` im Repo-Root (nicht versioniert).
  Fehlt sie: vor jedem Commit fragen.
- Das Repo beschreibt nur, was für alle gilt. Rechner- oder sitzungsspezifisches (lokale Pfade,
  installierte Versionen, Abweichungen auf einem Rechner, Arbeit per Fernzugriff) gehört in die
  lokale `CLAUDE.md`.
- Workflow-Dateien (`.github/workflows/`) nur ändern, wenn die Karte es verlangt, und erst nach
  Nachfrage.
- Fertig ist ein Schritt, wenn die Akzeptanzkriterien erfüllt sind, `pnpm check` grün ist und
  `STATUS.md` aktualisiert ist.

## Abkürzungen in den Karten → Datei

Alle Doku-Dateien liegen unter `docs/`.

| In der Karte | Datei |
|---|---|
| Architektur §n, Konventionen §n, Teststrategie §n | `grundlagen/03-architektur.md`, `05-konventionen.md`, `06-teststrategie.md` |
| O2, O14, O16–O19 (Entscheidungen und offene Fragen des Nutzers), RI1–RI17 (Risiken) | `grundlagen/07-risiken-und-offene-punkte.md` |
| R1–R8 (Regeln) | `README.md`, Abschnitt „Regeln für die Umsetzung“ |

## Befehle

| Befehl | Zweck |
|---|---|
| `pnpm check` | Lint (Biome), Typprüfung, ungenutzter Code (knip), alle Tests; vor jeder Übergabe grün |
| `pnpm format` | formatieren und automatisch behebbare Lint-Fehler beheben |
| `pnpm test:snapshots` | nur die Snapshot-Tests der Testprojekte |
| `pnpm test:update` | Snapshot-Dateien der Testprojekte nach einer gewollten Änderung neu schreiben, danach den Diff prüfen |
| `pnpm dev`, `pnpm build` | App starten bzw. bauen |
| `pnpm start` | App bauen und den fertigen Build lokal starten (schneller als `pnpm dev`, z. B. für Vorführungen) |
| `pnpm showcase` | Showcase der Basis-UI-Komponenten starten (http://127.0.0.1:5174), mit Umschalter für Hell- und Dunkelmodus |

## Wo liegt was

| Pfad | Inhalt |
|---|---|
| `docs/` | Grundlagen, Roadmap, `STATUS.md` |
| `packages/core/` | Analyse-Kern `@qualivis/core` |
| `apps/web/` | React-App |
| `common-components/` | Basis-UI-Komponenten mit Hell-/Dunkelmodus und Showcase (kein Paket, siehe unten) |
| `tools/` | Hilfsprogramme mit Tests: Node-Versionsprüfung, Generator für die Testprojekte `large` und `medium` |
| `testdata/fixtures/`, `testdata/snapshots/` | Testprojekte und ihre Snapshots |

## Basis-UI-Komponenten

- Buttons, Felder, Auswahl, Schalter, Dialoge, Menüs, Tooltips und ähnliche Bausteine kommen aus
  `common-components/` (Import über `common-components/index.ts`, Tokens in `theme.css`). Kein
  Baustein wird in `apps/web` neu gebaut oder kopiert.
- Der Ordner ist bewusst **kein** Workspace-Paket und hat keine eigenen Abhängigkeiten: nur React,
  natives HTML (`<dialog>`, Popover-API, `<select>`, `<details>`) und reines CSS. Keine
  UI-Bibliothek, kein Tailwind, kein Radix.
- Er enthält **nicht** jeden Baustein, den es in Bibliotheken wie shadcn/ui gibt. Fehlt einer: dort
  ergänzen (gleiche Bauart, siehe `common-components/README.md`) und im Showcase zeigen.

## Subagenten

Gilt für Werkzeuge, die Subagenten starten können (z. B. Claude Code). Subagenten dürfen nach
Sinnhaftigkeit verwendet werden, etwa für breite Suchen, Recherche oder ein unabhängiges Review.
Sie sollen nur lesen (nichts ändern, löschen, installieren, committen oder pushen); ihre Ergebnisse
sind Hinweise und werden vor der Weitergabe selbst geprüft.

## Pflege der Doku

- Regeln ändern: README R1–R8 und die Kurzfassung oben gemeinsam anpassen.
- Neue Kurzverweise in Karten nur, wenn sie in der Abkürzungstabelle stehen.
- Die Doku beschreibt den heutigen Stand und das Vorhaben, keine Geschichte: Umgesetzte Karten
  werden vor dem PR der Phase entfernt (nach Zustimmung des Nutzers), überholte Abschnitte
  gestrichen statt als „entfallen“ markiert. IDs werden nicht neu vergeben.
