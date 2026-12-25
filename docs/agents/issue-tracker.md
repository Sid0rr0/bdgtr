# Issue tracker: dex

Issues and specs for this repo live as [dex](https://dex.rip) tasks in `.dex/tasks.jsonl`, committed to git. Use the `dex` CLI, never edit the file by hand. If `dex` is missing: `npm install -g @zeeg/dex`. GitHub sync is off.

## Rules

- **One writer at a time.** Parallel dex writes silently lose tasks. Never run `create`, `edit`, `start`, `complete`, `archive` or `delete` concurrently. When subagents run in parallel, only the orchestrator writes; subagents report back to it.
- **In a git worktree**, dex defaults to a separate, empty store. Point it at the main checkout in every shell call that uses dex:
  `export DEX_STORAGE_PATH="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/.dex"`

## Conventions

dex has no labels or comments, so both live in the description:

```
Status: needs-triage
Category: bug

<body>

## Comments

- 2026-01-31: <comment>
```

- **Labels**: `Status:` is the triage role (see `triage-labels.md`), `Category:` is `bug` or `enhancement`, `Type:` is a wayfinder label. Omit lines that don't apply. No `Status:` line means unlabeled.
- **Create**: `dex create "<title>" -d "<description>"`
- **Spec and tickets**: the spec is a parent task; each ticket is a subtask, `--parent <spec-id>`.
- **Blocking**: `-b <id>,<id>` on create, or `dex edit <id> --add-blocker <id>`. Create blockers first.
- **Read**: `dex show <id> --full`, or `--json`. Plain `show` truncates.
- **List**: `dex list --json`. Add `--all` to include completed tasks.
- **Find by status**: `dex list "Status: needs-triage" --json`. This is a text search, so check that the match is the `Status:` line.
- **Comment or relabel**: `dex edit <id> -d` replaces the whole description. Read it with `dex show <id> --json | jq -r .description`, change it, and write all of it back. The limit is 50 KB.
- **Claim**: `dex start <id>`. It fails if already claimed; don't use `--force` unless the user says so.
- **Close**: `dex complete <id> --result "<outcome>"`, with `--commit <sha>` if there is one. For `wontfix`, set the status first, then complete with the reason. A parent can't be completed while subtasks are open.

PRs are not a request surface.

## When a skill says "publish to the issue tracker"

Create a dex task.

## When a skill says "fetch the relevant ticket"

Run `dex show <id> --full`. The user will normally pass the ID.

## Wayfinding operations

- **Map**: a top-level task with `Type: wayfinder:map`, holding the Notes / Decisions-so-far / Fog body.
- **Child ticket**: a subtask of the map with `Type: wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`) and no `Status:`.
- **Frontier**: `dex list <map-id> --ready --json | jq '.[] | select(.parent_id != null and .started_at == null)'`; first wins. `--ready` alone includes claimed tasks, and the map itself once its tickets are done.
- **Claim**: `dex start <id>`, before any work.
- **Resolve**: `dex complete <id> --result "<answer>"`, then add a context pointer (gist + task ID) under the map's `## Decisions so far`.
