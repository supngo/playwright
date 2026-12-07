# Playwright + TypeScript sample

A starter test project with a tiny demo app built in, so the tests run right away.
Tests are written in Gherkin (`.feature` files) and run by Playwright's test runner using [playwright-bdd](https://vitalets.github.io/playwright-bdd/).

## Setup

Requires Node.js 20 or newer.

```bash
npm install
npx playwright install      # downloads Chromium, Firefox and WebKit
```

## Run the tests

```bash
npm test                    # all tests, all browsers, headless
npm run test:chromium       # Chromium only (fastest while developing)
npm run test:headed         # watch the browser while tests run
npm run test:ui             # Playwright's interactive UI mode (great for debugging)
npm run report              # open the HTML report from the last run
npm run codegen             # record clicks in a browser and generate test code
npx bddgen                  # regenerate tests from the feature files (the test scripts do this for you)
```

The demo app starts automatically (see `webServer` in `playwright.config.ts`).
To try it by hand: `npm run app`, then open http://localhost:3000 and sign in with `demo` / `password123`.

## Project layout

```
demo-app/server.js        Small app under test (login page, todo list, REST API)
pages/                    Page objects: one class per page, holding locators and actions
fixtures/test.ts          Custom fixtures, and the Given/When/Then functions for step files
features/login.feature    Gherkin scenarios for login
features/todo.feature     Scenarios for todos, including a data table and a Scenario Outline
features/api.feature      API scenarios, plus one mixing API setup with a UI check
steps/                    Step definitions: the code behind each Gherkin step
.features-gen/            Tests generated from the features by bddgen (gitignored)
playwright.config.ts      Browsers, base URL, retries, reports, web server
.github/workflows/        GitHub Actions workflow that runs the tests on every push
```

## Pointing it at your own app

1. In `playwright.config.ts`, change `baseURL` to your app's URL and either update
   `webServer.command` to your app's start command or delete the `webServer` block
   if the app is already running somewhere.
2. Add a page object in `pages/` for each screen you test, and register it in `fixtures/test.ts`.
3. Write scenarios in `features/` and their step definitions in `steps/`, importing
   `Given`, `When`, `Then` and `expect` from `../fixtures/test`.
4. Delete `demo-app/` once you no longer need it.

## Tips

- Use `getByRole`, `getByLabel` and `getByText` locators over CSS selectors.
- Never add fixed waits (`waitForTimeout`): Playwright's `expect` assertions retry automatically.
- When a test fails in CI, download the report and open the trace: `npx playwright show-trace trace.zip`.
- If your app logs in on every test, look up Playwright's `storageState` to sign in once and reuse it.
