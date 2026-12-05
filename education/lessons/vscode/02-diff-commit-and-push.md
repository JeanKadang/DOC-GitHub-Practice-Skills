# Read a diff, commit and push

**15 min · Outcome** — publish a small README commit on a branch for your
noticeboard issue. Start with a clean clone and write access to your practice repo.

```mermaid
flowchart TD
    E["Saved file"] --> D{"Diff is in scope?"}
    D -- "No" --> E
    D -- "Yes" --> S["Staged change"]
    S --> C["Local commit"]
    C --> P["Branch on GitHub"]
```

| Place | What it means |
| --- | --- |
| **Changes** | Saved edits still available to select |
| **Staged Changes** | Edits selected for the next commit |
| **Commit** | A snapshot stored locally in Git |
| **Publish Branch / Push** | Send the branch and its commits to GitHub |

## Try it

1. Click the branch name in the Status Bar and choose **Create new branch**.
   In your own repo, use `lab/visiting-hours`. In a shared practice repo, add
   an agreed unique suffix.
2. Add **Open `index.html` in your browser to preview the site.** to
   `README.md` and save.
3. In **Source Control → Changes**, select `README.md` to open its diff.
   Check for one intended addition. Use the **+** beside the file to stage it,
   then open the staged diff and check it again.
4. Enter `docs: explain how to preview the noticeboard` and choose **Commit**.
   Use **Publish Branch** when prompted, or **Push** for a branch already
   tracking the remote. If asked to configure Git identity, follow
   [Module 0.8](../../0_prerequisites/module-0-8-connect-vs-code-to-git-github-and-an-llm.md).
5. On GitHub, select that branch in the **Code** tab. Confirm the README
   change and the commit message. Keep the branch for the Copilot capstone.

**Check yourself** — you can show one local commit and the same commit on GitHub.
If GitHub still shows the old README, check the selected branch and push status.

[VS Code source control](https://code.visualstudio.com/docs/sourcecontrol/overview/)
· [Next: recover a mistake](03-recover-a-small-mistake.md)
