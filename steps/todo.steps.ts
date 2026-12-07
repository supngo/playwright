import { DataTable } from 'playwright-bdd';
import { Given, When, Then, expect } from '../fixtures/test';

// Clears data through the API so every scenario starts clean.
Given('the todo list is empty', async ({ request }) => {
  await request.delete('/api/todos');
});

Given('I open the todo page', async ({ todoPage }) => {
  await todoPage.goto();
});

// Step keywords are interchangeable: this matches "Given I add ..." and "When I add ...".
When('I add the todo {string}', async ({ todoPage }, title: string) => {
  await todoPage.addTodo(title);
});

When('I add the todos:', async ({ todoPage }, table: DataTable) => {
  for (const [title] of table.raw()) {
    await todoPage.addTodo(title);
  }
});

When('I complete the todo {string}', async ({ todoPage }, title: string) => {
  await todoPage.toggle(title);
});

When('I delete the todo {string}', async ({ todoPage }, title: string) => {
  await todoPage.remove(title);
});

Then('the todo list has {int} item(s)', async ({ todoPage }, count: number) => {
  await expect(todoPage.items).toHaveCount(count);
});

Then('I see the todo {string}', async ({ todoPage }, title: string) => {
  await expect(todoPage.item(title)).toBeVisible();
});

Then('the todo {string} is marked done', async ({ todoPage }, title: string) => {
  await expect(todoPage.item(title)).toHaveClass(/done/);
});

Then('the counter shows {string}', async ({ todoPage }, text: string) => {
  await expect(todoPage.itemsLeft).toHaveText(text);
});

Then('the todo title is shown exactly as {string}', async ({ todoPage }, title: string) => {
  await expect(todoPage.item(title).locator('span')).toHaveText(title);
});
