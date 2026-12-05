# Give Copilot a small task

**15 min · Outcome** — use one issue to guide a two-file edit. Start from the
noticeboard branch with no uncommitted changes.

```mermaid
flowchart TD
    I["Issue criteria and starter file"] --> P{"Plan matches the issue?"}
    P -- "Needs work" --> S["Clarify scope or evidence"]
    S --> P
    P -- "Yes" --> E["Apply the bounded edit"]
    E --> D{"Diff stays in scope?"}
    D -- "No" --> V["Revise or undo"]
    V --> D
    D -- "Yes" --> B["Preview both pages"]
```

| Give the assistant | For this issue |
| --- | --- |
| Goal | Readers can find the visiting hours and come back home |
| Context | Attach `index.html` and paste the acceptance criteria |
| Allowed changes | Edit `index.html` and add `hours.html` |
| Evidence | Open both pages and follow both links |

## Start with a plan

Use **Plan** or Ask if your setup lacks Plan. Attach `index.html` and paste
the following prompt. When the plan covers all three checks, switch to
**Agent** to apply it or make the changes yourself.

```text
Plan an update to this fictional noticeboard without changing files yet.
Edit only index.html and add hours.html.
The home page must link to hours.html as “Visiting hours”.
The hours page must show “Daily, 08:00–18:00” and link to index.html as “Home”.
Keep the existing Updates heading and paragraph.
Use relative links. Give a short browser check for each criterion.
```

For the edit step, say “Apply the agreed plan. Keep the edits to those two
files and summarize the diff. Leave the browser checks, commit and push to me.”
Review any proposed tool action. This exercise needs no dependency
install, deployment or terminal command.

**Paper path** — sketch the two links or edit the HTML manually. Reuse the
starter structure for `hours.html` with a different page title and heading.

**Check yourself** — Source Control shows exactly two changed files for this
step, and you can point to the source line for each link.

[Attach files in VS Code Chat](https://code.visualstudio.com/docs/chat/copilot-chat-context)
· [Next: review and share the change](03-review-and-open-a-pr.md)
