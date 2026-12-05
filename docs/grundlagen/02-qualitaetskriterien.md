# Qualitätskriterien

Grundlage: eine Bachelorarbeit zur Wartbarkeit von Web-Frontends. Übernommen wird nur, was sich
**mit den vorhandenen Werkzeugen**
(TypeScript, Biome, Vitest und später die eigene CLI) automatisch prüfen lässt – kein SonarQube,
keine Zusatzwerkzeuge.

Kernaussagen der Arbeit, die hier gelten:
- Wartbarkeit nach **ISO/IEC 25010**: Modularität, Wiederverwendbarkeit, Analysierbarkeit,
  Modifizierbarkeit, Testbarkeit.
- Klassische Metriken sind brauchbar, aber **allein nicht ausreichend** → kombinieren mit
  React-spezifischen Regeln und Linter-Ergebnissen.
- Einzelwerte statt Gesamtindex; Schwellenwerte für Frontends sind kaum belegt → unsere Grenzen
  sind **Projektregeln** (änderbar, wenn der Nutzer es entscheidet).

## 1. Automatisch geprüfte Grenzen (neuer Code)

| Größe | Grenze | Werkzeug |
|---|---|---|
| Typfehler | 0 (`strict: true`) | `tsc` |
| Linter-Meldungen | 0 Fehler, 0 Warnungen | `biome ci` / `pnpm lint` |
| `any` | verboten | Biome `noExplicitAny` |
| Typdefinitionen | `type` statt `interface` | Biome `useConsistentTypeDefinitions` |
| Tests | alle grün, inkl. Snapshots | Vitest |

**Ausnahme:** Die Analyse-Dateien in `packages/core/src/analysis/` (`traverse*`,
`parser`, `generateAppGraph`, `findReport`, `isComponentFile`, `nestedStringAccess`) halten diese
Grenzen noch nicht ein und sind per Biome-Override ausgenommen. Wer eine davon umbaut, bringt sie
auf den Stand der Regeln und nimmt sie aus dem Override.

## 2. React-Regeln (Konvention, im Review geprüft)

Aus dem React-Smell-Katalog der Arbeit nur das, was für modernes React mit Funktionskomponenten und
Hooks noch relevant ist:

| Regel | Warum |
|---|---|
| Komponenten klein halten (≈ ≤ 120 Zeilen), sonst aufteilen | Large Component |
| Props gering halten, zusammengehörige zu Objekten bündeln | Too Many Props |
| Geteilter Zustand über Jotai-Atome statt Durchreichen über > 2 Ebenen | Prop Drilling |
| DOM-Zugriffe nur in klar abgegrenzten Hooks (Zoom, Messen) | Direct DOM Manipulation |
| Kein `dangerouslySetInnerHTML` | Sicherheit |
| Keine Funktionen, die JSX liefern, außer Komponenten | gleiche Regel, die das Tool selbst prüft |
| `useEffect` nur zur Synchronisation mit Externem, nicht für abgeleitete Werte | heutige React-Empfehlung |
