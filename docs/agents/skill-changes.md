# Local skill changes

Skills under `.claude/skills/` are symlinks into `.agents/skills/`. Both folders are gitignored, and the skills are overwritten when they are reinstalled or updated. This file lists how each skill differs from upstream, so the changes can be re-applied afterwards. Describe the current difference, not its history, and update the entry whenever a skill is edited.

Step numbers are upstream's. "Checks" means this repo's typecheck, lint and test commands.

## implement-spec

- **Intro and step 6**: run at most 4 implementers at once, instead of "maximum concurrency".
  _Why:_ a larger fan-out can hit the account's rate limit and kill every running agent together.
- **Step 3**: create the integration branch from `main`. If the name is taken, show `git log main..<branch>` and ask before moving it.
  _Why:_ moving it could drop commits that haven't landed.
- **Step 4, branches**:
  - Start with `git checkout -b ticket/<spec>/<slug> <integration-tip-sha>`, with the sha pasted in literally, instead of resetting the worktree.
    _Why:_ "resets" leads to `git reset --hard`, and the worktree guard refuses `$(…)`. The `<spec>` part avoids clashes with branches from earlier runs.
  - Rebase onto the integration tip before reporting done, instead of merging it in.
    _Why:_ keeps each ticket's commits without merge commits.
- **Step 4, commands**:
  - Edit files with Edit/Write. Use Bash for git, checks and read-only searches: one command per call, from the worktree root, with globs quoted and no pipe after `git`.
    _Why:_ the worktree guard refuses heredocs, edit scripts, `cd` chains and commands it can't parse.
  - Write a variable before a colon as `${B}:path`.
    _Why:_ zsh reads `$B:a…` as a modifier.
  - Run only the affected tests while iterating, then the full suite once, in the foreground with a long timeout. If a command moves to the background, wait for its completion notice, not a `sleep` or polling loop.
    _Why:_ parallel full runs starve each other, and polling loops can hang.
- **Step 4, reporting**:
  - Report check results with the sha they ran on.
    _Why:_ shows whether the final commit was tested.
  - Never write to dex. Report outcomes to the orchestrator, which claims and completes tickets one at a time.
    _Why:_ parallel dex writes silently lose tasks (see `issue-tracker.md`).
  - Report any skill edit the ticket needs. The orchestrator makes it in the main checkout and updates this file.
    _Why:_ the skill folders are gitignored, so they are missing from worktrees.
- **Step 5**: the merger runs on `model: "haiku"` and lands tickets by fast-forward:
  - If `git merge-base --is-ancestor <integration-branch> <ticket-branch>` passes, run `git merge --ff-only`. If not, first rebase inside the worktree holding the ticket branch (`git -C <path> rebase <integration-branch>`).
    _Why:_ git won't rebase a branch that is checked out in another worktree.
  - On a conflict, run `git rebase --abort` and report it. The orchestrator gives the ticket to an implementer to resolve.
  - Install dependencies in any worktree it creates, then run the checks in the integration branch's worktree. The orchestrator names that path in the prompt. Report the path, the sha and any temporary branches.
    _Why:_ a fast-forward runs no pre-commit hook, and mergers have run checks in the wrong checkout.
- **Step 7**: after `code-review`, run `ponytail:ponytail-review` on the same range. Fix both reviews' findings on `ticket/<spec>/review-fixes`, reporting as in step 4. Repeat `ponytail-review` on the fixes until it reports no Must fix and no Should fix.
  _Why:_ `ponytail-review` reads the connected code and finds behaviour bugs that `code-review` misses.
- **Step 8**: finish on a tested tip. The PR parts apply only once the repo has a GitHub remote.
  - Rebase the integration branch onto `origin/main` (local `main` without a remote). Resolve small conflicts; for conflicts in logic, abort and ask the user.
  - Run the checks on that tip, and quote the results and sha in the report and PR body.
    _Why:_ results from a stale base don't describe what will be merged.
  - Push with `--force-with-lease`, write the body with the `pr` skill, then use `gh pr create --body-file`, or `gh pr edit --body-file` if a draft PR exists. Report the URL.
- **Step 9**: clean up in two stages.
  - Now: run `git worktree remove` on every worktree the run created or that holds one of its branches, including mergers' worktrees. List any it refuses. Keep the integration and ticket branches.
    _Why:_ a leftover worktree stops the user checking out the integration branch.
  - After the merge: once `gh pr view <integration-branch> --json state` shows `MERGED`, update `main` and delete the run's branches with `git branch -D`. For a local merge, use `git branch -d`.
    _Why:_ a rebase merge gives commits new shas, so `-d` refuses branches that have landed.

## implement

- **Review**: after `code-review`, run the same `ponytail:ponytail-review` loop as `implement-spec` step 7.
- **Browser check**: when the diff changes a screen, screenshot it in a browser before review.
  _Why:_ tests don't catch layout problems.

## to-tickets

- **Step 3**: check ticket pairs for overlap, including tickets that add to the same file. Give each its own new file where possible; otherwise add a blocking edge.
  _Why:_ parallel tickets in one file cause repeated rebase conflicts, and overlapping tickets get built twice.
- **Step 3**: put edits to a shared page, such as a user guide, in one final ticket blocked by the tickets it describes.
  _Why:_ parallel tickets overwrite each other's text.

## To add later

These rules are **not in the skills yet**. They come from another project and need code or tooling this repo doesn't have. When one becomes relevant, adapt it, edit the skill and move the entry to its section above.

### Once there is a stack

- **implement-spec steps 4, 5 and 8**: replace "checks" with the real commands, and cap the test runner's workers in the test script itself.
  _Why:_ parallel implementers running unbounded test suites starve each other.
- **implement-spec step 4, worktree setup**: implementers install dependencies before starting, or a `WorktreeCreate` hook in `.claude/settings.json` does it. The hook must also create the worktree, since it replaces the default git behaviour. `.claude/` is gitignored, so the hook setting needs a gitignore exception to be shared.
  _Why:_ new worktrees have no installed dependencies or build output. Only mergers are told to install them today.
- **implement-spec step 4, codebase map**: if a SessionStart hook provides a codebase map, the orchestrator pastes it into each implementer prompt.
  _Why:_ subagents don't receive it, and guess paths that don't exist.
- **code-review step 3**: name this repo's standards file, once it has one, instead of the generic examples.
  _Why:_ saves looking for files that don't exist.

### Once there is an app to run

- **implement-spec step 8, e2e**: the orchestrator runs the e2e suite once on the final tip, before any push. Implementers don't run it. If worktrees share ports or a database, put a run lock in the e2e script itself.
  _Why:_ implementers queueing on one e2e environment serialise the whole run.
- **implement, browser check**: name the dev server's URL and log file, a scripted sign-in, and a gitignored folder inside the repo for screenshots. Run chrome-devtools with `--isolated`.
  _Why:_ a locked shared browser profile or a missing sign-in leaves screens unchecked, and chrome-devtools refuses paths outside the workspace.
- **to-tickets step 3, guide text**: if the user guide has a word limit, state it in the final guide ticket.
  _Why:_ parallel tickets each broke the limit and trimmed each other's text.

### Once there is quality tooling

- **tdd, rules of the loop, and implement-spec step 4**: after the last green slice, run a CRAP check (complexity against test coverage) on the changed files. Functions above 10 go to review as refactor targets. If the check already runs the full test suite, don't run the suite separately.
  _Why:_ a local-only check is never run without a trigger in the loop.
- **Mutation testing**: keep it out of `implement-spec`. The user runs it separately on what changed since the last successful run, and survivors become a follow-up ticket.
  _Why:_ it makes each spec run take too long.

### Only if dex is replaced by local markdown

- **to-tickets step 6 (new) and implement-spec step 8**: keep an overview and a done list of specs. `to-tickets` adds the spec to the overview. `implement-spec` moves it to done in its last commit, after the rebase onto `main`.
  _Why:_ parallel specs edit the same rows, so moving it earlier causes conflicts. dex already tracks open and completed specs.
