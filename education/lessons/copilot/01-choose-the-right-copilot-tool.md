# Choose the right Copilot tool

**10 min · Outcome** — choose the smallest tool that can help and predict
whether it will propose changes or make them.

| I need to… | Use | What to expect |
| --- | --- | --- |
| Finish a line or block | **Inline suggestions** | An editor suggestion you can inspect and accept |
| Change selected text in place | **Inline Chat** | A proposed edit near your selection |
| Understand a file or error | **Ask** | An explanation or options in chat |
| Agree on a multi-step approach | **Plan** or `/plan` where available | A plan to inspect before implementation |
| Apply edits across files | **Agent** | File edits and possibly tool calls or commands, subject to permissions |
| Ask for a second look at a PR | **Copilot code review** on GitHub | Review comments you can check against the diff |

The editor agent works in your current session. The
[GitHub coding agent module](../../4_next-step/module-4-10-assigning-issues-to-the-copilot-coding-agent.md)
covers a delegated task that can produce its own PR.

## Try it

1. Open `index.html`. If inline suggestions are enabled, type the start of
   an HTML comment on a new line and inspect any suggestion. Undo the
   practice edit before moving on.
2. Open **Chat**, choose **Ask**, and attach `index.html` with **Add Context**.
   Ask: “Where could a Visiting hours link go so readers can find it? Give
   one location and explain why. Keep this read-only.”
3. Check that the answer points to a real element and that Source Control
   stays clean. A sensible location is near the page heading, before Updates.

**Paper path** — choose a tool for each task in the table before reading the
middle column. On the starter page, mark where you would put the link.

[VS Code's AI feature guide](https://code.visualstudio.com/docs/agents/reference/ai-features-cheat-sheet)
· [Next: give Copilot one edit](02-scope-an-edit.md)
