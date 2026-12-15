import { expect, test } from '@playwright/test';

test.skip('T10 · Lagerbestand Mangosaft', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  const hinzufuegen = page.getByTestId('product-3').getByRole('button', { name: 'Hinzufügen' });
  for (let anzahl = 0; anzahl < 5; anzahl += 1) {
    await hinzufuegen.click();
  }
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByRole('button', { name: 'Mangosaft Menge erhöhen' }).click();
  const menge = page.getByTestId('quantity-3');

  throw new Error('TODO: Prüft mit toHaveText, dass die Menge nach dem zusätzlichen Klick bei 5 bleibt.');
});
