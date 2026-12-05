# Qualivis – Doku

Qualivis zeigt die Struktur und Code-Qualität einer React-Anwendung als Graph: Ordner in den
Browser ziehen, der Analyse-Kern `@qualivis/core` liest den Code, die Oberfläche (React 19)
zeichnet App- und Komponenten-Graph mit Metriken. Alles läuft im Browser, ohne Server.

> **Einstieg für Agenten:** [`AGENTS.md`](../AGENTS.md) im Repo-Root (Leseweg, Kurzregeln,
> Befehle).

## Inhalt

| Ordner/Datei | Inhalt |
|---|---|
| **grundlagen/** | |
| [01-ziele-und-scope.md](grundlagen/01-ziele-und-scope.md) | Ziele, Nicht-Ziele |
| [02-qualitaetskriterien.md](grundlagen/02-qualitaetskriterien.md) | automatisch geprüfte Grenzen, React-Regeln |
| [03-architektur.md](grundlagen/03-architektur.md) | Pakete, Abhängigkeitsregeln, Graph-Szene, State, Styling |
| [04-technologie-stack.md](grundlagen/04-technologie-stack.md) | Werkzeuge, Pakete und ihr Zweck, Regeln für Abhängigkeiten, Patches |
| [05-konventionen.md](grundlagen/05-konventionen.md) | Code-Stil, TypeScript, React, CSS, Commits |
| [06-teststrategie.md](grundlagen/06-teststrategie.md) | Testebenen, Snapshots, Komponententests mit Jotai-`TestProvider` |
| [07-risiken-und-offene-punkte.md](grundlagen/07-risiken-und-offene-punkte.md) | Entscheidungen ohne eigene Datei, Risiken |
| [ideen.md](ideen.md) | mögliche weitere Funktionen, ganz kurz |

## Arbeitsweise

1. **Einstieg:** [`AGENTS.md`](../AGENTS.md). Die Grundlagen werden nicht vorab gelesen, sondern
   nur, wenn die Aufgabe oder die Tabelle in `AGENTS.md` darauf verweist.
2. **Aufgabe:** nennt der Nutzer. Ob ein eigener Branch nötig ist, sagt er ebenfalls.
3. **Umsetzen** direkt im Arbeitsverzeichnis, Prüfbefehle ausführen.
4. **Abschluss:** dem Nutzer Ergebnis und Commit-Vorschlag melden. Die Änderungen bleiben
   **uncommittet**, bis der Nutzer sie in der IDE geprüft hat (R3).

Pull Requests legt der Assistent nur nach Nachfrage an; Review und Merge macht der Nutzer auf
GitHub, als **Merge-Commit**. Voraussetzung: Die GitHub CLI (`gh`) ist angemeldet. Die Anmeldung
macht **der Nutzer selbst** (`gh auth login`); der Assistent fasst keine Tokens an.

## Regeln für die Umsetzung (gelten immer)

- **R1 – Nur die Aufgabe.** Keine Vorgriffe, keine „Vorbereitung für später“.
- **R2 – Nutzerregeln haben Vorrang.** Die globale `CLAUDE.md` des Nutzers gilt (u. a. keine
  History-Umschreibung, nichts außerhalb des Projektordners, keine Änderungen an
  Claude-Konfiguration, keine Secrets, nichts löschen ohne Bestätigung). Ergänzend gilt die
  **lokale** `CLAUDE.md` im Repo-Root (nicht versioniert): Commit-Identität und Push nach
  Nachfrage. Das Repo ist **öffentlich**: keine personenbezogenen Daten in Dateien, Commits und PRs.
- **R3 – Review vor Commit, Commits nur auf Anweisung.** Änderungen bleiben **uncommittet**, damit
  der Nutzer sie im Diff seiner IDE prüfen kann. Am Ende jeder Aufgabe `git status` und Diff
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
- **R7 – Bei Zweifel stoppen und fragen.** Widerspricht die Aufgabe dem Code, ist etwas unklar
  oder schlägt ein Prüfbefehl unerklärlich fehl: Arbeit anhalten, Befund melden, Frage stellen.
- **R8 – Ehrlich berichten.** Was wurde getan, was ist offen, was ist fehlgeschlagen (mit Ausgabe).

## Vorlage: Arbeitsauftrag für ein ausführendes Modell

```
Lies AGENTS.md im Repo-Root und setze dann diese Aufgabe um: <Aufgabe>. Lies nur, was AGENTS.md
und die Aufgabe nennen. Lass die Änderungen uncommittet, damit ich sie in der IDE prüfen kann,
und schlag am Ende eine Commit-Message vor. Installationen, Commits, Push und PR nur nach
Rückfrage. Wenn etwas unklar ist oder nicht zum Code passt: stoppe und frage.
```
