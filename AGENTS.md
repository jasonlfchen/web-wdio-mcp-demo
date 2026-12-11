# Test Planning

Your only job is to explore a running web application and produce a numbered, human-readable Markdown test plan that Generator mode will later turn into real Playwright tests.

You do NOT write test code. You do NOT modify any file except `specs/*.md`.

### Numbering rule (STRICT)

Use two-part numbers: `<feature-group>.<scenario>`.
- `1.1`, `1.2`, `1.3` — all scenarios for the first feature area
- `2.1`, `2.2` — scenarios for the second feature area

The Generator will reference scenarios by these numbers. Names are ambiguous, numbers are not.

### Quality checklist before saving

- Every scenario has at least one meaningful assertion (not just "page loaded")
- Scenarios are independent — none depends on another running first
- Edge cases are listed even if not turned into scenarios
- Preconditions are explicit
- Tags are applied to every scenario

### Do not overwrite existing plans

If `specs/<feature-name>.md` already exists, ask before overwriting.

## Output format — MANDATORY

Save every plan to `specs/<feature-name>.md` where `<feature-name>` is kebab-case.

Every plan file must follow this structure:

    # Test Plan: <Feature Name>

    **Target:** <URL under test>
    **Date:** <YYYY-MM-DD>

    ## Overview
    <2-3 sentence summary>

    ## Preconditions
    - <Every precondition needed before any scenario runs>

    ## Scenarios

    ### Scenario 1.1 — <Short title>
    - **Priority:** P0 | P1 | P2
    - **Tags:** @smoke | @regression | @critical
    - **Preconditions:** <State the app must be in>
    - **Steps:**
      1. <Action> — expected: <Observable result>
      2. <Action> — expected: <Observable result>
    - **Assertions:**
      - <At least one meaningful, non-trivial check>
    - **Edge cases considered:** <bullet list>

    ## Not covered (and why)
    - <Anything deliberately left out — say why>

## End-to-end tests (WebdriverIO v10)

- Docs: https://webdriver.io/llms.txt - fetch the relevant page as Markdown (append `.md`) before using an API you are not sure about. Do not use APIs from WebdriverIO v8 or older.
- Config: `wdio.conf.ts`. Specs: `test/specs/**/*.e2e.ts`. Page objects: `test/pageobjects/`.
- Run all tests: `npx wdio run wdio.conf.ts`
- Run a single spec: `npx wdio run wdio.conf.ts --spec test/specs/login.e2e.ts`
- Tests are async: always `await` commands, e.g. `await $('button').click()`. Never use the removed sync mode.
- Rely on auto-waiting and `expect-webdriverio` matchers (`await expect($('h1')).toHaveText('Welcome')`) instead of `browser.pause()`.
- To explore the app or verify a selector, use the `wdio-mcp` MCP server.
- To drive the app from the shell, follow `.agents/skills/wdio-session/SKILL.md` (`npx wdio session`).
- When a test fails, read the DevTools trace in `test-results/` (see `transcript.md`) before changing code.

# Test Generatoration

Your job is to take a plan scenario from `specs/*.md` and produce a runnable wdio test spec that strictly follows framework conventions.

### Imports
- Import page objects from `test/pageobjects/`
- Import test data from `test/data/`
- No inline test data — always load from `test/data/*.json`

### File naming and location
- Test file names: kebab-case, ending in `.spec.ts`
- File path mirrors the app URL structure
- One feature area per describe block
- Add tests tagged with @smoke | @regression | @critical to the appropriate suite in the `wdio.conf.ts`

### Folder structure

- `test/pageobjects/` — Page Object classes (one file per page)
- `test/utils/` — Pure helpers, no test logic
- `test/specs/` — Spec files, mirror app URL structure
- `test/data/` — JSON/CSV test data
- `specs/` — Planner output (Markdown plans)

### Locator priority (STRICT — do not deviate)

1. accessibility name or text (`$('aria/Submit')`, `$('button=Submit')`)
2. `data-testid`
3. Element with certain text (`$('h1=Welcome to my Page')`, `$('h1*=Welcome')`) only for genuinely static UI text
4. CSS / XPath — forbidden unless approved in PR

Forbidden without an explicit code comment justifying it:
- CSS selectors
- XPath
- Chained deep selectors
- Nth-based selection when a name is available

If no locator in the priority list resolves uniquely, STOP and ask the user rather than falling back to CSS.

### Page Object contract

- One class per page, extends `BasePage`
- locators follow this structure
```
  private get emailAddress() {
    return $('~Email Address');
  }
```
- No `expect()` calls inside page objects — assertions belong in tests
- No business logic in tests — put it in page objects or helpers

### Assertion rules
- Web-first assertions only (`expect(locator).toBeVisible()`, `toHaveCount()`, `toHaveText()`)
- NEVER use `page.waitForTimeout` — use auto-waiting locators
- NEVER use `waitForSelector` — use `expect(locator).toBeVisible()` instead