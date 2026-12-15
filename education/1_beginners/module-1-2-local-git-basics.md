# Module 1.2: Local Git Basics

**Audience:** Anyone who's done Module 1.1 (or already works comfortably in
the GitHub web UI) and is ready to use `git` on the command line.
**Format:** Self-paced, hands-on, in a terminal against the shared sandbox
repo. Facilitator-note callouts mark optional group activities.
**Timing:** ~45 min.

Module 1.1 taught the workflow entirely through the GitHub web UI — no
install, no command line. That's a genuinely valid way to work, and plenty
of people stay there. This session is for when you want (or need) the
command line: it teaches the four things the web UI hides from you that
bite people the first time they hit them for real — staging, conflicts, and
undoing a mistake — plus the everyday clone/push/pull loop.

Several later hands-on modules (Modules 1.5 to 1.7, 2.4, 3.6, 4.9, 4.12, and
4.13) assume a local clone or VS Code, with paper alternatives where noted. Do
this module before Module 1.5 and Module 2.1 if you plan to use `git` or `gh`
locally (or use the visual [VS Code lessons](../lessons/vscode/README.md) if
you prefer VS Code's Source Control buttons first).

![Three files on a desk. Two are packed into a staging box with git add; the box is sealed and labeled with git commit. The third file stays on the desk.](../graphics/module-1-2-local-git-basics.svg)

![Three undo commands: restore is a pencil eraser and the edit is gone, revert is a void slip that adds a correction and is safe to share, reset tears out pages and rewrites history.](../graphics/module-1-2-local-git-basics-undo.svg)

## Learning objectives

By the end of this session, you will have:

- Explained the difference between the working tree, the staging area, and
  a commit.
- Cloned a repo, pushed a branch, and pulled someone else's changes.
- Caused and resolved a real merge conflict, on purpose, once, somewhere
  safe.
- Used `git restore`, `git revert`, and `git reset` to undo three different
  kinds of mistake — and knows which one to reach for.

## Setup

You need `git` installed locally and a clone of the sandbox repo. If you
haven't cloned it yet:

```bash
git clone <sandbox-repo-url>
cd <sandbox-repo-name>
```

Everything below happens on your own branch, in your own clone — nothing
here can break `main` or anyone else's work.

**Permissions:** you need write access to the sandbox repository to push branches, `git` installed, and working credentials (for example from `gh auth login`).

**Starting state:** a local clone of the sandbox on `main`, with a clean `git status`.

**Success state:** you can explain working tree, staging area, and commit in your own words; your own branch is pushed; you have resolved a real conflict; you have used `git restore`, `git revert`, and `git reset` on three different mistakes; and `git status` is clean.

**Likely errors:**

- `git push` is refused or asks for a password: your credentials are not set up, or the remote is the wrong address. Run `git remote -v`, and sign in again with `gh auth login`.
- `git merge` says "Already up to date" and no conflict appears: you did not commit on **both** branches, or you edited different lines. Edit the **same first line** of `CONTRIBUTORS.md` on each.
- `git commit` says "Author identity unknown" or "Please tell me who you are", or your commits show the wrong name: Git does not know your name and email yet. Set them as in [step 2 of Module 0.8](../0_prerequisites/module-0-8-connect-vs-code-to-git-github-and-an-llm.md#2-tell-git-who-you-are), then run the commit again.
- `git commit` opens an editor you cannot leave: in vim type `:wq`, in nano press Ctrl+X, or avoid it with `git commit -m "message"`.
- Conflict markers (`<<<<<<<`) are still in the file: search for them and remove all of them before `git add`. If you want to start over, `git merge --abort` puts you back where you were.

**Cleanup:** when you finish, return to `main` (`git checkout main`), delete both conflict branches and your scratch branch locally (`git branch -D <name>`), and delete the ones you pushed (`git push origin --delete <name>`). Check that `git branch` and `git status` look the way they did at the start.

## Three things, one file

The single most common point of confusion in git: **working tree**,
**staging area**, and **commit** are three different states, and most
mistakes come from not knowing which one you're looking at.

```mermaid
flowchart LR
    A[Working tree<br/>files on disk, as you edited them] -->|git add| B[Staging area<br/>what the NEXT commit will contain]
    B -->|git commit| C[Commit<br/>a permanent snapshot in history]
    B -.->|git restore --staged| A
```

What this shows: `git add` doesn't save your work — it marks it as "ready
to be included next time you commit," and `git restore --staged` unstages it
back to the working tree without deleting your edits. The commit is the only
one of the three that's actually permanent history (and `git restore <file>`
discards uncommitted edits in the working tree — see "Undoing a mistake" below).

Try it:

```bash
git checkout -b module-1-2-<your-name>
echo "My scratch line" >> CONTRIBUTORS.md
git status                 # working tree: modified, not staged
git add CONTRIBUTORS.md
git status                 # staged: ready to commit
git commit -m "Scratch line for Module 1.2"
git status                 # working tree clean — it's in history now
```

`git status` at each step is the habit worth keeping — it tells you exactly
which of the three states you're in, every time.

## The everyday loop: clone, push, pull

You already cloned once, in Setup. The other two:

```bash
git push -u origin module-1-2-<your-name>   # send your branch to GitHub
git pull                                    # bring down changes others pushed
```

`push` only sends what you've committed — staged-but-uncommitted changes
never leave your machine. `pull` is really two steps at once (fetch, then
merge) — worth knowing, because that merge step is exactly where the next
section's conflict comes from.

## Causing (and fixing) a real merge conflict

Conflicts feel alarming the first time only because nobody's shown you one
on purpose yet. Here's a safe one, guaranteed to happen:

```mermaid
flowchart TD
    A[Two branches from main] --> B[Branch A edits the first line<br/>of CONTRIBUTORS.md and is pushed]
    A --> C[Branch B edits the same line<br/>differently and is committed]
    B --> D[Merge A into B]
    C --> D
    D --> E{Same lines changed<br/>differently?}
    E -- No --> F[Git merges on its own]
    E -- Yes --> G[Git stops and writes<br/>conflict markers into the file]
    G --> H[Edit the file: delete the markers,<br/>keep what makes sense]
    H --> I[git add the file, then git commit<br/>to finish the merge]
```

What this shows: how the conflict below comes about and how it ends. Git never
loses either version; it stops and asks you to decide.

1. Make sure `main` is current: `git checkout main && git pull`.
2. Create two branches from it. Put your own name in both, because everyone
   pushes to the same sandbox and a shared name would collide:

   ```bash
   git checkout -b conflict-a-<your-name>
   git checkout main
   git checkout -b conflict-b-<your-name>
   ```

3. Switch back to `conflict-a-<your-name>` (`git checkout conflict-a-<your-name>`),
   edit the **first line** of `CONTRIBUTORS.md`, commit, and push it.
4. Switch to `conflict-b-<your-name>` (`git checkout conflict-b-<your-name>`), edit that **same
   first line** to something different, commit, and try to merge
   `conflict-a-<your-name>` into it:

   ```bash
   git merge conflict-a-<your-name>
   ```

5. Git stops and tells you it can't auto-merge. Open `CONTRIBUTORS.md` —
   you'll see conflict markers:

   ```text
   <<<<<<< HEAD
   your version of the line
   =======
   the other branch's version of the line
   >>>>>>> conflict-a-<your-name>
   ```

6. Edit the file by hand: delete the markers, keep whichever line (or a
   combination) makes sense, save.
7. `git add CONTRIBUTORS.md`, then `git commit` to finish the merge (git
   pre-fills a merge commit message — accepting it is fine).

That's the entire mechanism. A conflict is never git losing data — both
versions exist, in full, right there in the file; it's just asking you to
decide which one (or what combination) survives.

> **Facilitator note (optional group activity):** run this as a pair
> exercise — two people, one conflict, resolving it together over a screen
> share. Seeing someone else's first conflict resolved calmly is worth more
> than reading about it.

## Undoing a mistake: three commands, three different jobs

These get confused because they all "undo" something — but each undoes a
different *kind* of thing, and using the wrong one has different blast
radius.

| Command | Undoes | Rewrites history? | Safe on a pushed/shared branch? |
| --- | --- | --- | --- |
| `git restore <file>` | Uncommitted changes in the working tree | No — nothing was committed yet | Nothing shared is touched, but the discarded edit is gone for good: git never recorded it |
| `git revert <commit>` | An already-committed change | No — adds a new commit that undoes the old one | Yes — safe on shared branches |
| `git reset <commit>` | Moves the branch pointer itself | Yes — can discard commits entirely (`--hard`) | Only on a branch nobody else has pulled. `--hard` also discards uncommitted edits, which the reflog can't bring back |

```mermaid
flowchart TD
    A[What do you want to undo?] --> B{Is it committed yet?}
    B -- No --> C["git restore FILE:<br/>the edit is gone for good"]
    B -- Yes --> D{Has anyone else<br/>pulled that commit?}
    D -- Yes --> E["git revert COMMIT:<br/>adds a correcting commit"]
    D -- No --> F["git reset COMMIT moves the branch back;<br/>git revert still works"]
```

What this shows: which of the three commands fits. Ask first whether the change
is committed, then whether anyone else has it. Of the commands that undo a
commit, only `git revert` is safe on a branch other people have pulled.

Try each one on your scratch branch from earlier. First get back onto it, since
the conflict exercise left you on `conflict-b-<your-name>` with a merge commit, and
`git revert HEAD` on a merge commit fails (git can't tell which parent to
undo):

```bash
git checkout module-1-2-<your-name>
git status                       # checkpoint: on your scratch branch, clean tree
git log --oneline -1             # checkpoint: shows "Scratch line for Module 1.2"

# restore: throw away an uncommitted edit
echo "oops" >> CONTRIBUTORS.md
git restore CONTRIBUTORS.md      # the "oops" line is gone, no trace

# revert: undo a commit that's already there, keeping history honest
git revert HEAD                  # undoes your "Scratch line" commit with a new commit

# reset: move the branch pointer (use --hard only on your own unpushed work)
git reset --hard HEAD~1          # discards the revert commit itself, back one step
```

**The rule of thumb:** if nobody else could possibly have your commit yet,
`reset` is fine. The moment you've pushed it (or think someone might have
pulled it), use `revert` instead — rewriting shared history with `reset
--hard` on a pushed branch is the one git mistake that's genuinely hard to
walk back for everyone else.

## Self-check

- What's the difference between something being in your working tree and
  something being staged?
- If you and a colleague both edit the same line of the same file on
  different branches, what happens when you try to merge one into the
  other?
- You committed something by mistake five minutes ago and haven't pushed
  it yet. Which command do you reach for — `restore`, `revert`, or `reset`?
  What if you'd already pushed it?

Not confident on any of these? Re-read "Three things, one file" or
"Undoing a mistake" above.

## Feedback

Something unclear, wrong, or worth improving in this session? Open a
Discussion in this repo (**Ideas** category). Concrete, actionable
feedback gets converted into a tracked issue, per this repo's own
issue-first convention — see `skills/github-issue-first/decisions-and-discussions.md`,
Discussions section.

---

Next: [Module 1.5: What never goes in a repository](module-1-5-what-never-goes-in-a-repo.md)
(or if you haven't done [Module 1.3](module-1-3-markdown-for-issues-and-prs.md) and
[Module 1.4](module-1-4-finding-your-way-around-a-repo.md) yet, read those too before
[Module 2.1: Issue-first and the closure gate](../2_intermediate/module-2-1-issue-first-and-closure-gate.md)).
