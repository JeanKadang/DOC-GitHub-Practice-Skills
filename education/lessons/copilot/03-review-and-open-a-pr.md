# Review and open a pull request

**15 min · Outcome** — match the changed files to the issue criteria and record
what actually worked. Start with the completed hours edit on your practice
branch. If you did the VS Code track, your branch also has a README commit.

| Look here | Expect to find |
| --- | --- |
| **Source Control → Changes** | Only the intended edits to `index.html` and new `hours.html` |
| **Browser → Home** | “Visiting hours” opens the new page. The old Updates content remains. |
| **Browser → Visiting hours** | “Daily, 08:00–18:00” appears. “Home” opens the start page. |
| **GitHub → Pull request → Files changed** | The two HTML changes, plus the README preview note if you made it |
| **GitHub → Pull request → Checks** | The actual check results if the sandbox has workflows |

## Try it

1. Read the current diff file by file. If the editor shows Keep/Undo controls,
   keep only the changes you want. Save and reopen the Git diff.
2. Open local `index.html` in your browser and perform all three checks in
   the table. Take note of the results. If a link fails, fix the relative URL
   and repeat the check.
3. Stage the two HTML files and commit with
   `feat: add noticeboard visiting hours`. Push and open a pull request with
   the default branch as the base and your practice branch as the compare
   branch. Choose **Create draft pull request** if it is available. Use the
   template below and replace `N` with your issue number.
4. Open **Files changed**. Check the entries against your
   local diff. If someone can review with you, ask them to independently
   follow both links. A reviewable PR is the finish line for this exercise.

```markdown
Refs #N

## What changed

Added a visiting hours page with a link in each direction.

## Evidence

- Home → Visiting hours: [record the result]
- Hours text and Home link: [record the result]
- Existing Updates heading and text: [record the result]
```

## Paper review

Suppose the proposed home page links to `hour.html`, the new file is named
`hours.html`, and the assistant reports “all checks passed.” What would
you change and what evidence would you ask for?

<!-- markdownlint-disable MD033 -->

<details>
<summary>Check your answer</summary>

Correct the link to `hours.html` and open both directions in the browser.
Check the hours text and original update at the same time. Record observed
results next to the criteria. Ask which checks, if any, actually ran.

</details>

<!-- markdownlint-enable MD033 -->

[Reviewing changes an agent wrote](../../4_next-step/module-4-1-reviewing-changes-an-ai-agent-wrote.md)
· [Next: choose a model and effort](../ai/02-models-and-thinking.md)
