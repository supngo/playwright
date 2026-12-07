import { When, Then, expect } from '../fixtures/test';

// API steps use the `request` fixture: no browser page is needed, so they are very fast.
// The response is kept in `apiState` so a later Then step can check it.

When('I create the todo {string} through the API', async ({ request, apiState }, title: string) => {
  apiState.response = await request.post('/api/todos', { data: { title } });
});

When('I create a todo without a title through the API', async ({ request, apiState }) => {
  apiState.response = await request.post('/api/todos', { data: {} });
});

When(
  'I sign in through the API as {string} with password {string}',
  async ({ request, apiState }, username: string, password: string) => {
    apiState.response = await request.post('/api/login', { data: { username, password } });
  },
);

Then('the response status is {int}', async ({ apiState }, status: number) => {
  expect(apiState.response?.status()).toBe(status);
});

Then('the response is the todo {string}, not done', async ({ apiState }, title: string) => {
  expect(await apiState.response!.json()).toMatchObject({ title, done: false });
});

Then('the API lists {int} todo(s)', async ({ request }, count: number) => {
  const list = await request.get('/api/todos');
  expect(list.ok()).toBeTruthy();
  expect(await list.json()).toHaveLength(count);
});
