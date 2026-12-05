# Model, context and tools

**10 min · Outcome** — name what you would change when an assistant lacks
evidence, draws a weak conclusion, or tries an action outside the task.

```mermaid
flowchart TD
    P["Prompt and selected files"] --> H["Assistant session"]
    H --> M["Model reasons from context"]
    M --> D{"Action proposed?"}
    D -- "No" --> A["Answer for you to verify"]
    D -- "Yes" --> G{"Tool and permission available?"}
    G -- "Yes" --> R["Tool result becomes context"]
    R --> H
    G -- "No" --> S["Skip or ask for approval"]
```

| Control | What it changes | Noticeboard example |
| --- | --- | --- |
| **Model** | The engine that generates and reasons about the response | A fast model explains a relative link |
| **Context** | The prompt, files, selections or logs the model can use | Attach the home page and the new hours page |
| **Thinking effort** | For supported models, how much reasoning to spend | Allow more effort for competing explanations of a CI failure |
| **Assistant and mode** | How the session orchestrates the model and tools | Use Ask for an explanation or Agent for a bounded edit |
| **Tools and permissions** | Which operations the session can perform | Review a proposed file edit or shell command |

## Try it

Show someone just the sentence “The link fails.” Then show these two facts:
`index.html` points to `hour.html` and the file is named `hours.html`.
Ask them to explain the issue both times. You can repeat the exercise in
two fresh Ask chats using the same model.

<!-- markdownlint-disable MD033 -->

<details>
<summary>Check your answer</summary>

The second prompt supplies enough evidence to identify the filename mismatch.
Use relevant files and exact observations before increasing effort. If an
assistant offers to publish the correction, check the task scope and leave
publishing to the person managing the practice repo.

</details>

<!-- markdownlint-enable MD033 -->

For work accounts, follow the approved tool and data policy. Before attaching
logs or screenshots, remove credentials and personal information. A model can
reason from what it receives and still draw a wrong conclusion. Check important
claims against the diff, a reproducible test or the source documentation.

[How VS Code assembles context](https://code.visualstudio.com/docs/agents/concepts/context)
· [Next: models and Thinking](02-models-and-thinking.md)
