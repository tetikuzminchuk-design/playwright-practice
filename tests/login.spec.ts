import { test, expect, Page } from '@playwright/test';

const URL = 'https://parabank.parasoft.com/parabank/index.htm';

// створює нового вигаданого користувача і виходить з кабінету
async function createUser(page: Page) {
  const username = `qa${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const password = `Test-${Math.random().toString(36).slice(2, 10)}`;

  await page.goto(URL);
  await page.getByRole('link', { name: 'Register' }).click();

  const fields = ['firstName', 'lastName', 'address.street', 'address.city',
    'address.state', 'address.zipCode', 'phoneNumber', 'ssn'];
  for (const field of fields) {
    await page.locator(`[id="customer.${field}"]`).fill('12345');
  }
  await page.locator('[id="customer.username"]').fill(username);
  await page.locator('[id="customer.password"]').fill(password);
  await page.locator('[id="repeatedPassword"]').fill(password);
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();

  return { username, password };
}

async function logIn(page: Page, username: string, password: string) {
  await page.locator('input[name="username"]').fill(username);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: 'Log In' }).click();
}

test('TC1: login with correct password', async ({ page }) => {
  const user = await createUser(page);
  await logIn(page, user.username, user.password);

  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
});

test('TC2: login with wrong password', async ({ page }) => {
  const user = await createUser(page);
  await logIn(page, user.username, 'wrong-password');

  await expect(page.getByText('The username and password could not be verified.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log Out' })).toHaveCount(0);
});