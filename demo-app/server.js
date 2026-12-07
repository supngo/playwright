// A tiny demo app (no dependencies) so the sample tests have something to run against.
// Pages: /login, /todos   API: GET/POST/DELETE /api/todos
const http = require('http');

const PORT = process.env.PORT || 3000;
const VALID_USER = { username: 'demo', password: 'password123' };
let todos = [];
let nextId = 1;

const layout = (title, body) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 480px; margin: 40px auto; padding: 0 16px; }
  input, button { font-size: 16px; padding: 8px; margin: 4px 0; }
  .error { color: #b00020; }
  li { display: flex; justify-content: space-between; padding: 4px 0; }
  li.done span { text-decoration: line-through; color: #888; }
</style></head><body>${body}</body></html>`;

const loginPage = layout('Login', `
  <h1>Sign in</h1>
  <form id="login-form">
    <label>Username <input id="username" name="username" autocomplete="username"></label><br>
    <label>Password <input id="password" name="password" type="password" autocomplete="current-password"></label><br>
    <button type="submit">Sign in</button>
    <p class="error" role="alert" hidden></p>
  </form>
  <script>
    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await fetch('/api/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.value, password: password.value }),
      });
      if (res.ok) { location.href = '/todos'; return; }
      const err = document.querySelector('.error');
      err.textContent = 'Invalid username or password';
      err.hidden = false;
    });
  </script>`);

const todosPage = layout('Todos', `
  <h1>My todos</h1>
  <form id="add-form">
    <input id="new-todo" placeholder="What needs to be done?" aria-label="New todo">
    <button type="submit">Add</button>
  </form>
  <ul id="todo-list" aria-label="Todo list"></ul>
  <p id="count"></p>
  <script>
    async function load() {
      const items = await (await fetch('/api/todos')).json();
      const list = document.getElementById('todo-list');
      list.innerHTML = '';
      for (const t of items) {
        const li = document.createElement('li');
        li.className = t.done ? 'done' : '';
        li.innerHTML = '<label><input type="checkbox"' + (t.done ? ' checked' : '') + '> <span></span></label><button>Delete</button>';
        li.querySelector('span').textContent = t.title;
        li.querySelector('input').addEventListener('change', async (e) => {
          await fetch('/api/todos/' + t.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ done: e.target.checked }) });
          load();
        });
        li.querySelector('button').addEventListener('click', async () => {
          await fetch('/api/todos/' + t.id, { method: 'DELETE' });
          load();
        });
        list.appendChild(li);
      }
      const left = items.filter(t => !t.done).length;
      document.getElementById('count').textContent = left + (left === 1 ? ' item' : ' items') + ' left';
    }
    document.getElementById('add-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('new-todo');
      if (!input.value.trim()) return;
      await fetch('/api/todos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: input.value.trim() }) });
      input.value = '';
      load();
    });
    load();
  </script>`);

function readJson(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); } });
  });
}

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type });
  res.end(type === 'application/json' ? JSON.stringify(body) : body);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const idMatch = url.pathname.match(/^\/api\/todos\/(\d+)$/);

  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/login')) return send(res, 200, loginPage, 'text/html');
  if (req.method === 'GET' && url.pathname === '/todos') return send(res, 200, todosPage, 'text/html');

  if (req.method === 'POST' && url.pathname === '/api/login') {
    const { username, password } = await readJson(req);
    const ok = username === VALID_USER.username && password === VALID_USER.password;
    return send(res, ok ? 200 : 401, ok ? { ok: true } : { error: 'Invalid credentials' });
  }
  if (req.method === 'GET' && url.pathname === '/api/todos') return send(res, 200, todos);
  if (req.method === 'POST' && url.pathname === '/api/todos') {
    const { title } = await readJson(req);
    if (!title) return send(res, 400, { error: 'title is required' });
    const todo = { id: nextId++, title, done: false };
    todos.push(todo);
    return send(res, 201, todo);
  }
  if (req.method === 'DELETE' && url.pathname === '/api/todos') { todos = []; return send(res, 204, ''); }
  if (idMatch) {
    const id = Number(idMatch[1]);
    const todo = todos.find((t) => t.id === id);
    if (!todo) return send(res, 404, { error: 'not found' });
    if (req.method === 'PATCH') { Object.assign(todo, { done: !!(await readJson(req)).done }); return send(res, 200, todo); }
    if (req.method === 'DELETE') { todos = todos.filter((t) => t.id !== id); return send(res, 204, ''); }
  }
  send(res, 404, { error: 'not found' });
}).listen(PORT, () => console.log(`Demo app running at http://localhost:${PORT}`));
