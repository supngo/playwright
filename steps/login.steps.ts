import { Given, When, Then, expect } from '../fixtures/test';

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.goto();
});

When('I sign in as {string} with password {string}', async ({ loginPage }, username: string, password: string) => {
  await loginPage.login(username, password);
});

Then('I am on the todos page', async ({ page }) => {
  await expect(page).toHaveURL(/\/todos$/);
  await expect(page.getByRole('heading', { name: 'My todos' })).toBeVisible();
});

Then('I see the login error {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.errorMessage).toHaveText(message);
});

Then('I am still on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/\/login$/);
});
