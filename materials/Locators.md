# Juice Shop – Locator-Übersicht
Alle Selektoren stammen aus dem bereitgestellten Website-Code. Keine Fehlerlösungen.

| Produkt | Test-ID | Warenkorb-ID | Menge | Positionspreis |
|---|---|---|---|---|
| Apfelsaft | product-1 | cart-1 | quantity-1 | line-1 |
| Orangensaft | product-2 | cart-2 | quantity-2 | line-2 |
| Mangosaft | product-3 | cart-3 | quantity-3 | line-3 |
| Ananassaft | product-4 | cart-4 | quantity-4 | line-4 |
| Erdbeer-Smoothie | product-5 | cart-5 | quantity-5 | line-5 |
| Bananen-Smoothie | product-6 | cart-6 | quantity-6 | line-6 |
| Traubensaft | product-7 | cart-7 | quantity-7 | line-7 |
| Zitronensaft | product-8 | cart-8 | quantity-8 | line-8 |
| Kiwi-Smoothie | product-9 | cart-9 | quantity-9 | line-9 |

| Element | Locator (jeweils mit `page.`) |
|---|---|
| Suchfeld | `getByLabel('Produktsuche')` |
| Produktkarten | `locator('.product')` |
| Produktkarte Apfelsaft | `getByTestId('product-1')` |
| Produktpreis | `getByTestId('product-1').locator('strong')` |
| Trefferanzeige | `locator('#results')` |
| Kategorie | `getByLabel('Kategorie')` |
| Sortierung | `getByLabel('Sortierung')` |
| Warenkorb öffnen | `getByRole('button', { name: /Warenkorb \(/ })` |
| Warenkorbzähler | `locator('#cart-count')` |
| Plus | `getByRole('button', { name: 'Apfelsaft Menge erhöhen' })` |
| Minus | `getByRole('button', { name: 'Apfelsaft Menge verringern' })` |
| Entfernen | `getByRole('button', { name: 'Apfelsaft entfernen' })` |
| Warenkorb leeren | `getByRole('button', { name: 'Warenkorb leeren' })` |
| Rabattcode | `getByLabel('Rabattcode')` |
| Anwenden | `getByRole('button', { name: 'Anwenden' })` |
| Rabattstatus | `locator('#coupon-status')` |
| Zwischensumme | `locator('#subtotal')` |
| Rabattbetrag | `locator('#discount')` |
| Versand | `locator('#shipping')` |
| Gesamtbetrag | `locator('#total')` |
| Zur Kasse | `getByRole('button', { name: 'Zur Kasse' })` |
| Name | `locator('#customer-name')` |
| E-Mail | `locator('#email')` |
| Adresse | `locator('#address')` |
| PLZ | `locator('#zip')` |
| Bestellung abschließen | `getByRole('button', { name: 'Bestellung abschließen' })` |
| Bestellungen öffnen | `getByRole('button', { name: 'Bestellungen', exact: true })` |
| Bestellliste | `locator('#order-list')` |
| Meldung | `getByRole('status')` |
| Produkte öffnen | `getByRole('button', { name: 'Produkte', exact: true })` |
| Zurücksetzen | `getByRole('button', { name: 'Zurücksetzen' })` |

Kategorien: `all`, `Klassisch`, `Exotisch`, `Smoothie`. Sortierung: `default`, `asc`, `desc`. Für Geldbeträge normalisiert Playwright bei String-Assertions auch geschützte Leerzeichen.
