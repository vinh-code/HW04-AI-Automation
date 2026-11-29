import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const cases = JSON.parse(readFileSync(new URL('../data/fr-01.json', import.meta.url)));

test.beforeEach(async ({ page }) => {
  await page.goto('/register', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Đăng Ký Tài Khoản' })).toBeVisible();
});

for (const row of cases.filter(item => item.outcome === 'registered')) {
  test(`${row.id} ${row.title}`, async ({ page }) => {
    const form = page.locator('form');
    await form.getByLabel('Họ Tên', { exact: true }).fill(row.name);
    await form.getByLabel('Email', { exact: true }).fill(`hw04-${randomUUID()}@example.test`);
    await form.getByLabel('Mật khẩu', { exact: true }).fill(row.password);
    await form.getByRole('button', { name: 'Đăng Ký' }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
}
