# Sub-issues for large-scope work

Companion reference to [SKILL.md](SKILL.md). Read this when decomposing a large
multi-PR issue into native GitHub sub-issues.

Use native GitHub sub-issues whenever a single issue's work will span multiple
PRs or sessions — not only when contributors need to pick up children
independently. In a solo repo, the reason isn't parallelization, it's
**resumability and blast-radius control**: if a session ends mid-work, the next
one reads the parent issue's sub-issue list and knows exactly which units are
done, in-flight, or untouched, instead of re-deriving state from chat history or
a half-finished diff. If a bad batch ships, it's isolated to one sub-issue and
one PR, not tangled into a giant one-shot change.

Trigger: a mechanical or repetitive task decomposes naturally into batches (one
per chapter, module, service, file group, etc.) and doing it all in one PR would
be unreviewable or too risky to revert as a unit.

## Mechanics

```bash
# 1. File one issue per batch (same title/label/assignee conventions as
#    github-issue-first), then link each as a native sub-issue of the parent:
id=$(gh api repos/{owner}/{repo}/issues/<child-number> --jq .id)
gh api -X POST repos/{owner}/{repo}/issues/<parent-number>/sub_issues -F sub_issue_id="$id"

# 2. Verify the link:
gh api --paginate repos/{owner}/{repo}/issues/<parent-number>/sub_issues --jq '.[].number'
```

**Gotcha:** the endpoint wants the child's internal `id` (a large opaque
number), not its `number` (the small one everyone reads/types) — fetch it first.
And it must be sent as a *typed* field with `-F` (capital), not `-f` (lowercase,
which sends it as a string and gets rejected with `Invalid property
/sub_issue_id: "..." is not of type integer`).

## Parent checklist and closure

Keep a **checklist in the parent issue's body** alongside the native links —
`- [x] #84 -- batch name (16 files) -- done, PR #90` — since the native
sub-issue UI shows open/closed state but not which PR closed it; the checklist
is what a human skimming the issue actually reads. Update it each time a batch
merges. Edit it through a newline-preserving body file, not an inline
`--body "..."` string (same hazard as the closure-evidence step in
[SKILL.md](SKILL.md)):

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

Close each child issue individually as its PR merges (`Closes #<child>` once its
criteria pass); leave the parent open until every child is closed and every
parent acceptance criterion has recorded evidence.
