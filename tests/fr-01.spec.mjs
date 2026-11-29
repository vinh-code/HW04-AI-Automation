import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const cases = JSON.parse(readFileSync(new URL('../data/fr-01.json', import.meta.url)));

for (const row of cases) {
  test(`${row.id} ${row.title}`, async ({ page }) => {
    await page.goto('/register', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Đăng Ký Tài Khoản' })).toBeVisible();

    const form = page.locator('form');
    const passwordFields = form.locator('input[type=password]');
    if (row.outcome === 'confirmation') {
      await expect(passwordFields, 'Cần trường mật khẩu và trường xác nhận').toHaveCount(2);
      return;
    }

    // The SUT renders adjacent labels without for/id associations.
    const field = label => form.locator('label').filter({ hasText: label })
      .locator('xpath=following-sibling::input[1]');
    const fields = {
      name: field(/^Họ Tên$/),
      email: field(/^Email$/),
      password: field(/^Mật khẩu$/),
    };
    await fields.name.fill(row.name);
    await fields.email.fill(row.email === 'new' ? `hw04-${randomUUID()}@example.test` : row.email);
    await fields.password.fill(row.password);
    if (await passwordFields.count() === 2) await passwordFields.nth(1).fill(row.password);

    await form.getByRole('button', { name: 'Đăng Ký', exact: true }).click();
    if (row.outcome === 'registered') {
      await expect(page).toHaveURL(/\/login$/);
      return;
    }
    if (row.outcome === 'required') {
      const missing = await fields[row.field].evaluate(input => ({
        focused: document.activeElement === input,
        missing: input.validity.valueMissing,
      }));
      expect(missing).toEqual({ focused: true, missing: true });
    } else {
      await expect(page.getByText('Mật khẩu quá yếu!', { exact: false })).toBeVisible();
    }
    await expect(page).toHaveURL(/\/register$/);
  });
}
