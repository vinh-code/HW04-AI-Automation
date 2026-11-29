# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr-09.spec.mjs >> CPN-01 giảm đúng 10 phần trăm
- Location: tests/fr-09.spec.mjs:39:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByText(/^Tiết kiệm:/)
Expected: "Tiết kiệm: 100,000 ₫"
Received: "Tiết kiệm: -9,000,000 ₫"
Timeout:  3000ms

Call log:
  - Expect "soft toHaveText" with timeout 3000ms
  - waiting for getByText(/^Tiết kiệm:/)
    10 × locator resolved to <p>…</p>
       - unexpected value "Tiết kiệm: -9,000,000 ₫"

```

```yaml
- paragraph:
  - text: "Tiết kiệm:"
  - strong: "-9,000,000 ₫"
```

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByText(/^Tổng thanh toán:/)
Expected: "Tổng thanh toán: 900,000 ₫"
Received: "Tổng thanh toán: 10,000,000 ₫"
Timeout:  3000ms

Call log:
  - Expect "soft toHaveText" with timeout 3000ms
  - waiting for getByText(/^Tổng thanh toán:/)
    10 × locator resolved to <span class="font-bold text-xl">Tổng thanh toán: 10,000,000 ₫</span>
       - unexpected value "Tổng thanh toán: 10,000,000 ₫"

```

```yaml
- text: "Tổng thanh toán: 10,000,000 ₫"
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import { readFileSync } from 'node:fs';
  3  | 
  4  | const readData = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url)));
  5  | const cases = readData('fr-09');
  6  | const products = readData('coupon-fixtures');
  7  | const { customer } = readData('accounts');
  8  | const money = value => `${value.toLocaleString('en-US')} ₫`;
  9  | 
  10 | async function openCheckout(page, productId) {
  11 |   await page.goto('/login', { waitUntil: 'domcontentloaded' });
  12 |   const credentials = page.locator('form input[required]');
  13 |   await credentials.nth(0).fill(customer.email);
  14 |   await credentials.nth(1).fill(customer.password);
  15 |   await page.getByRole('button', { name: 'Sign In' }).click();
  16 |   await expect(page.getByRole('button', { name: 'Thoát' })).toBeVisible();
  17 |   const product = products.find(item => item.productId === productId);
  18 |   const card = page.getByRole('heading', { name: product.productName, exact: true }).locator('..');
  19 |   await card.getByRole('button', { name: 'Thêm vào giỏ', exact: true }).click();
  20 |   await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  21 |   await page.getByRole('button', { name: /Thanh toán/i }).click();
  22 |   await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toBeVisible();
  23 |   await expect(page.getByRole('spinbutton')).toHaveValue(String(product.total));
  24 |   return product.total;
  25 | }
  26 | 
  27 | const input = page => page.getByPlaceholder('Nhập mã giảm giá...');
  28 | const apply = page => page.getByRole('button', { name: 'Áp dụng' });
  29 | const savings = page => page.getByText(/^Tiết kiệm:/);
  30 | const total = page => page.getByText(/^Tổng thanh toán:/);
  31 | 
  32 | async function assertApplied(page, row) {
  33 |   await expect(page.getByText(/Áp dụng thành công/)).toBeVisible();
  34 |   await expect.soft(savings(page)).toHaveText(`Tiết kiệm: ${money(row.discount)}`);
> 35 |   await expect.soft(total(page)).toHaveText(`Tổng thanh toán: ${money(row.final)}`);
     |                                  ^ Error: expect(locator).toHaveText(expected) failed
  36 | }
  37 | 
  38 | for (const row of cases.filter(item => item.outcome === 'applied')) {
  39 |   test(`${row.id} ${row.title}`, async ({ page }) => {
  40 |     await openCheckout(page, row.productId);
  41 |     await input(page).fill(row.code);
  42 |     await apply(page).click();
  43 |     await assertApplied(page, row);
  44 |   });
  45 | }
  46 | 
  47 | for (const row of cases.filter(item => item.outcome !== 'applied')) {
  48 |   test(`${row.id} ${row.title}`, async ({ page }) => {
  49 |     const original = await openCheckout(page, row.productId);
  50 |     await input(page).fill(row.code);
  51 |     if (row.outcome === 'disabled') {
  52 |       await expect(apply(page)).toBeDisabled();
  53 |     } else {
  54 |       await apply(page).click();
  55 |       if (row.outcome === 'clear') {
  56 |         await assertApplied(page, row);
  57 |         await input(page).clear();
  58 |         await expect(apply(page)).toBeDisabled();
  59 |       } else {
  60 |         await expect(page.getByText(row.error, { exact: false })).toBeVisible();
  61 |       }
  62 |     }
  63 |     await expect(savings(page)).toBeHidden();
  64 |     await expect(total(page)).toHaveText(`Tổng thanh toán: ${money(original)}`);
  65 |   });
  66 | }
  67 | 
```