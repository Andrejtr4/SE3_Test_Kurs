import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
});

// Für die Live-Demo den Platzhalter durch den ausgewählten Testblock ersetzen.
test.skip('T11 · KI-Test', async () => {});
