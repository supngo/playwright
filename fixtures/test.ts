import { type APIResponse, expect } from '@playwright/test';
import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { TodoPage } from '../pages/TodoPage';

// Holds values that one step produces and a later step checks, e.g. the last API response.
type ApiState = { response?: APIResponse };

type Fixtures = {
  loginPage: LoginPage;
  todoPage: TodoPage;
  apiState: ApiState;
};

// Custom fixtures: step definitions ask for `loginPage`, `todoPage` or `apiState`
// and get a fresh one for every scenario.
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  todoPage: async ({ page }, use) => {
    await use(new TodoPage(page));
  },
  apiState: async ({}, use) => {
    await use({});
  },
});

// Step functions bound to the fixtures above. Import these in steps/*.ts.
export const { Given, When, Then } = createBdd(test);

export { expect };
