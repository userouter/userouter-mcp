# Contributing to userouter-mcp

Thanks for helping improve the Userouter MCP server.

## Before you start

- For bugs, open an [issue](https://github.com/userouter/userouter-mcp/issues/new/choose) with steps to reproduce.
- For new tools or behaviour changes, open an issue first so the design can be agreed before you write code.
- Security problems go through [SECURITY.md](SECURITY.md), not public issues.

## Local setup

Requires Node.js 20 or later.

```bash
git clone https://github.com/userouter/userouter-mcp.git
cd userouter-mcp
npm install
npm test
```

## Making a change

1. Create a branch from `main`.
2. Write or update tests in `test/` first; every tool has protocol-level tests in `test/server.test.ts`.
3. Keep changes focused. Run the full check before pushing:

   ```bash
   npm run typecheck && npm test && npm run build
   ```

4. Use [Conventional Commits](https://www.conventionalcommits.org) for messages, e.g. `feat: add list_providers tool`
   or `fix: handle empty model list`.
5. Open a pull request and fill in the template. CI must pass on Node.js 20, 22 and 24.

## Guidelines

- Never write to stdout outside the MCP transport; diagnostics go to stderr.
- Never log API keys, prompts or completions.
- Validate every tool input with a zod schema and return API failures as tool errors, not exceptions.
- Update `README.md` and `CHANGELOG.md` when a tool or setting changes.

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
