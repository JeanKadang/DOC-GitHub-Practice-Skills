# Choose a model and thinking effort

**10 min · Outcome** — select a model for a task, find its effort control if
available and explain why the setting fits.

The model picker offers choices from different model families, such as OpenAI
GPT and Anthropic Claude. On 5 December 2026, GitHub's comparison listed
**Claude Haiku 5.5** for fast tasks, **Claude Sonnet 5.5** for general coding and
**GPT-6.2 Sol** for complex coding. Your picker reflects your plan, editor and
organization policy. [GitHub's model comparison](https://docs.github.com/en/copilot/reference/ai-models/model-comparison)

| Task | Start with | Change your choice when… |
| --- | --- | --- |
| Explain a small diff or rewrite one heading | Auto or a fast model, default effort | The answer misses evidence after you attach the right file. |
| Plan an edit across files | A capable general or reasoning model, default effort | The plan misses dependencies or acceptance criteria. |
| Analyze a failure with competing explanations | A reasoning-capable model, default effort | The first pass has the relevant evidence and still skips plausible causes. Try a higher available effort. |
| Compare screenshots with source code | A model that accepts images on this surface | The chosen model or plan lacks image support. Supply a short written description to continue. |

## Find the control in VS Code

1. Open a new Chat session. Open the **model picker** in the chat input.
2. Select an available reasoning model. Open its configuration arrow if shown.
3. Compare the available effort choices with the default. Keep the default for
   routine work. If the menu also offers context size, leave it fixed for the lab.

| Effort choice | When to try it |
| --- | --- |
| **Lower**, if offered | A small task where the answer is quick to verify |
| **Default or adaptive**, if offered | Everyday work or a first pass on something unfamiliar |
| **Higher**, if offered | A difficult task with enough evidence and alternatives worth comparing |

You may see labels such as **Low**, **Medium** or **High**. The labels and
available levels vary by model. Use the model's default when the effort submenu
is absent. More effort can take longer and may consume more AI credits. Keep
context size and tool permissions separate from the effort choice. Check the
output against your acceptance criteria at every level.

**Check yourself** — choose a starting setup for a typo and a deployment that
passes CI but serves the wrong package. Name the evidence you would add to each.

[VS Code model picker with screenshots](https://code.visualstudio.com/docs/agent-customization/language-models#configure-thinking-effort-and-context-size)
· [Copilot's supported models](https://docs.github.com/en/copilot/reference/ai-models/supported-models)
· [Next: compare two runs](03-compare-two-runs.md)
