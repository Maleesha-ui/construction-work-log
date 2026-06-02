import { expect, test } from '@playwright/test';

test('can add and delete a work entry', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('text=Construction Work Log')).toBeVisible();

  await page.getByRole('button', { name: 'Add entry' }).click();

  const today = new Date().toISOString().slice(0, 10);
  await page.getByLabel('Date', { exact: true }).fill(today);
  await page.getByLabel('Work type').selectOption({ label: 'Concrete pouring' });
  await page.getByLabel('Volume').fill('12');
  await page.getByLabel('Unit').selectOption('m3');
  await page.getByLabel('Performer').fill('Test User');

  await Promise.all([
    page.waitForResponse((response) => response.url().includes('/api/work-entries') && response.status() === 201),
    page.getByRole('button', { name: 'Save entry' }).click(),
  ]);

  await expect(page.locator('table')).toContainText('Test User');
  await expect(page.locator('table')).toContainText('Concrete pouring');

  page.on('dialog', (dialog) => dialog.accept());

  const deleteButton = page.getByRole('button', { name: 'Delete' }).first();
  await deleteButton.click();

  await expect(page.locator('tbody tr')).toHaveCount(0);
});
