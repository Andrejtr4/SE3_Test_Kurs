# T11 · Live-Demo mit KI

## Person 3 · Eine Testlücke finden

Gebt der KI das Anforderungsblatt, die Aufgaben T01–T10 aus der README und die Ergebnisse vom Conceptboard.

> Schlage einen kurzen UI-Test für eine Anforderung vor, die in T01–T10 noch fehlt. Nenne die Anforderungs-ID, den Ausgangszustand, die Klickschritte und den erwarteten Wert. Sage in einem Satz, welche zusätzliche Prüfung der Kurs dadurch erhält.

## Person 2 · Den Test umsetzen

Gebt den ausgewählten Fall und die passenden [Locators](Locators.md) in denselben Chat.

> Schreibe einen einzelnen Playwright-Testblock für TypeScript. Beginne den Testnamen mit T11. Verwende die vorgegebenen Klickschritte und Locators. Prüfe den vereinbarten Sollwert mit einer Assertion. Imports und Reset sind in der Datei vorhanden.

Ersetzt in `tests/ai/T11-ki.spec.ts` den übersprungenen Testblock und führt `npm run ai -- --headed` aus. Vergleicht anschließend beide Shops mit `npm run challenge -- --grep T11 --headed`.

Falls ihr keinen umsetzbaren KI-Vorschlag habt, prüft A03: Wird nach „Preis aufsteigend“ Zitronensaft als erstes Produkt angezeigt?
