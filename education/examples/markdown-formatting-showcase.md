# Markdown Formatting Showcase

A lookup reference for GitHub-Flavored Markdown — every entry shows the
raw syntax and what it renders as, so you can copy what you need instead
of searching external docs. Not a lesson; skim to the section you need.

To see the same formatting working together in one realistic document, read the
[Markdown showcase document](markdown-showcase.md).

## Headings

Six levels, `#` through `######`. Only one `#` (H1) per document — it's
the title.

```markdown
# H1
## H2
### H3
#### H4
##### H5
###### H6
```

## Emphasis

| Syntax | Renders as |
| --- | --- |
| `*italic*` or `_italic_` | *italic* |
| `**bold**` or `__bold__` | **bold** |
| `***bold italic***` | ***bold italic*** |
| `~~strikethrough~~` | ~~strikethrough~~ |

## Blockquotes and GitHub alerts

```markdown
> A single-line quote.
>
> A second paragraph in the same quote.
>> A nested quote.
```

> A single-line quote.
>
> A second paragraph in the same quote.
>> A nested quote.

GitHub renders five alert styles (`NOTE`, `TIP`, `IMPORTANT`, `WARNING`,
`CAUTION`):

```markdown
> [!NOTE]
> Useful context the reader may want.

> [!TIP]
> Advice that saves time.

> [!IMPORTANT]
> Information the reader must not miss.

> [!WARNING]
> Something that can go wrong.

> [!CAUTION]
> An action with destructive consequences.
```

Rendered examples:

> [!NOTE]
> Useful context the reader may want.

Tip:

> [!TIP]
> Advice that saves time.

Important:

> [!IMPORTANT]
> Information the reader must not miss.

Warning:

> [!WARNING]
> Something that can go wrong.

Caution:

> [!CAUTION]
> An action with destructive consequences.

## Lists

Unordered:

```markdown
- Item one
- Item two
  - Nested item
    - Deeper nested item
```

- Item one
- Item two
  - Nested item
    - Deeper nested item

Ordered:

```markdown
1. First
2. Second
   1. Nested first
   2. Nested second
```

1. First
2. Second
   1. Nested first
   2. Nested second

Task lists (GitHub-specific — renders as checkboxes, clickable on
GitHub.com):

```markdown
- [x] Completed task
- [ ] Incomplete task
```

- [x] Completed task
- [ ] Incomplete task

## Code

Inline: `` `code()` `` renders as `code()`. In GitHub issues, pull requests,
and discussions, a hex colour in backticks such as `` `#0d9488` `` also renders
an inline colour swatch.

Fenced, with a language tag for syntax highlighting (required by this
repo's lint config — MD040):

````markdown
```javascript
function hello() {
  return "world";
}
```
````

```javascript
function hello() {
  return "world";
}
```

Diff blocks highlight removed (`-`) and added (`+`) lines:

````markdown
```diff
- const retries = 1;
+ const retries = 3;
```
````

```diff
- const retries = 1;
+ const retries = 3;
```

Nested code fences: use **four** backticks around a **three**-backtick block
when quoting Markdown or code fences inside an issue or pull request:

`````markdown
````markdown
```bash
npm run check
```
````
`````

PR suggested changes: inside a GitHub pull request review comment, a
`suggestion` fence lets the author apply your proposed edit in one click:

````markdown
```suggestion
Run `npm run check` before opening the pull request.
```
````

## Diagrams (Mermaid)

A fenced block tagged `mermaid` renders as a diagram on GitHub (see the
[Mermaid Diagram Types Showcase](mermaid-diagram-types-showcase.md) for all
diagram types):

````markdown
```mermaid
flowchart LR
    A[Draft] --> B[Review] --> C[Merge]
```
````

```mermaid
flowchart LR
    A[Draft] --> B[Review] --> C[Merge]
```

## Tables

```markdown
| Left | Center | Right |
| :--- | :---: | ---: |
| a | b | c |
| Multi-line | Line one<br>Line two | Use `\|` for a pipe |
```

<!-- markdownlint-disable MD033 -->
| Left | Center | Right |
| :--- | :---: | ---: |
| a | b | c |
| Multi-line | Line one<br>Line two | Use `\|` for a pipe |
<!-- markdownlint-enable MD033 -->

## Links, images, and GitHub references

```markdown
[Inline link](https://example.com)
[Reference link][ref-id]
[Relative file](markdown-showcase.md)
[Heading anchor](#headings)
![Alt text for an image](../graphics/module-1-3-markdown-for-issues-and-prs.svg)

[ref-id]: https://example.com "Optional hover title"
```

Bare URLs need angle brackets to satisfy this repo's lint config
(MD034 — no bare URLs): `<https://example.com>` renders as
<https://example.com>.

Theme-aware images on GitHub (swap graphics automatically between light and
dark mode):

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/diagram-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="images/diagram-light.svg">
  <img alt="Diagram description" src="images/diagram-light.svg">
</picture>
```

GitHub auto-links these in issues, pull requests, and comments:

| Syntax | What GitHub renders |
| --- | --- |
| `@username` | Mention and notify a person |
| `#123` | Link to issue or pull request 123 in the same repository |
| `owner/repo#123` | Link to an issue or pull request in another repository |
| `https://github.com/owner/repo/blob/<sha>/file.md#L10-L20` | Inline code preview card when pasted on its own line |

## Horizontal rule

```markdown
---
```

---

## Footnotes

```markdown
Text with a footnote reference.[^1]

[^1]: The footnote's content, defined anywhere in the document.
```

Text with a footnote reference.[^1]

[^1]: The footnote's content, defined anywhere in the document.

## Collapsible sections

GitHub-Flavored Markdown supports raw HTML for this — no pure-Markdown
equivalent exists. GitHub itself does not require lint comments; this repo's
lint config flags inline HTML by default (MD033), so a targeted disable comment
is the right way to use it in Markdown files checked by markdownlint (same
pattern `.github/PULL_REQUEST_TEMPLATE.md` uses for a different rule):

```markdown
<!-- markdownlint-disable MD033 -->
<details>
<summary>Click to expand</summary>

Hidden content goes here — including other Markdown, like a code block
or a list.

</details>
<!-- markdownlint-enable MD033 -->
```

<!-- markdownlint-disable MD033 -->
<details>
<summary>Click to expand</summary>

Hidden content goes here — including other Markdown, like a code block
or a list.

</details>
<!-- markdownlint-enable MD033 -->

## Math

Inline math uses single dollar signs (`$n + m$`), and display math uses double
dollar signs (`$$...$$`) or a `math` code fence. Escape literal dollar signs as
`\$` (or put shell variables like `$HOME` in backticks) so two dollar signs in
one paragraph do not trigger math by accident.

````markdown
Inline: $a^2 + b^2 = c^2$

$$
\text{ready} = \frac{\text{passed}}{\text{required}} \times 100
$$
````

Inline: $a^2 + b^2 = c^2$

$$
\text{ready} = \frac{\text{passed}}{\text{required}} \times 100
$$

## Inline HTML extras

Use only when Markdown has no built-in syntax:

```html
<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>
H<sub>2</sub>O and 2<sup>10</sup>
<ins>Updated deadline</ins>
```

<!-- markdownlint-disable MD033 -->
Renders as: <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>, H<sub>2</sub>O
and 2<sup>10</sup>, <ins>Updated deadline</ins>.
<!-- markdownlint-enable MD033 -->

## Escaping and HTML comments

Put a backslash before a Markdown character to show it literally, and use HTML
comments for hidden editor notes:

```markdown
\*not italic\*, \# not a heading, \[not a link\], \$10 to \$20
<!-- Hidden note for the next editor -->
```

Renders as: \*not italic\*, \# not a heading, \[not a link\], \$10 to \$20.

## Emoji shortcodes

GitHub renders `:shortcode:` emoji syntax: `:tada:` → :tada:, `:warning:`
→ :warning:, `:white_check_mark:` → :white_check_mark:.

## Line breaks

A single newline in the source does **not** start a new line in the
rendered output — paragraphs need a blank line between them. To force a
line break without a new paragraph, end the line with a trailing backslash
(`\`), two trailing spaces, or use `<br>` (especially inside table cells).
