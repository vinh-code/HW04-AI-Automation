import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const readData = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url)));
const cases = readData('fr-09');
const products = readData('coupon-fixtures');
const { customer } = readData('accounts');
const money = value => `${value.toLocaleString('en-US')} ₫`;

async function openCheckout(page, productId) {
  await page.goto('/login', { waitUntil: 'domcontentloaded' });
  const credentials = page.locator('form input[required]');
  await credentials.nth(0).fill(customer.email);
  await credentials.nth(1).fill(customer.password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).not.toHaveURL(/\/login$/);
  const product = products.find(item => item.productId === productId);
  await page.goto(`/product/${productId}`, { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: product.productName })).toBeVisible();
  const add = page.getByRole('button', { name: 'Thêm vào giỏ hàng' });
  await add.click();
  // On this pinned SUT, the first click may leave the cart unchanged.
  if (await add.isVisible()) await add.click();
  await expect(page.getByRole('button', { name: 'Đã thêm' })).toBeVisible();
  await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  await page.getByRole('button', { name: /Thanh toán/i }).click();
  await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toBeVisible();
  await expect(page.getByRole('spinbutton')).toHaveValue(String(product.total));
  return product.total;
}

const input = page => page.getByPlaceholder('Nhập mã giảm giá...');
const apply = page => page.getByRole('button', { name: 'Áp dụng' });
const savings = page => page.getByText(/^Tiết kiệm:/);
const total = page => page.getByText(/^Tổng thanh toán:/);

async function assertApplied(page, row) {
  await expect(page.getByText(/Áp dụng thành công/)).toBeVisible();
  await expect(savings(page)).toContainText(money(row.discount));
  await expect(total(page)).toContainText(money(row.final));
}

for (const row of cases.filter(item => item.outcome === 'applied')) {
  test(`${row.id} ${row.title}`, async ({ page }) => {
    await openCheckout(page, row.productId);
    await input(page).fill(row.code);
    await apply(page).click();
    await assertApplied(page, row);
  });
}

for (const row of cases.filter(item => item.outcome !== 'applied')) {
  test(`${row.id} ${row.title}`, async ({ page }) => {
    const original = await openCheckout(page, row.productId);
    await input(page).fill(row.code);
    if (row.outcome === 'disabled') {
      await expect(apply(page)).toBeDisabled();
    } else {
      await apply(page).click();
      if (row.outcome === 'clear') {
        await assertApplied(page, row);
        await input(page).clear();
        await expect(apply(page)).toBeDisabled();
      } else {
        await expect(page.getByText(row.error, { exact: false })).toBeVisible();
      }
    }
    await expect(savings(page)).toBeHidden();
    await expect(total(page)).toContainText(money(original));
  });
}
