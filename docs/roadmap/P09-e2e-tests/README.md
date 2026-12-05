# P09 – End-to-End-Tests

**Ziel:** Automatisierte Tests im echten Browser für die Hauptflüsse.

> Kompakte Karten; vor Beginn zu Einzeldateien verfeinern (S00, wie P08).

## S00 – Phase verfeinern (S)
Karten S01–S03 als Einzeldateien ausarbeiten, Notizen aus `STATUS.md` einarbeiten, mit dem Nutzer
abstimmen.

## S01 – Paket `e2e` mit Playwright (S)
- `e2e/package.json` (`@qualivis/e2e`, privat, `devDependencies: { "@playwright/test": "catalog:" }`),
  in `pnpm-workspace.yaml` die Zeile `- e2e` aktivieren und `@playwright/test` im Catalog eintragen.
  Vor der Installation dem Nutzer Paket, Version und Zweck nennen und die Zustimmung abwarten.
- `playwright.config.ts`: Viewport 1280 × 800,
  `webServer: { command: 'pnpm --filter @qualivis/web preview', url: 'http://127.0.0.1:4173' }`.
- Root-Skript `e2e`: `pnpm --filter @qualivis/e2e exec playwright test`.
- `e2e/support/loadFixture.ts` lädt ein Testprojekt über `setInputFiles` auf dem versteckten Input
  (Ordner-Upload) oder einen synthetischen Drop.

## S02 – Nutzerflüsse (M)
- Upload über Ordnerauswahl → Graph → Knotenklick → Panel gefüllt → Doppelklick →
  Komponenten-Ansicht → Browser-Zurück → App-Ansicht → Einstellungen ändern → Neuladen →
  Einstellungen und Analyse sind wiederhergestellt; Deep-Link.
- Drop auf Graph-Seite; Vollbild; Zoom-Buttons.

## S03 – Screenshots für die Sichtprüfung (S)
- `e2e/visual/screens.spec.ts`: Screenshots für definierte Zustände (Upload, App-Ansicht `mini`,
  Komponenten-Ansicht `App`, Einstellungsdialog, Panel mit Icons) bei 1280 × 800, hell und dunkel,
  unter `.cache/visual/`, plus `report.html` mit allen Bildern. Kein Pixel-Vergleich.
- Der Nutzer prüft den Bericht; Auffälligkeiten werden Aufgaben.
