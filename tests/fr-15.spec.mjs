import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const readData = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url)));
const cases = readData('fr-15');
const { admin } = readData('accounts');
const productRow = (page, name) => page.getByRole('row').filter({
  has: page.getByRole('cell', { name, exact: true }),
});
const table = page => page.getByRole('table').filter({
  has: page.getByRole('columnheader', { name: 'Tên SP', exact: true }),
});
const productForm = page => page.locator('form').filter({
  has: page.getByRole('button', { name: 'Lưu sản phẩm' }),
});
const save = page => page.getByRole('button', { name: 'Lưu sản phẩm' });

async function openProducts(page) {
  await page.getByText('Sản phẩm', { exact: true }).click();
  await expect(table(page)).toBeVisible();
}

async function fillProduct(page, fields) {
  const form = productForm(page);
  await form.getByPlaceholder('Tên sản phẩm').fill(fields.name);
  await form.getByPlaceholder('Giá tiền').fill(fields.price);
  if (fields.description !== undefined) await form.getByPlaceholder('Mô tả').fill(fields.description);
  if (fields.category !== undefined) await form.getByRole('combobox').selectOption(fields.category);
}

function productResponse(page, method) {
  return page.waitForResponse(response =>
    response.request().method() === method &&
    (method === 'POST'
      ? new URL(response.url()).pathname === '/api/products'
      : /^\/api\/products\/\d+$/.test(new URL(response.url()).pathname))
  );
}

async function createProduct(page, fields) {
  await fillProduct(page, fields);
  const [response] = await Promise.all([productResponse(page, 'POST'), save(page).click()]);
  expect(response.ok()).toBe(true);
  const row = productRow(page, fields.name);
  await expect(row).toBeVisible();
  await expect(row).toContainText(`${fields.price} ₫`);
  return row;
}

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5174/', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Email').fill(admin.email);
  await page.getByPlaceholder('Password').fill(admin.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'EShop Admin' })).toBeVisible();
  await openProducts(page);
});

for (const row of cases.filter(item => ['create', 'required', 'reject'].includes(item.operation))) {
  test(`${row.id} ${row.title}`, async ({ page }, testInfo) => {
    const name = row.nameLength ? row.name.repeat(row.nameLength) :
      row.name.length > 1 && row.name.trim() ? `${row.name} ${testInfo.project.name}` : row.name;
    if (row.operation === 'create') {
      await createProduct(page, { ...row, name });
      return;
    }
    await fillProduct(page, { ...row, name });
    if (row.operation === 'required') {
      await save(page).click();
      const nameInput = productForm(page).getByPlaceholder('Tên sản phẩm');
      expect(await nameInput.evaluate(input => input.validity.valueMissing)).toBe(true);
      await expect(nameInput).toBeFocused();
      return;
    }

    const [response] = await Promise.all([productResponse(page, 'POST'), save(page).click()]);
    if (response.ok()) {
      // Preserve the visible effect of accepting an invalid product before failing.
      await expect(productForm(page).getByPlaceholder('Tên sản phẩm')).toHaveValue('');
      await expect(productRow(page, name.trim()).last()).toBeVisible();
    }
    expect(response.ok(), `Sản phẩm không hợp lệ bị từ chối, HTTP thực tế: ${response.status()}`).toBe(false);
  });
}
