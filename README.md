# Juice Shop · UI-Testing-Workshop

## Für die Teams

1. Öffnet eure Datei unter `tests/human/`. G01 bearbeitet T01, G02 bearbeitet T02 usw. bis G10 und T10.
2. Ersetzt die Zeile mit `TODO` durch ein bis zwei Playwright-Zeilen. Die Klickfolge steht schon in der Datei. `tests/examples/demo-apfelsaft.spec.ts` zeigt eine vollständige Prüfung. Entfernt anschließend `.skip`.
3. Prüft zuerst den Referenzshop. Auf Ansage vergleicht ihr beide Shops. Ersetzt `T08` durch eure Test-ID. Mit `--headed` öffnet sich Chromium, damit ihr die Klicks seht.

```bash
npm run human -- --grep T08 --headed
npm run challenge -- --grep T08 --headed
npm run report
```

Tragt auf Conceptboard für eure Test-ID ein, ob der Referenz- und der Challenge-Lauf bestanden sind. Bei einer Abweichung nennt ihr Soll und Ist. Wenn euer Test noch nicht läuft, tragt ihr „offen“ ein.

| Teams | Datei unter `tests/human/` | Aufgabe |
|---|---|---|
| G01 | `T01-orangensaft-menge.spec.ts` | A07 · Einmal erhöhen, Menge 2 |
| G02 | `T02-produktsuche.spec.ts` | A01 · Suche nach `fel` findet genau einen Treffer: Apfelsaft |
| G03 | `T03-ausverkauft.spec.ts` | A04 · Traubensaft kann nicht hinzugefügt werden |
| G04 | `T04-ananas-entfernen.spec.ts` | A08 · Ananassaft verschwindet aus dem Warenkorb |
| G05 | `T05-positionspreis.spec.ts` | A10 · Zwei Erdbeer-Smoothies kosten 8,98 € |
| G06 | `T06-rabatt.spec.ts` | A12 · `JUICE10` ergibt 0,25 € Rabatt auf 2,49 € |
| G07 | `T07-kategorie.spec.ts` | A02 · Genau drei Smoothies werden angezeigt |
| G08 | `T08-warenkorbzaehler.spec.ts` | A09 · Zwei Apfelsäfte, Zähler 2 |
| G09 | `T09-rabattcode-ungueltig.spec.ts` | A13 · `INVALID` wird abgelehnt |
| G10 | `T10-lagerbestand.spec.ts` | A05 · Nach dem sechsten Versuch bleiben es fünf Mangosäfte |

## Für die Kursleitung

Einmal vor dem Workshop im Ordner mit `package.json` ausführen.

```bash
npm ci
npm run setup
npm run examples
```

### Apfelsaft-Demo am Beamer

```bash
npm run examples -- --headed
```

Für die Schritt-für-Schritt-Demo startet ihr mit `npm run examples -- --debug`. Im Playwright Inspector führt **Step over** jeweils den nächsten Schritt aus.

### T11 · KI-Demo

Für den Live-Teil liegen die [KI-Prompts](materials/KI-Demo.md), [Anforderungen](materials/Anforderungen.pdf) und [Locators](materials/Locators.md) im Ordner `materials/`. Person 2 verwendet `tests/ai/T11-ki.spec.ts`.

```bash
npm run ai -- --headed
npm run challenge -- --grep T11 --headed
npm run report
```

Sobald der Test in `T11-ki.spec.ts` eingesetzt ist, kannst du ihn mit `npm run ai -- --debug` Schritt für Schritt am Beamer zeigen.
