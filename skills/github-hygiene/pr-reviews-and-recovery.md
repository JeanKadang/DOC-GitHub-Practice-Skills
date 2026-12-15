# Review threads, stacked PRs, linear-history updates, and reverting merges

Companion reference to [SKILL.md](SKILL.md). Read this when responding to review
feedback on your own pull request, managing stacked pull requests, resolving
conflicts under a linear-history rule, or reverting a merged pull request.
Throughout this file `main` means the repository's default branch.

## Responding to review feedback and inline threads

`gh pr view <N>` shows top-level pull request comments and review summaries, not
line-level inline review threads. Always read the inline threads before assuming
all feedback is visible:

```bash
# List inline review comments with their comment IDs (paginated)
gh api --paginate repos/{owner}/{repo}/pulls/<N>/comments \
  --jq '.[] | {id, path, line, user: .user.login, body}'

# List review threads and their resolution state + thread node IDs
gh api graphql -f o=<owner> -f r=<repo> -F n=<N> -f query='
  query($o:String!,$r:String!,$n:Int!){
    repository(owner:$o,name:$r){
      pullRequest(number:$n){
        reviewThreads(first:100){
          nodes{
            id
            isResolved
            path
            line
            comments(first:10){ nodes{ databaseId author{login} body } }
          }
        }
      }
    }
  }'
```

For each review comment:

1. **Verify before changing.** Read the code and tests first. Push back with
   evidence when a suggestion is wrong or out of scope, and never apply a change
   you cannot explain.
2. **Treat AI and Copilot review comments as hypotheses.** Automated reviewers
   (Copilot code review, bot linters) miss repository context and sometimes
   suggest nonexistent APIs or out-of-scope refactors. Verify every claim
   against the code, reply briefly with why if you decline it, and never treat a
   bot comment or approval as satisfying a human review requirement.
3. **Push additional commits rather than force-pushing over active review**
   unless the repository's convention requires a rebased/linear history (below).
4. **Reply inside the thread**, not as a disconnected top-level PR comment:

   ```bash
   gh api -X POST repos/{owner}/{repo}/pulls/<N>/comments/<comment-id>/replies \
     -f body="Fixed in <commit-sha>: <one-line summary>."
   ```

5. **Resolve a thread only after the fix is pushed (or the disagreement is
   settled).** There is no `gh pr review --resolve` flag; resolving a thread
   uses the GraphQL `resolveReviewThread` mutation with the thread node `id`
   from the query above (and respects `required_review_thread_resolution`
   rulesets):

   ```bash
   gh api graphql -f threadId=<thread-node-id> -f query='
     mutation($threadId:ID!){
       resolveReviewThread(input:{threadId:$threadId}){
         thread{ id isResolved }
       }
     }'
   ```

When a repository's convention lets only the reviewer resolve their own thread,
reply with the commit SHA and let the reviewer resolve it.

## Stacked (dependent) pull requests

When PR B builds on PR A's unmerged branch:

1. Open PR B targeting PR A's branch (`gh pr create --base <pr-a-branch>`) so
   reviewers see only PR B's diff, and note `Stacked on #<A>` near the top of
   PR B's body.
2. Keep PR B as a **draft** (`gh pr create --draft`) or clearly marked blocked
   until PR A merges so it is not merged out of order.
3. **After PR A merges**, retarget PR B to `main` if GitHub did not do so
   automatically, then update PR B onto the fresh `main`:

```bash
gh pr edit <B> --base main
git fetch origin
# If PR A was merged with a merge commit:
git checkout <pr-b-branch> && git merge origin/main
# If PR A was squash-merged (merge would replay PR A's commits as conflicts):
git rebase --onto origin/main <old-pr-a-tip-sha> <pr-b-branch>
git push --force-with-lease origin <pr-b-branch>
```

Confirm PR B's diff (`gh pr diff <B> --stat`) shows only PR B's files before
marking it ready (`gh pr ready <B>`).

## Updating a branch under linear-history or rebase-only rules

Prefer merging the fresh base (`git merge origin/main`) on shared branches.
When a repository enforces `required_linear_history` or rebase-only merges — and
nobody else is committing to your PR branch — rebase onto the fresh base and
push with `--force-with-lease` (never bare `--force`, which silently overwrites
concurrent pushes):

```bash
git fetch origin
git checkout <branch>
git rebase origin/main
# resolve any conflicts, then re-run local checks
git push --force-with-lease origin <branch>
```

If another contributor or maintainer has pushed commits to your branch, stop and
confirm before rewriting history.

## Reverting a merged pull request

Never `git reset` or force-push `main` to undo a bad merge. Revert on a new
branch and open a revert pull request (with the maintainer's approval to merge):

```bash
git checkout main && git pull --ff-only
git checkout -b revert/<pr-number>-<short-slug>

# For a squash-merged or rebased commit (single parent):
git revert <commit-sha>

# For a merge commit (two parents — -m 1 keeps main's side):
git revert -m 1 <merge-commit-sha>

git push -u origin revert/<pr-number>-<short-slug>
gh pr create --title "revert: <original PR title> (#<pr-number>)" --body-file <file>
```

After the revert PR merges:

1. **Audit any issue the original PR closed.** Reopen it (`gh issue reopen <N>`)
   and record that the change was reverted by `#<revert-pr>` so the tracker
   never claims reverted work is still delivered.
2. **Uncheck any acceptance criteria** on that issue that no longer hold on
   `main` using `gh issue edit <N> --body-file <file>`.
