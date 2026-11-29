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

for (const row of cases.filter(item => ['required', 'weak'].includes(item.outcome))) {
  test(`${row.id} ${row.title}`, async ({ page }) => {
    const form = page.locator('form');
    const fields = {
      name: form.getByLabel('Họ Tên', { exact: true }),
      email: form.getByLabel('Email', { exact: true }),
      password: form.getByLabel('Mật khẩu', { exact: true }),
    };
    await fields.name.fill(row.name);
    await fields.email.fill(row.email === 'new' ? `hw04-${randomUUID()}@example.test` : row.email);
    await fields.password.fill(row.password);
    await form.getByRole('button', { name: 'Đăng Ký' }).click();
    if (row.outcome === 'required') {
      expect(await fields[row.field].evaluate(input => input.validity.valueMissing)).toBe(true);
    } else {
      await expect(page.getByText('Mật khẩu quá yếu!', { exact: false })).toBeVisible();
    }
    await expect(page).toHaveURL(/\/register$/);
  });
}

test('REG-12 form có trường xác nhận mật khẩu', async ({ page }) => {
  const passwordFields = page.locator('form input[type=password]');
  await expect(passwordFields, 'Cần trường mật khẩu và trường xác nhận').toHaveCount(2);
});
