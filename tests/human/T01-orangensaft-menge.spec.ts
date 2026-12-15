import { expect, test } from '@playwright/test';

test.skip('T01 · Orangensaft-Menge', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-2').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByRole('button', { name: 'Orangensaft Menge erhöhen' }).click();
  const menge = page.getByTestId('quantity-2');

  throw new Error('TODO: Prüft mit toHaveText, dass die Menge 2 angezeigt wird.');
});
