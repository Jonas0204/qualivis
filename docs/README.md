# Qualivis – Doku

Qualivis zeigt die Struktur und Code-Qualität einer React-Anwendung als Graph: Ordner in den
Browser ziehen, der Analyse-Kern `@qualivis/core` liest den Code, die Oberfläche (React 19)
zeichnet App- und Komponenten-Graph mit Metriken. Alles läuft im Browser, ohne Server.

> **Einstieg für Agenten:** [`AGENTS.md`](../AGENTS.md) im Repo-Root (Leseweg, Kurzregeln,
> Befehle).

## Inhalt

| Ordner/Datei | Inhalt |
|---|---|
| [STATUS.md](STATUS.md) | Stand der Roadmap-Schritte |
| **grundlagen/** | |
| [01-ziele-und-scope.md](grundlagen/01-ziele-und-scope.md) | Ziele, Nicht-Ziele |
| [02-qualitaetskriterien.md](grundlagen/02-qualitaetskriterien.md) | automatisch geprüfte Grenzen, React-Regeln |
| [03-architektur.md](grundlagen/03-architektur.md) | Pakete, Abhängigkeitsregeln, Graph-Szene, State, Persistenz, Styling |
| [04-technologie-stack.md](grundlagen/04-technologie-stack.md) | Werkzeuge, Pakete und ihr Zweck, Regeln für Abhängigkeiten, Patches |
| [05-konventionen.md](grundlagen/05-konventionen.md) | Code-Stil, TypeScript, React, CSS, Commits |
| [06-teststrategie.md](grundlagen/06-teststrategie.md) | Testebenen, Snapshots, Komponententests mit Jotai-`TestProvider` |
| [07-risiken-und-offene-punkte.md](grundlagen/07-risiken-und-offene-punkte.md) | Entscheidungen ohne eigene Datei, Risiken |
| **roadmap/** | |
| [P07-einstellungen-persistenz](roadmap/P07-einstellungen-persistenz/README.md) | Einstellungen, Persistenz, Hinweise |
| [P08-haertung](roadmap/P08-haertung/README.md) | Typen, Code-Splitting, A11y, Sicherheit, Performance, Layout |
| [P09-e2e-tests](roadmap/P09-e2e-tests/README.md) | Playwright, Nutzerflüsse |
| [P10-core-paket-cli](roadmap/P10-core-paket-cli/README.md) | Paket-Build (privat), CLI, Eigenprüfung |
| [P11-abschluss](roadmap/P11-abschluss/README.md) | Doku, Babel 8 |
| [ideen.md](roadmap/ideen.md) | mögliche weitere Funktionen |

Die Roadmap ist ein Vorschlag, kein Vertrag: Reihenfolge, Umfang und Lösungen dürfen sich ändern,
wenn der Nutzer es so entscheidet.

## Arbeitsweise

1. **Einstieg:** [`AGENTS.md`](../AGENTS.md). Die Grundlagen werden nicht vorab gelesen, sondern
   nur, wenn die Karte oder die Tabelle in `AGENTS.md` darauf verweist.
2. **Pro Schritt:** `STATUS.md` → nächster offener Schritt → Phasen-README → Schritt-Karte → nur
   die dort verlinkten Abschnitte. Erster Schritt einer Phase: zuerst den Phasen-Branch anlegen.
3. **Umsetzen** direkt im Arbeitsverzeichnis, Akzeptanzkriterien abhaken, Prüfbefehle ausführen.
4. **Abschluss:** `STATUS.md` aktualisieren, dem Nutzer Ergebnis und Commit-Vorschlag melden. Die
   Änderungen bleiben **uncommittet**, bis der Nutzer sie in der IDE geprüft hat (R3).

## Branches und Pull Requests

Der Nutzer arbeitet auch unterwegs und prüft dann auf GitHub. Deshalb gibt es pro Phase einen
Branch und einen Pull Request:

| Branch | Zweck |
|---|---|
| `rewrite/react` | Integrationszweig. Hier landen nur gemergte PRs. |
| `rewrite/pNN-<name>` | ein Branch pro Phase, `<name>` = Ordnername ohne Präfix (z. B. `rewrite/p07-einstellungen-persistenz`) |
| `rewrite/docs-<thema>` | Doku-Änderungen außerhalb einer Phase |

Ablauf:
1. **Phase beginnen** (Arbeitsverzeichnis sauber): `git switch rewrite/react`,
   `git pull --ff-only origin rewrite/react`, `git switch -c rewrite/pNN-<name>`.
2. **Pro Schritt:** umsetzen, uncommittet zur Review melden. Auf Anweisung des Nutzers: ein Commit
   pro Schritt (Identität aus der lokalen `CLAUDE.md`). Pushen nur nach Nachfrage.
3. **Phase fertig:** umgesetzte Karten entfernen (nach Zustimmung), dann nach Nachfrage pushen und
   einen PR mit Ziel `rewrite/react` anlegen. Titel `Pnn: <Phasentitel>`. Beschreibung: erledigte
   Schritte, Prüfergebnisse (`pnpm check`), offene Punkte. **Keine** Hinweise auf Claude/KI.
4. **Review und Merge** macht der Nutzer auf GitHub, als **Merge-Commit** (kein Squash, kein
   Rebase). Änderungswünsche kommen als weitere Commits auf denselben Branch, nie per `--amend` oder
   Force-Push.

Voraussetzung für PRs: Die GitHub CLI (`gh`) ist auf dem jeweiligen Rechner angemeldet. Die
Anmeldung macht **der Nutzer selbst** (`gh auth login`); der Assistent fasst keine Tokens an.

## Regeln für die Umsetzung (gelten immer)

- **R1 – Ein Schritt nach dem anderen.** Keine Vorgriffe auf spätere Schritte, keine „Vorbereitung
  für später“.
- **R2 – Nutzerregeln haben Vorrang.** Die globale `CLAUDE.md` des Nutzers gilt (u. a. keine
  History-Umschreibung, nichts außerhalb des Projektordners, keine Änderungen an
  Claude-Konfiguration, keine Secrets, nichts löschen ohne Bestätigung). Ergänzend gilt die
  **lokale** `CLAUDE.md` im Repo-Root (nicht versioniert): Commit-Identität und Push nach
  Nachfrage. Das Repo ist **öffentlich**: keine personenbezogenen Daten in Dateien, Commits und PRs.
- **R3 – Review vor Commit, Commits nur auf Anweisung.** Änderungen bleiben **uncommittet**, damit
  der Nutzer sie im Diff seiner IDE prüfen kann. Am Ende jedes Schritts `git status` und Diff
  zusammenfassen und eine Commit-Message vorschlagen (`05-konventionen.md` §8, **ohne**
  Co-Author-/KI-Hinweise). Push und Pull Request nur nach ausdrücklicher Nachfrage; gemergt wird
  nur vom Nutzer.
- **R4 – Installationen nur nach Nachfrage.** Vor jedem `pnpm install`/`pnpm add` den exakten
  Befehl, die Pakete (mit Version) und den Zweck nennen und die Zustimmung abwarten. Blockiert der
  Hook des Nutzers einen Befehl: melden, nie umgehen.
- **R5 – Keine neuen Abhängigkeiten** außerhalb des Catalogs ohne Zustimmung (Paket, Zweck,
  Version, Lizenz, Abhängigkeiten, Alternativen nennen). Keine `minimumReleaseAgeExclude`-Einträge.
- **R6 – Tests prüfen Verhalten** (`06-teststrategie.md` §1). Tests nicht abschwächen oder löschen,
  damit sie grün werden. Ändert sich ein Snapshot, wird die Änderung erklärt und erst nach Prüfung
  übernommen (`pnpm test:update`).
- **R7 – Bei Zweifel stoppen und fragen.** Widerspricht die Karte dem Code, ist etwas unklar oder
  schlägt ein Prüfbefehl unerklärlich fehl: Arbeit anhalten, Befund melden, Frage stellen.
  Abweichungen von der Karte nur mit Zustimmung und mit Eintrag in `STATUS.md`.
- **R8 – Ehrlich berichten.** Was wurde getan, was ist offen, was ist fehlgeschlagen (mit Ausgabe).

## Vorlage: Arbeitsauftrag für ein ausführendes Modell

```
Lies AGENTS.md im Repo-Root und setze dann Schritt <Pxx-Syy> (ohne Angabe: den nächsten offenen
Schritt) um. Lies nur, was AGENTS.md und die Karte nennen. Lass die Änderungen uncommittet, damit
ich sie in der IDE prüfen kann, und schlag am Ende eine Commit-Message vor. Installationen,
Commits, Push und PR nur nach Rückfrage. Wenn etwas unklar ist oder nicht zum Code passt: stoppe
und frage.
```
