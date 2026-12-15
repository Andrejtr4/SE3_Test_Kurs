import { expect, test } from '@playwright/test';

test.skip('T03 · Ausverkaufter Traubensaft', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  const traubensaft = page.getByTestId('product-7');
  const hinzufuegen = traubensaft.getByRole('button', { name: 'Hinzufügen' });

  throw new Error('TODO: Prüft mit toBeDisabled, dass Hinzufügen gesperrt ist.');
});
