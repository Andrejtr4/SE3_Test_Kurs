import { expect, test } from '@playwright/test';

test.skip('T08 · Warenkorbzähler', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  const apfelsaft = page.getByTestId('product-1');
  const hinzufuegen = apfelsaft.getByRole('button', { name: 'Hinzufügen' });
  await hinzufuegen.click();
  const zaehler = page.locator('#cart-count');

  throw new Error('TODO: Klickt ein zweites Mal auf Hinzufügen und prüft mit toHaveText den Zähler 2.');
});
