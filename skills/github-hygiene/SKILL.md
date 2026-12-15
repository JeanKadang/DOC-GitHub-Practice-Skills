---
name: github-hygiene
description: Use when opening or updating your own pull request (draft, stacked, or ready) in a repository you maintain, responding to review threads on your PR, diagnosing a failing CI check on your PR, handling Dependabot PRs, merging PRs (including batches or merge queues), reverting a merged PR, closing issues, reconciling acceptance criteria, decomposing large work into sub-issues, auditing an issue after a merge, or cleaning up branches — before running gh pr create, gh pr merge, gh issue close, or any merge step. Reviewing a pull request someone else wrote is github-pr-review.
---

# GitHub Hygiene

**Repository conventions win over this skill's defaults** — labels, branch names, commit style, milestones, assignment, and closing-keyword spelling follow what the repository documents or already does (see `github-issue-first`, "Read the repository's conventions first"). These hold in every repository: no merge, release, or destructive step without the maintainer's approval; no issue closed as completed without recorded evidence for each criterion; the after-merge issue audit; and no secret, confidential content, or security-sensitive finding in public text, which takes the private path in `github-security-response`.

Conventions for PR flow, closure, and cleanup. Follow this instead of re-deriving from git history. Issue filing/triage is covered by the separate `github-issue-first` skill — file the issue first, then start work here. Cutting a release, tagging, branch protection, and milestones are `github-releases` — merge here, then ship there. Reviewing a PR before it reaches the merge decision is `github-pr-review`; multi-maintainer board setup is `github-projects`; a release that contains a security fix goes through `github-security-response` first.

This skill's PR/merge ceremony assumes a repo that warrants it. For a
clearly low-stakes repo (no CI, no branch protection, no code that gets
built/deployed/tested), see `github-issue-first`'s "Scaling ceremony to
repo risk" section before applying the full flow below by default.

## The traceability chain

Every change follows one path, and each link is enforced by the tool rather than by memory:

```
issue (#N, priority + category labels, milestone)
  → gh issue develop <N>         # branch created AND linked to the issue
  → PR with "Refs #N"            # links work without promising completion
  → acceptance criteria verified # each criterion has concrete evidence
  → change "Refs" to "Closes"    # only now may merge close the issue
  → milestone                    # groups the release
  → auto-generated release notes # built from the merged PRs
```

Skipping a link doesn't fail loudly — it just quietly returns traceability to human memory. `gh issue develop` is the one most often skipped and the one that buys the most.

## Acceptance criteria are closure gates

Acceptance criteria belong to the issue's implementation work. A completed issue
means every in-scope criterion was evaluated, supported by concrete evidence, and
checked before closure. A green PR, merged code, elapsed time, sunk effort, or a
release deadline does not substitute for that evaluation.

Before approving a merge that would close an issue:

1. Read every closing issue body and identify its acceptance criteria.
2. Map each criterion to evidence in the diff, tests, CI, documentation, or a
   reproducible verification result.
3. Record a concise completion comment linking that evidence.
4. Update satisfied checkboxes with a newline-preserving body file:
   `gh issue edit <N> --body-file <file>`. Do not round-trip multiline Markdown
   through a PowerShell string array; it can flatten the issue body.
5. If any in-scope criterion is unmet or unevaluated, keep it unchecked and use
   `Refs #N` in the PR. The PR may merge, but do not assume the issue stays open.
6. Only when every in-scope criterion passes, change `Refs #N` to `Closes #N`
   and proceed with the ordinary merge gate.

Do steps 2 to 5 when you open the PR, not after the merge. Tick a criterion at
that point when you have seen its evidence hold: a diff plus a test you ran, or
a passing CI run on the PR's head. Do not tick on the strength of the code
alone, and do not wait for the merge for a criterion that already has evidence.
For each criterion left unchecked, say so in the PR and offer the maintainer a
linked follow-up issue or a recorded scope decision; file the issue or record
the decision only when the maintainer agrees. The criterion stays unchecked
until one of those happens.

If a criterion is no longer required, record the scope decision and rationale on
the issue before merge. Mark it explicitly as removed or superseded; never check
it as though it was delivered. Deferred work gets a linked follow-up issue and
the original issue remains open unless its recorded scope is formally changed.

`Refs #N` avoids a PR-body closing keyword; it does not guarantee the issue
stays open when GitHub has a connected development branch. After every merge,
immediately audit the linked issue state and body. If it is closed while any
in-scope acceptance criterion is unchecked, unmet, or unevaluated, reopen it
immediately and record the reason. For work that spans the PR merge, either use
this audit-and-reopen flow or track the PR-scoped work in a child issue and leave
the release-spanning parent unconnected. Every PR-scoped criterion still needs
evidence before merge.

Closing as duplicate, invalid, or not planned is different from completed: use
the appropriate state reason and a human-readable explanation; do not check
criteria that were not delivered.

Audit for completed closures with unchecked task boxes:

```bash
gh issue list --state closed --limit 1000 --json number,title,body,stateReason \
  --jq '.[] | select(.stateReason=="COMPLETED") | select(.body | test("(?m)^\\s*- \\[ \\]")) | "#\(.number)\t\(.title)"'
```

PowerShell:

```powershell
gh issue list --state closed --limit 1000 --json number,title,body,stateReason `
  --jq '.[] | select(.stateReason=="COMPLETED") | select(.body | test("(?m)^\\s*- \\[ \\]")) | "#\(.number)\t\(.title)"'
```

## PR flow

- Before the first branch in a repository this session, run the conventions probe (the same one as `github-issue-first`'s "Read the repository's conventions first"; the lines run unchanged in PowerShell). Its branch names, commit style and closing keyword win over the defaults below.

  ```bash
  git ls-files CONTRIBUTING.md AGENTS.md CLAUDE.md .github/      # documented rules, templates, forms
  gh label list --limit 100
  gh api "repos/{owner}/{repo}/milestones?state=open" --jq '.[].title'
  gh issue list --state all --limit 20 --json number,assignees,milestone --jq '.[] | "#\(.number)\t\(.assignees | length) assignee(s)\t\(.milestone.title // "-")"'
  gh pr list --state merged --limit 10 --json headRefName,title,body --jq '.[] | "\(.headRefName)\t\(.title)\t\(.body | split("\n")[0])"'
  ```

- One branch per issue, named the repository's way. With no convention, use `gh issue develop`'s `<N>-<title>` or a prefix: `fix/…`, `feat/…`, `ci/…`, `test/…`, `docs/…`, `release/x.y.z`. Branch from a fresh `git pull`ed main — never commit on main.
- `main` throughout this skill means the repo's default branch. Look it up with `gh repo view --json defaultBranchRef -q .defaultBranchRef.name` and substitute it where it differs.
- Prefer `gh issue develop <N> --name <branch> --base main --checkout` to start work: it creates the branch and links it to the issue. Start the PR body with `Refs #N`; replace it with `Closes #N` only after the acceptance gate passes. When falling back to `git checkout -b`, add the same `Refs #N` link manually. In a repository whose own convention puts `Closes #N` (or another closing keyword) in the pull request from the start, keep that convention rather than imposing `Refs #N`; the merge then closes the issue, so every in-scope criterion needs recorded evidence before the merge, and the after-merge audit in "Acceptance criteria are closure gates" still applies.
- Commit style: the repository's own; with none, conventional (`fix:`, `feat:`, `ci:`, `test:`, `release:`), subject ≤ 50 chars, body says why. PR body states what changed and how it was verified.
- Wait for CI green on **every required** check and matrix leg (e.g. windows + ubuntu) before merge — `gh pr checks <N> --watch` (or `gh pr checks <N> --required` to isolate required legs). Never merge on a red or pending required check, and never bypass required checks with an admin merge. If an advisory/optional check fails (`continue-on-error`), read its log (`gh run view <id> --log-failed`) and report it to the maintainer rather than ignoring it silently.
- Issues and pull requests share one `#N` number sequence on GitHub. Before running `gh issue edit`, `gh issue close`, or `gh pr merge` from a bare number, confirm you have the right kind (`gh issue view <N>` vs. `gh pr view <N>`).
- **Merging needs the maintainer's explicit approval — ask once per batch** ("merge these N when green?"). The maintainer sometimes merges from the GitHub UI mid-session: before acting on a PR, `git pull` and re-check `gh pr view <N>` state rather than assuming.
- **A closing keyword needs acceptance approval too.** Do not merge a PR carrying
  `Closes #N` until the closure-gate procedure above passes for issue #N. If it
  has not passed, stop before merging, say which criterion has no evidence, and
  offer the two ways forward: record the evidence, or change the PR to `Refs #N`
  and merge. "Merge it" or "merge when green" authorizes the merge, not an edit
  to the PR text, so do not rewrite `Closes` to `Refs` yourself and merge; let
  the maintainer choose.
- **Auto-merge is the maintainer's switch, not the agent's.** GitHub's auto-merge merges a pull request the moment its required checks pass, so enabling it is the merge approval. Turn it on only when the maintainer has said to, only on a pull request whose acceptance criteria already have recorded evidence, and never on one carrying `Closes #N` unless every in-scope criterion is met: an auto-merged `Closes` closes the issue with no chance to run the closure gate first. Otherwise leave it off, merge by hand after approval, and audit the issue afterwards. Check whether the repo allows it with `gh api repos/{owner}/{repo} --jq .allow_auto_merge`; enabling it on a pull request is `gh pr merge <N> --auto` with the repo's merge flag.
- **Draft PRs** (`gh pr create --draft`) signal work-in-progress or early approach checks without paging CODEOWNERS or implying merge readiness. Mark ready with `gh pr ready <N>` once criteria and verification are in place.
- Merge with the repo's configured method. Check `gh repo view --json mergeCommitAllowed,squashMergeAllowed,rebaseMergeAllowed`, use the matching flag (`gh pr merge <N> --merge`, `--squash`, or `--rebase`), and when several are allowed follow the repo's existing history. When squash-merging, inspect the squashed commit message (`--body` / `--subject`) so stray `Closes #N` lines from individual commits do not close an issue before its closure gate passes. If `gh repo view --json deleteBranchOnMerge` reports false, delete the merged remote branch yourself.

### Scope check before push and pull request

Before every `git push` and before `gh pr create`, read the file list the branch
will publish. Secret scanning and push protection catch credentials, not an
unrelated document, export, or archive that was staged by accident, and once it
is on a public pull request, deleting the branch does not remove it.

```bash
git status --short                              # what is staged, modified, untracked
git diff --cached --name-only                   # what the next commit adds
git diff --stat origin/main...HEAD              # everything the push and PR publish
git diff --numstat origin/main...HEAD | awk '$1=="-"'   # binary files on the branch
```

PowerShell (the binary filter differs):

```powershell
git status --short
git diff --cached --name-only
git diff --stat origin/main...HEAD
git diff --numstat origin/main...HEAD | Where-Object { $_ -match '^-\s+-\s' }
```

- Every path must be explained by the issue or the pull request body. A path you
  cannot explain is not pushed.
- **Stop and ask** before pushing a binary, a PDF, an office document, an image
  that is not part of the change, an archive, or anything in a directory the
  change has no reason to touch.
- Stage files by name. Do not run `git add -A` or `git add .` without reading
  the list it produces before committing.
- On a public repository, ask the maintainer before pushing any file outside the
  issue's scope, even one that looks harmless.

If an out-of-scope confidential file is already on a public branch or pull
request, stop and follow `github-security-response`.

### When CI goes red

Never re-run a red job hoping it turns green. Read the failure first:

```bash
gh run list --branch <branch> --limit 5
gh run view <run-id> --log-failed          # only the failing steps
```

- **Genuine failure** (test, lint, build): fix it on the same branch with its own commit; the fix rides the existing PR, no new issue needed — it is the same unit of work.
- **Flake** (network blip, runner timeout, race): `gh run rerun <run-id> --failed`. If the same job flakes twice, that is a real defect in the test suite — file it (`github-issue-first`) rather than re-running a third time.
- **Infrastructure/config break** (missing secret, expired token, action removed): file it as its own issue; it will hit every future PR, not just this one.

### Review threads, stacked PRs, linear-history updates, and reverting merges

Read [pr-reviews-and-recovery.md](pr-reviews-and-recovery.md) before:

- responding to review feedback or inline review threads on your own pull
  request (reading `reviewThreads`, replying in-thread, resolving via GraphQL
  `resolveReviewThread`, and verifying AI/Copilot review comments);
- opening or updating stacked/dependent pull requests (especially retargeting
  after a parent PR squash-merges);
- rebasing a single-author PR branch under `required_linear_history` (using
  `--force-with-lease`); or
- reverting a merged pull request (`git revert -m 1` for merge commits vs.
  single-parent revert for squash, and reopening any auto-closed issue).

### Batch merges and Dependabot pull requests

Read [batch-merge-and-dependabot.md](batch-merge-and-dependabot.md) before
merging a batch of open pull requests under strict up-to-date status checks or
a merge queue, or when handling Dependabot pull requests (`@dependabot rebase`,
overlapping grouped/single bumps, Dependabot-only secrets, and no issue for a
routine green bump).

## Solo vs multi-contributor tracking

- **Solo repo (default)**: no Projects boards — milestones + labels are the whole tracking system; a board is unmaintained overhead.
- **When the repo gains (or expects) additional contributors**, upgrade the scaffolding — board setup, fields, automation and the rest of the multi-maintainer checklist live in the `github-projects` skill; use it rather than improvising a board here. The parts that belong to this skill either way:
  - A **ruleset** on main: require the CI status checks and at least one PR review; contributors never push to main. See `github-releases`.
  - Native blocked-by/blocks relations plus `Depends on: #N` body lines, so pick-up order is visible.
  - CODEOWNERS for review routing; CONTRIBUTING.md pointing at the conventions in this skill.
  - Assign every issue at triage, unless the repository's practice is otherwise — unassigned means unowned.

## Sub-issues for large-scope work

Read [sub-issues.md](sub-issues.md) when decomposing a large multi-PR issue
into native GitHub sub-issues — it covers the internal `id` + `-F` integer
gotcha, maintaining a parent checklist via `--body-file`, and closing children
individually while leaving the parent open until every child is done.

## Structure drift: suggest a restructure early

While doing ordinary work, notice when the layout is about to stop fitting the
repository: one source file holding many unrelated units, a root cluttered with
runner scripts, tests mixed with the distributable, or planned features that will
each add more to the same place. Surface it before the next feature lands, not
after — a restructure is cheapest while the repository is small and has few open
pull requests and consumers' paths to keep working.

- **File it first** (`github-issue-first`) as a `decision-needed` issue that records
  the proposed layout and states what must stay unchanged (exports, public paths,
  behaviour). Do not fold it into a feature pull request.
- **Sequence it.** Do line-ending and ignore-rule fixes first so renames are not
  noisy; then the restructure; then the feature work that touches the same paths.
  Note the order on the affected issues.
- **Make the restructure behaviour-preserving.** Use `git mv` so history follows,
  keep the public surface identical, and keep tests green before and after.
  Update README and CI paths in the same pull request.
- **Check ignore rules** with `git check-ignore -v <path>` for every new path;
  blanket rules such as `*.yml` or `*.json` can silently hide new files.
- The recommended starting layouts and the checks live in `github-repo-bootstrap`
  ("Starting layout") and `github-repo-review` ("The structure baseline"). Do not
  recommend folders a small repository does not need.

## Cleanup checklist (end of session / after release)

- `git checkout main && git pull && git fetch --prune` — local branch listings lie until pruned; verify remote state with `gh api --paginate repos/{owner}/{repo}/branches` before reporting leftover branches.
- Delete merged local branches: `git branch --merged main | grep -v main | xargs -r git branch -d`.
- Working tree clean, everything pushed, no open PRs left unmentioned.
- Run the closed-with-unchecked-boxes audit query (above, under "Acceptance
  criteria are closure gates") against any issue closed this session — the
  PR template's checkbox catches it at merge time for one PR, but this
  catches anything closed a different way (bulk triage, manual `gh issue
  close`) that skipped the reminder.

## Common mistakes

| Mistake | Fix |
|---|---|
| Trusting `git branch -r` for remote state | `git fetch --prune` first, or query the API with `--paginate` |
| Merging own PR without asking | Ask once per batch; check whether the maintainer already merged it |
| Treating merged PR or green CI as proof every criterion passed | Evaluate each criterion, record evidence, and keep the issue open until all in-scope criteria pass |
| Checking a removed or deferred criterion as delivered | Record the scope decision; link follow-up work; never falsify completion |
| Letting `Closes #N` (in PR body or squash commit text) auto-close an unevaluated issue | Use `Refs #N` and inspect squash messages until the acceptance gate passes; reopen immediately if it closes early |
| Committing on main before branching | Branch first; if it happens: branch from the commit, then `git reset --hard origin/main` on main |
| Replying to inline review comments with `gh pr comment`, or guessing `gh pr review --resolve` | Reply via `POST .../pulls/<N>/comments/<id>/replies` and resolve via GraphQL `resolveReviewThread` (`pr-reviews-and-recovery.md`) |
| Reverting a merge commit without `-m 1`, or forgetting to reopen its closed issue | Use `git revert -m 1` for merge commits and reopen any issue the reverted PR closed (`pr-reviews-and-recovery.md`) |
| `gh api -f sub_issue_id=<id>` rejected with "not of type integer" | Use `-F` (capital) with the child's internal `id` (`sub-issues.md`) |
| Adding another feature to an overgrown single file or flat root | Raise a restructure issue first and sequence it before the feature work; see "Structure drift" |
| Pushing after `git add -A` or `git add .` without reading the file list | Run the scope check before every push and `gh pr create`; stage files by name |
| Updating every open PR at once under strict up-to-date checks | Merge serially: update, watch checks, merge, then the next (`batch-merge-and-dependabot.md`) |
| `gh pr update-branch` or a push to refresh a Dependabot PR | `@dependabot rebase`; a push stops Dependabot maintaining it (`batch-merge-and-dependabot.md`) |
| Re-running a red CI job without reading the log | `gh run view <id> --log-failed` first; rerun only a diagnosed flake |
