import { type Locator, type Page, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly addButton: Locator;
  readonly items: Locator;
  readonly itemsLeft: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByLabel('New todo');
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.items = page.getByRole('list', { name: 'Todo list' }).getByRole('listitem');
    this.itemsLeft = page.locator('#count');
  }

  async goto() {
    await this.page.goto('/todos');
  }

  async addTodo(title: string) {
    await this.newTodoInput.fill(title);
    await this.addButton.click();
    // Wait for the new item to render before moving on, so the next action
    // doesn't hit a list that is still being re-drawn.
    await expect(this.item(title)).toBeVisible();
  }

  item(title: string): Locator {
    return this.items.filter({ hasText: title });
  }

  async toggle(title: string) {
    await this.item(title).getByRole('checkbox').click();
  }

  async remove(title: string) {
    await this.item(title).getByRole('button', { name: 'Delete' }).click();
  }
}
