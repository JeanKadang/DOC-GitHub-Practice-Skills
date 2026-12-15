---
name: github-hygiene
description: Use when opening or updating your own pull request in a repository you maintain, diagnosing a failing CI check on your PR, handling Dependabot PRs, merging PRs (including batches or merge queues), closing issues, reconciling acceptance criteria, decomposing large work into sub-issues, auditing an issue after a merge, or cleaning up branches — before running gh pr create, gh pr merge, gh issue close, or any merge step. Reviewing a pull request someone else wrote is github-pr-review.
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
- Merge with the repo's configured method. Check `gh repo view --json mergeCommitAllowed,squashMergeAllowed,rebaseMergeAllowed`, use the matching flag (`gh pr merge <N> --merge`, `--squash`, or `--rebase`), and when several are allowed follow the repo's existing history. If `gh repo view --json deleteBranchOnMerge` reports false, delete the merged remote branch yourself.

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

### Merging a batch under strict status checks

When the default branch requires branches to be up to date before merging, each
merge puts every other open pull request behind. Check before merging a batch:

```bash
gh api repos/{owner}/{repo}/rules/branches/main --jq '.[] | select(.type=="required_status_checks") | .parameters.strict_required_status_checks_policy'
gh api graphql -f query='query($o:String!,$r:String!){repository(owner:$o,name:$r){mergeQueue(branch:"main"){url}}}' -f o=<owner> -f r=<repo>
```

`true` from the first means strict checks; a non-null `mergeQueue` from the
second means the branch has a merge queue. A legacy branch protection rule can
set the same requirement (`gh api repos/{owner}/{repo}/branches/main/protection`).

- **With a merge queue, use it.** GitHub's docs say it "provides the same
  benefits" as the up-to-date requirement "but does not require a pull request
  author to update their pull request branch". GitHub's merge-queue pages, read
  2026-11-12, do not state which plans or account types offer it, so detect it
  per repository as above rather than assuming.
- **Without one, merge serially**, one pull request at a time: `gh pr update-branch <N>`
  (or `@dependabot rebase` for a Dependabot pull request, below), then
  `gh pr checks <N> --watch`, then merge, then re-read the next one's state
  before touching it. Do not update every pull request at once: each merge makes
  the others stale again and the CI runs are wasted.
- **Order the batch**: independent and small changes first, a change other pull
  requests depend on before them, and Dependabot pull requests after the human
  ones that touch the same files. A pull request that conflicts after an update
  is resolved on its own branch by merging the fresh base, never by rebasing a
  shared branch.
- One maintainer approval per batch still covers the whole loop. Each merge is
  still followed by the issue audit in "Acceptance criteria are closure gates".

### Dependabot pull requests

Dependabot pull requests are maintained by Dependabot, not by you.

- **Refresh with comment commands, not pushes**: `@dependabot rebase` to bring
  it up to date, `@dependabot recreate` to rebuild it and overwrite any edits,
  `@dependabot ignore this dependency` (or `this major version`, `this minor version`,
  `this patch version`) to close it and stop that update.
- **A push stops Dependabot.** By GitHub's docs, Dependabot "will stop rebasing a
  pull request once extra commits have been pushed to it". If a bump needs a code
  change (a test that pins the dependency's version, say), either make it in a
  separate pull request first, or push it and accept that you now keep the
  branch up to date yourself with `gh pr update-branch`. A commit message
  containing `[dependabot skip]` lets Dependabot force-push over your commit
  instead.
- **Overlap**: a grouped update and a single update can bump the same package.
  Merge the grouped one first, then `@dependabot rebase` the single one: when the
  base already has the version, Dependabot closes it as up to date (observed
  behaviour; GitHub's docs do not describe grouped-versus-single overlap).
- **Secrets**: a workflow triggered by a Dependabot pull request gets only
  Dependabot secrets, not Actions secrets, and a read-only `GITHUB_TOKEN` by
  default. A check that fails only on Dependabot pull requests for a missing
  secret is a configuration problem: add the secret under Dependabot secrets,
  not a retry.
- **No issue for a routine bump.** A green dependency update needs no issue and
  no `Refs #N`: the pull request is its own record, and it merges with the batch
  approval like any other. File an issue when the bump needs human work (a
  breaking change, a failing check that needs code) and link the pull request
  to it. A vulnerability alert goes through `github-security-response`.

GitHub's Dependabot behaviour above is from GitHub's docs on managing Dependabot
pull requests, its comment commands, and automating Dependabot with GitHub
Actions, checked 2026-11-12.

## Solo vs multi-contributor tracking

- **Solo repo (default)**: no Projects boards — milestones + labels are the whole tracking system; a board is unmaintained overhead.
- **When the repo gains (or expects) additional contributors**, upgrade the scaffolding — board setup, fields, automation and the rest of the multi-maintainer checklist live in the `github-projects` skill; use it rather than improvising a board here. The parts that belong to this skill either way:
  - A **ruleset** on main: require the CI status checks and at least one PR review; contributors never push to main. See `github-releases`.
  - Native blocked-by/blocks relations plus `Depends on: #N` body lines, so pick-up order is visible.
  - CODEOWNERS for review routing; CONTRIBUTING.md pointing at the conventions in this skill.
  - Assign every issue at triage, unless the repository's practice is otherwise — unassigned means unowned.

## Sub-issues for any large-scope issue, solo repo included

Use native GitHub sub-issues whenever a single issue's work will span
multiple PRs or sessions — not only when contributors need to pick up
children independently. In a solo repo, the reason isn't parallelization,
it's **resumability and blast-radius control**: if a session ends mid-work,
the next one reads the parent issue's sub-issue list and knows exactly
which units are done, in-flight, or untouched, instead of re-deriving state
from chat history or a half-finished diff. If a bad batch ships, it's
isolated to one sub-issue and one PR, not tangled into a giant one-shot
change.

Trigger: a mechanical or repetitive task decomposes naturally into batches
(one per chapter, module, service, file group, etc.) and doing it all in one
PR would be unreviewable or too risky to revert as a unit.

**Mechanics:**

```bash
# 1. File one issue per batch (same title/label/assignee conventions as
#    github-issue-first), then link each as a native sub-issue of the parent:
id=$(gh api repos/{owner}/{repo}/issues/<child-number> --jq .id)
gh api -X POST repos/{owner}/{repo}/issues/<parent-number>/sub_issues -F sub_issue_id="$id"

# 2. Verify the link:
gh api repos/{owner}/{repo}/issues/<parent-number>/sub_issues --jq '.[].number'
```

**Gotcha:** the endpoint wants the child's internal `id` (a large opaque
number), not its `number` (the small one everyone reads/types) — fetch it
first. And it must be sent as a *typed* field with `-F` (capital), not `-f`
(lowercase, which sends it as a string and gets rejected with `Invalid
property /sub_issue_id: "..." is not of type integer`).

Keep a **checklist in the parent issue's body** alongside the native links —
`- [x] #84 -- batch name (16 files) -- done, PR #90` — since the native
sub-issue UI shows open/closed state but not which PR closed it; the
checklist is what a human skimming the issue actually reads. Update it each
time a batch merges. Edit it through a newline-preserving body file, not an
inline `--body "..."` string (same hazard as the closure-evidence step above):

```bash
gh issue view <parent> --json body --jq .body > parent-body.md
# edit parent-body.md: tick the finished child, add the PR number
gh issue edit <parent> --body-file parent-body.md
```

PowerShell:

```powershell
gh issue view <parent> --json body --jq .body | Set-Content -Encoding utf8 parent-body.md
# edit parent-body.md: tick the finished child, add the PR number
gh issue edit <parent> --body-file parent-body.md
```

Close each child issue individually as its PR merges (`Closes #<child>` in
the PR body does this automatically); leave the parent open until every
child is closed.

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
| Trusting `git branch -r` for remote state | `git fetch --prune` first, or query the API |
| Merging own PR without asking | Ask once per batch; check whether the maintainer already merged it |
| Treating merged PR or green CI as proof every criterion passed | Evaluate each criterion, record evidence, and keep the issue open until all in-scope criteria pass |
| Checking a removed or deferred criterion as delivered | Record the scope decision; link follow-up work; never falsify completion |
| Letting `Closes #N` auto-close an unevaluated issue | Use `Refs #N` until the acceptance gate passes (where the repository uses `Closes` from the start, hold the merge instead); reopen immediately if it closes early |
| Committing on main before branching | Branch first; if it happens: branch from the commit, then `git reset --hard origin/main` on main |
| `gh api -f sub_issue_id=<id>` rejected with "not of type integer" | Use `-F` (capital), not `-f` — sub_issue_id must be sent as a typed integer, not a string |
| Linking a sub-issue by its `number` instead of its `id` | The sub-issues endpoint wants the internal `id` — `gh api repos/{owner}/{repo}/issues/<number> --jq .id` first |
| Adding another feature to an overgrown single file or flat root | Raise a restructure issue first and sequence it before the feature work; see "Structure drift" |
| Pushing after `git add -A` or `git add .` without reading the file list | Run the scope check before every push and `gh pr create`; stage files by name |
| Updating every open PR at once under strict up-to-date checks | Merge serially: update, watch checks, merge, then the next |
| `gh pr update-branch` or a push to refresh a Dependabot PR | `@dependabot rebase`; a push stops Dependabot maintaining it |
| Re-running a red CI job without reading the log | `gh run view <id> --log-failed` first; rerun only a diagnosed flake |
