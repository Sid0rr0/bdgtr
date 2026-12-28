## Agent skills

### Issue tracker

Issues are dex tasks in `.dex/`; only one agent may write at a time. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default roles, stored as a `Status:` line in the task description. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context. See `docs/agents/domain.md`.

## Commands

Needs Node 24 or later, pnpm and [uv](https://docs.astral.sh/uv/) (it runs crapper). Once per checkout, in `app/`: `pnpm install && pnpm exec playwright install chromium webkit`.

Run from the repo root. CI runs `make -j check test` on every push.

- `make dev`: the app with live reload.
- `make test`: unit and screen tests (Vitest), then Playwright in Chromium and WebKit against the built app.
- `make check`: type checks, then the CRAP limit of 10 on the coverage from Vitest.
- One test file, in `app/`: `pnpm exec vitest run src/screens/App.test.ts` or `pnpm exec playwright test app.spec.ts --project webkit`.

## Code rules

- **CRAP limit**: no exceptions. Crapper only sees named top-level functions, named top-level arrow functions and class methods. So any handler or view containing a decision is a named top-level function, such as `update: { SavedDraft: savedDraft }`. It doesn't see `function*` declarations or `Effect.fn(...)`: write `const f = (x) => Effect.gen(function*() { ... })` instead, against Effect's own advice.
- **Imports in `app/src/`**: `screens` and `sync` may import `data`; `data` imports none of the others. Only `main.ts` and the worker's entry file connect `browser` to the rest. Checked in review.
- `data` and `sync` run without a browser. `make check` type-checks them without browser types. Code only a browser can run goes in `browser`, at complexity 2 or less per function.
- Create a folder only when its first code needs it. Unit and screen tests sit beside their code; Playwright tests are in `app/test/browser/` and import `test` from `./test.ts`, which gives each test an on-disk profile.
- `effect` and every `@effect/*` package are pinned to one exact version. Change them together. Effect's docs for that version are in `app/node_modules/effect/AGENTS.md`.

## Commits

Write commit messages in [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) format. Commits up to `a28eaa8` predate this rule; don't copy their style.
