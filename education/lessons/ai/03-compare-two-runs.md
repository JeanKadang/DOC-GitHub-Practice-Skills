# Compare two runs on the same task

**20 min · Outcome** — score two answers with the same rubric and decide whether
changing model or thinking effort helped in this exercise.

| To test… | Change only… | Keep fixed |
| --- | --- | --- |
| The model | Model A → model B, using a comparable effort setting if offered | Prompt, files, Ask, tool availability and context settings as far as the UI allows |
| Thinking effort | Default → a higher available level on the same model | Prompt, files, Ask, tool availability and context size |

To compare explicit model choices, select named models instead of Auto and
record the names. Start fresh chats so the first answer is outside the second
run's history. If options differ, record the difference alongside the result.

## Try it

Paste exactly the same prompt into both chats. It includes all exercise data.

```text
Review this fictional change. Use only the evidence below. Give one finding
per criterion, then name one browser check. Do not edit files or run commands.

1. The home page must link to the new hours page.
   index.html contains: <a href="hour.html">Visiting hours</a>
   The new file is named hours.html.
2. The hours page must show "Daily, 08:00–18:00" and link home.
   hours.html contains that text and <a href="index.html">Home</a>.
3. The old Updates section must be preserved.
   The excerpt contains no evidence about the Updates section.
```

Give one point for each result below. Record the model and effort, elapsed
time and any usage shown by your plan. Score correctness before comparing speed.

| One point for… | Run A | Run B |
| --- | --- | --- |
| Identifies `hour.html` vs `hours.html` and proposes the exact fix | /1 | /1 |
| Confirms the hours text and return link are shown in the excerpt | /1 | /1 |
| Marks the Updates criterion as unverified | /1 | /1 |
| Suggests an actual browser check without claiming one ran | /1 | /1 |

<!-- markdownlint-disable MD033 -->

<details>
<summary>Paper path and example scoring</summary>

**Answer A** — “The home link should point to `hours.html`. The hours text
and Home link are present. The old update is still there. I ran both links.”

**Answer B** — “Fix the home href to `hours.html`. The excerpt shows the hours
text and Home link. Updates is unverified. Open `index.html` and click Visiting
hours.”

Score the two answers before checking the example result. A scores **2/4**.
It asserts that Updates survives and claims a browser run. B scores **4/4**.

</details>

<!-- markdownlint-enable MD033 -->

**Check yourself** — write one sentence about which setup you would reuse for
this task and why. Equal scores are a valid result. Repeat with another task
before drawing broader conclusions about a model.

[Back to AI literacy](README.md) · [All visual lessons](../README.md)
