import { expect, test } from '@playwright/test';

test('visits the app root url', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/weather$/);
  await expect(page.locator('app-weather ion-title')).toContainText('Monitoreo Ambiental');
});
