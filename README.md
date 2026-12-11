# web-wdio-mcp-demo

End-to-end tests for the McDonald's US website (https://www.mcdonalds.com/) written with WebdriverIO v10, TypeScript and Jasmine.

## Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 22.23.4+ (22.x), 24.22.1+ (24.x), or 26.12.1+ | WebdriverIO v10 requires one of these. Developed on Node 26.15.0. |
| npm | Bundled with Node.js | Developed on npm 11.21.3. |
| Google Chrome | Current stable | The tests run in Chrome. WebdriverIO downloads a matching ChromeDriver automatically. |
| Git | Any recent version | Optional, for version control. |

The `wdio-mcp` MCP server (see `.mcp.json`) and the `npx wdio session` shell tool are optional. They help explore the site and check selectors, but they are not needed to run the tests.

## Environment setup

1. Clone the repository and change into it:

   ```sh
   git clone <repository-url> web-wdio-mcp-demo
   cd web-wdio-mcp-demo
   ```

2. Install the dependencies from `package-lock.json`:

   ```sh
   npm ci
   ```

   Use `npm install` if you are adding or updating dependencies. `npm ci` is for a clean install that matches the lock file.

3. Check the setup with a type check. This needs no browser:

   ```sh
   npx tsc --noEmit -p tsconfig.json
   ```

   This should finish with no output and exit code 0.

There is no build step. TypeScript is only type-checked (`noEmit`), and WebdriverIO runs the `.ts` files directly.

## Running the tests locally

All commands are run from the project root.

| Command | What it runs |
| --- | --- |
| `npm run test:smoke` | The `smoke` suite: all specs tagged `@smoke`. |
| `npm run wdio` | Every spec matching `test/specs/**/*.ts`. |
| `npx wdio run wdio.conf.ts --suite smoke` | Same as `npm run test:smoke`, without the npm script. |
| `npx wdio run wdio.conf.ts --spec test/specs/homeAloneMeal.e2e.ts` | A single spec file. |

The browser opens in a visible Chrome window. The spec reporter prints results to the terminal.

### Test suites

Suites are defined in the `suites` block of `wdio.conf.ts`.

| Suite | Specs | Tag | Run with |
| --- | --- | --- | --- |
| `smoke` | `test/specs/homeAloneMeal.e2e.ts` | `@smoke` | `npm run test:smoke` |

Each test scenario is documented in `specs/` and tagged there (`@smoke`, `@regression` or `@critical`). When you add a test, add its spec to the suite that matches its tag in `wdio.conf.ts`.

## Folder structure

```
web-wdio-mcp-demo/
├── .agents/
│   └── skills/
│       └── wdio-session/
│           └── SKILL.md
├── .claude/
│   ├── settings.json
│   └── settings.local.json
├── specs/
├── test/
│   ├── pageobjects/
│   └── specs/
├── .gitignore
├── .mcp.json
├── AGENTS.md
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── wdio.conf.ts
```

- **`.agents/skills/wdio-session/`**: instructions for driving the app from the shell with `npx wdio session`.
- **`.claude/`**: Claude Code settings. They declare the `wdio-mcp` server.
- **`specs/`**: human-readable test plans in Markdown. Each file describes scenarios with priority, tags, steps and assertions.
- **`test/`**: all test code.
  - **`test/pageobjects/`**: page object classes, one per page. Each holds the selectors for a page and the actions a test can take on it.
  - **`test/specs/`**: the test files. Each file ends in `.e2e.ts` and runs as a Jasmine suite.
- **`.mcp.json`**: the project-level MCP server configuration for `wdio-mcp`.
- **`AGENTS.md`**: instructions for AI agents working in this repository. Covers the locator priority rules and the test conventions.
- **`package.json`** and **`package-lock.json`**: dependencies and npm scripts. `package-lock.json` pins exact versions, so use `npm ci` for a reproducible install.
- **`tsconfig.json`**: TypeScript settings for type checking the test code, page objects and `wdio.conf.ts`.
- **`wdio.conf.ts`**: the WebdriverIO configuration. It sets the base URL, the Chrome capability, the Jasmine framework, the spec reporter and the `suites` block.

## Known issues

None currently.