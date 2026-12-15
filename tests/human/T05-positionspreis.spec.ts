import { expect, test } from '@playwright/test';

test.skip('T05 · Positionspreis', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-5').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByRole('button', { name: 'Erdbeer-Smoothie Menge erhöhen' }).click();
  const preis = page.getByTestId('line-5');

  throw new Error('TODO: Prüft mit toHaveText, dass die Position 8,98 € anzeigt.');
});
