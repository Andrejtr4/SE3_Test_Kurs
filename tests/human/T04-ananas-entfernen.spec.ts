import { expect, test } from '@playwright/test';

test.skip('T04 · Ananassaft entfernen', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-4').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByRole('button', { name: 'Ananassaft entfernen' }).click();
  const ananassaft = page.getByTestId('cart-4');

  throw new Error('TODO: Prüft mit toHaveCount, dass es keine Ananassaft-Position mehr gibt.');
});
