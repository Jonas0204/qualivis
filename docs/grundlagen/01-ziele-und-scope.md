# Ziele und Scope

## 1. Ziel

**Qualivis** macht Struktur und Code-Qualität von React-Anwendungen sichtbar, auf einem
wartungsarmen Stack mit wenigen Abhängigkeiten.

- **React 19** nur für die Oberfläche, **kein** UI-Framework, **kein** D3-DOM-Code.
- Analyse-Kern als framework-freies TypeScript-Paket `@qualivis/core` (Node + Browser), später
  zusätzlich als CLI nutzbar (z. B. in der CI).
- **pnpm 12** mit gehärteter Lieferkette, Vite 8, Vitest 5, TypeScript 7, Biome 2.6, feste Versionen.
- Entwicklung auf **Windows und macOS** (Node 24).
- Das Repository ist **öffentlich** (GitHub-Fork), hat keine Lizenz und wird nicht als Paket
  veröffentlicht. CI für PRs und Pushes nach `rewrite/react`; nach jedem Merge veröffentlicht
  GitHub Pages die App.

## 2. Woran Änderungen gemessen werden

| Bereich | Anspruch | Nachweis |
|---|---|---|
| Analyse-Ergebnis (Report, FileMap, App-Graph) | ändert sich nur gewollt | Snapshots in `testdata/snapshots/` |
| Darstellungsregeln (Größe, Warnung, Icons, Cluster, Vorschaukreise) und Panel | ändern sich nur gewollt | Snapshots |
| Aussehen und Bedienung | so, wie der Nutzer es abnimmt | Sichtprüfung durch den Nutzer, Komponenten- und E2E-Tests |

Neue Metriken, bessere Erkennung (z. B. neuere Syntax) oder ein anderes Layout sind erwünscht,
wenn der Nutzer sie will. Der Snapshot-Diff zeigt dann, was sich ändert.

## 3. Nicht-Ziele

- Server-Komponente, Login, Datenübertragung: Die App bleibt rein clientseitig und offline-fähig.
- Mobile Optimierung.
