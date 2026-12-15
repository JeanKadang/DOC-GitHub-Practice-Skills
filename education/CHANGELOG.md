# Education Program Changelog

<!-- markdownlint-disable MD024 -->

Independent of the skillset's [`CHANGELOG.md`](../CHANGELOG.md) — this file
tracks `education/` only. Tags use the `education-vX.Y.Z` prefix (see
`docs/MAINTAINING.md`'s release hygiene section for the full convention).

All notable changes to the colleague training program are documented here,
following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Trailhead Lab (#372), a standalone interactive exercise for the noticeboard
  case. Twelve decisions show immediate feedback and four before-and-after
  examples. The lab tracks progress in the learner's browser and links to the
  longer lessons and official documentation.
- Visual lessons (#372) in four topic folders. The GitHub route points to
  existing modules and introduces a test-to-release case. A fictional trail
  noticeboard gives new learners a short VS Code and Copilot route to a
  reviewable PR. The AI literacy route covers context, model choice, Thinking
  effort and a scored comparison with and without AI access.
- Module 2.10, "When a push is blocked" (#339): an intermediate module, ~25 min, with
  a paper exercise of four invented refusal messages (a detected secret, a required
  pull request, a file over the size limit, and a check set above the repository),
  a Mermaid decision diagram, an explainer graphic and a model answer. It says what
  a push-protection bypass records, when to ask a rule owner for a dated exception,
  and never to bypass without approval. GitHub claims are dated 2026-10-22. The
  facilitator guide gains a migration-wave checklist and the Module 2.10 setup note.
- Module 0.14, "Using GitHub with a managed account (EMU and GHE.com)" (#339): a
  reading-only conditional page, ~10 min, with an explainer graphic and a Mermaid
  diagram. It separates EMU (the account model) from GHE.com (where GitHub runs),
  lists what a managed account cannot do (public repositories, gists, outside
  collaboration), why addresses move to an enterprise subdomain, and three traps
  (two accounts in one editor, not assuming you may contribute outside, rules that
  sit above you). GitHub claims are dated 2026-10-22. Not checked: Copilot plans
  on managed accounts.
- Modules 0.12, "Coming from Bitbucket", and 0.13, "Coming from Jenkins" (#339):
  reading-only conditional pages parallel to Modules 0.4, 0.9 and 0.10, each with
  an explainer graphic and a Mermaid diagram. Bitbucket maps projects, branch
  permissions, merge checks and default reviewers to organizations and teams,
  rulesets, required reviews and status checks, and code owners, and warns that a
  migration has no delta. Jenkins maps the Jenkinsfile, agent, stages and `post`
  to workflows, runners and jobs, and lists what the importer leaves by hand.
  Claims are checked against Atlassian and GitHub documentation on 2026-10-22 and
  dated on the pages. The README route table, flow, mindmap, Materials and
  graphics lists point to them.
- `pilot-kit.md` (#333), a page for whoever runs the learner pilot (#232): two
  routes with explicit module lists and stated times (new to version control, and
  experienced migrant, ending at Module 2.1; Route A can extend through 1.2 and 2.1), a definition of "unaided", an
  observation sheet with the plus or minus 25 percent bounds filled in, a results
  template recorded by role, and the rule that each problem becomes its own issue
  and no module is edited before the pilot has data. The facilitator guide and the
  README point to it. No module or timing is changed.
- Module 1.7, "Working with an AI assistant day to day" (#282): a beginner
  module after Module 1.6 that teaches the daily loop, not one product. Scope one
  small task, read each approval prompt and allow once, read `git status` and
  `git diff`, and undo with `git restore` or `git revert`, with a sandbox exercise
  on a scratch branch. VS Code claims (approval choices, checkpoints and what they
  do not cover, Keep and Undo) are dated 2026-10-11; other tools are named as not
  checked. The maintainer chose a beginner module over an intermediate one or none.
  The README route table, flow, mindmap, Materials and graphics lists, the
  facilitator guide, the next-step plan and Modules 0.6 and 1.6 point to it.
- Module 0.11, "Use IntelliJ IDEA with Git, GitHub and an AI assistant" (#309):
  a conditional prerequisite parallel to Modules 0.7 and 0.8 for teams that work
  in IntelliJ IDEA. It maps where the VS Code steps live (Settings, Version
  Control, GitHub; the Git menu; Plugins), and covers the GitHub Copilot plugin,
  JetBrains AI Assistant and Junie, including Junie's Ask and Code modes and why
  brave mode stays off. Vendor claims are dated on the page; the README route
  table, tier map, Materials and graphics lists, the at-a-glance page and
  Modules 0.7 and 0.8 point to it. Numbered 0.11 so no prerequisite is
  renumbered (ADR 0009, ADR 0015).
- Modules 0.9, "Coming from Azure DevOps", and 0.10, "Coming from Jira" (#308):
  two conditional prerequisites in the shape of Module 0.4, one per product,
  because a team is usually fully on one or moving away from it. Each has a
  concept mapping, the traps that cost most, an explainer graphic and a Mermaid
  diagram, with vendor claims dated on the page. Module 0.9 covers the sprint
  versus milestone trap, that Azure Test Plans has no GitHub equivalent, and the
  `AB#` link to Azure Boards; Module 0.10 covers fix versions, statuses, and why
  GitHub and Jira do not sync. The README route table, tier map, Materials list
  and graphics list, the at-a-glance page and Modules 0.3 and 0.4 point to them.
  They are numbered 0.9 and 0.10, not 0.5 and 0.6, so no prerequisite is
  renumbered (ADR 0009, ADR 0015).
- `4_next-step/module-plan.md` groups the thirteen candidate modules into three
  tracks (agents and AI, automation and security, release and scale) and records
  a suggested build order with a reason for each step, noting that the pilot
  (#232) can reorder it (#281). Module numbers and entries are unchanged.

### Fixed

- Education bug sweep and unified onboarding (#382):
  - Fixed `Module 1.2` (`git restore --staged` Mermaid arrow, missing
    `git checkout conflict-a-<your-name>` in Step 3, SVG order, branch naming,
    web-UI-only claim, and `Next:` link).
  - Replaced "no converter" claims in `Module 0.4` (GitLab) and `Module 0.9`
    (Azure DevOps) with accurate GitHub Actions Importer guidance matching
    `Module 0.13` and `Module 4.12`.
  - Sanitized the employer-specific initials rule in `Module 0.8` and
    `Module 0.11`, and added macOS/Linux install notes to `Module 0.8`.
  - Fixed `Module 4.12` (model answer checkout claim and `actions/download-artifact@v4`),
    `Module 1.6` (`*.instructions.md` glob), `Module 1.3` (self-`@mention` in
    model answer), broken `Next:` links (`0.3`, `0.4`, `0.6`, `1.2`, `2.9`),
    and stale references in `Module 0.5`, `Module 0.6`,
    `examples/ai-tooling-taxonomy.md`, and `AGENTS.md`.
  - Reorganized `education/README.md` with a learner-first path chooser (moving
    maintainer packaging notes to the bottom, fixing `Junie Ask and Code modes`
    under `0.11`, and fixing routing/sandbox/timing omissions), connected
    `trailhead-lab.html` to `lessons/sandbox.md` and the four visual lesson
    tracks, and cross-linked `lessons/{vscode,copilot,ai}/` with their companion
    numbered modules.

### Changed

- Education examples improvements (#384):
  - `examples/mermaid-diagram-types-showcase.md`: removed hardcoded
    `theme: "base"`, light `themeVariables`, and light-only fills so all 33
    copyable diagrams adapt cleanly to dark and light themes; reorganized all
    33 diagram types into six purpose-based categories matching the quick-pick
    table; removed the contradictory stale `2026-09-30` GitHub-rendering note;
    and added a **Styling, looks, and Mermaid 12 visual features** section
    (light/dark theming, `look: "handDrawn"`, BPMN flowchart shapes,
    `layout: grid`, and flowchart step animation).
  - `examples/markdown-showcase.md`: added an embedded repo SVG and theme-aware
    `<picture>` syntax, PR `suggestion` blocks, nested four-backtick fences,
    GitHub code permalinks and cross-repo references, inline hex colour chips,
    the literal `\$` escaping tip in Math, `<br>` inside a table cell, and a
    note explaining `markdownlint-disable` comments in Raw view.
  - `examples/markdown-formatting-showcase.md`: brought to parity with
    `markdown-showcase.md` (alerts, `diff` and `mermaid` blocks, nested fences,
    PR suggestions, colour chips, reference/relative/anchor links, `<picture>`,
    GitHub references, Math, `<kbd>`/`<sub>`/`<sup>`/`<ins>`, and escaping/HTML
    comments).
  - `examples/ai-tooling-taxonomy.md`: replaced unexplained "source taxonomy"
    wording with self-contained phrasing and aligned the top IDE/CLI policy
    note with `Module 0.11` (IntelliJ IDEA).

- The feedback note at the end of each module now points to
  `skills/github-issue-first/decisions-and-discussions.md`, where the
  Discussions guidance moved when `github-issue-first` was split (#354). No
  module content changes.

- The pilot kit's two routes now follow the README flowchart module by module
  to Module 2.1 (#347): both include Modules 1.3 and 1.4, and the command-line
  branch adds Modules 1.2 and 1.5 to 1.7, with the conditional setup pages
  (0.7, 0.8, or 0.11 for IntelliJ IDEA) before 1.2. Each route states its total
  time, the observation sheet covers every module on either route with
  whole-minute bounds, and the timing-correction rule uses the median of the
  learners' times so it agrees with #232. The kit and the README now name
  `github-for-ado-users` ("Coming from Jira") as the Jira mapping skill. No
  module or stated time is changed.

- Module 0.9 now says that `AB#` linking needs the Azure Boards project connected
  to the GitHub repository, and that a state word before the mention is the same
  trap as `Closes #N` (#327). It now agrees with `github-for-ado-users`.

- The repository no longer ships a ChatGPT route (#144), so the lessons that
  pointed at its install guide were updated: Modules 0.5, 0.6 and 0.8 no longer
  list a ChatGPT install guide, Module 1.6 says ChatGPT has no local skill
  folders and is not covered, and the tool taxonomy marks ChatGPT "No" in the
  "In this program" column. ChatGPT is still named where it is only an example
  of an AI assistant.

## [3.0.0] - 2026-10-10

Breaking for anyone with links or bookmarks: Module 0.1 was split into Modules 0.1 to 0.4, new Modules 0.5 to 0.8 were added, the two old prerequisite files became `module-0-6-what-is-an-llm-assistant.md` and `module-0-7-set-up-vs-code.md`, and `cheat-sheet.md` was removed. The entries below say where each part went.

### Removed

- `cheat-sheet.md`. It predated the numbered modules, the graphics and the
  at-a-glance page, and most of it repeated them. If you had it bookmarked, this
  is where each part went: the issue-to-merge loop is Modules 1.1 and 2.1 and the
  first lines of [`at-a-glance.md`](at-a-glance.md); the web steps are Module 1.1;
  the git commands are Module 1.2; `gh issue develop` is Modules 2.1 and 2.4;
  `gh issue create` is Module 2.5; `gh pr create` is Module 2.7; `Refs` and
  `Closes` and the check-after-merge rule are Module 2.1; one branch per issue and
  "a milestone is a release bucket" are Module 2.2; "approving is not merging" is
  Modules 2.2 and 2.4; and the pointers to the skills are the README's Materials
  list. The one gap, `gh pr checks <N>`, is now in Module 2.4's checks section.

### Added

- Module 4.13, writing an instruction file for your repository (optional, ~35 min,
  hands-on in a local clone with a review-only path for learners without an
  assistant) in `4_next-step/`, with an explainer graphic, a Mermaid diagram, and a
  vendor-facts table dated 2026-10-09 (Claude Code, VS Code with Copilot, Codex,
  Copilot on GitHub.com). The exercise has the learner write a short file, show the
  behaviour change it causes, and review a deliberately bad change to it. Module 1.6's
  Claude Code row now notes that newer versions read `AGENTS.md` directly only when
  there is no `CLAUDE.md`. The README, plan (which says it comes before Module 4.2)
  and at-a-glance page list it.
- Module 4.9, using Copilot as a pull request reviewer (optional, ~30 min,
  hands-on in the sandbox with a paper path for learners without Copilot review) in
  `4_next-step/`, with an explainer graphic, a Mermaid diagram, and a vendor-facts
  table dated 2026-10-09 (plans and surfaces, requesting a review, comment reviews
  that never count as approval, re-review, custom instructions and where they are
  read from). The exercise plants two defects and one harmless choice, has the
  learner judge each Copilot comment right, wrong or noise and list what it missed,
  and ends with the learner's own verdict. The README, plan and at-a-glance page
  list it.
- Module 4.10, assigning issues to the Copilot coding agent (optional, ~40 min,
  hands-on in the sandbox with a paper path for learners without agent access) in
  `4_next-step/`, with an explainer graphic, a Mermaid diagram, and a vendor-facts
  table dated 2026-10-09 (availability, assignment, branches and rules, review and
  approval, workflows). The exercise compares a vague and a specific issue and ends
  with the closure-gate check from Module 2.1 on the better pull request. The
  README, plan and at-a-glance page list it.
- Module 4.12, moving a GitLab pipeline to GitHub Actions (conditional, ~40 min,
  hands-on in the sandbox) in `4_next-step/`, with an explainer graphic, a Mermaid
  diagram, and a vendor-facts table dated 2026-10-09 (GitHub Actions Importer
  commands and gaps, job order, artifacts, variables and secrets, token
  permissions). The exercise translates a small pipeline and has the learner read
  a deliberate failure from the log before changing anything. Module 0.4 now points
  to it, and the next-step plan, the README and the at-a-glance page list it.
- `npm run export:graphics` renders every explainer graphic to a light and a
  dark PNG, and `npm run slides:data` writes the slide data for a deck, both
  read from `education/graphics/index.json`. The at-a-glance page now labels a
  module with two graphics "part 1 of 2" and "part 2 of 2".
- A coverage audit of the explainer graphics against each module's learning
  objectives, and the gaps it found filled: five second graphics (account
  protection in Module 0.3, what stays out of a repository and `.gitignore` in
  Module 1.5, branch names and the milestone as a release bucket in Module 2.2,
  the seven questions before adding a skill or MCP server in Module 2.9, and the
  six patterns for reviewing an agent's pull request in Module 4.1) and six
  Mermaid diagrams (which Git name and email to use in Module 0.8, how a merge
  conflict comes about in Module 1.2, what to do when a check goes red in Module
  2.4, recording dependencies in Module 2.5, the life of a decision record in
  Module 2.6, and when a lighter process is reasonable in Module 2.8). The
  graphics are in the graphics index and the at-a-glance page (#284).

- An at-a-glance page (`at-a-glance.md`): one picture and one sentence for each
  of the 31 lesson graphics, grouped by tier, with a "do not skip" line where a
  rule matters (secrets, the closure gate, approving your own pull request,
  rewriting history, account protection, and a few more). It is generated by
  `npm run glance` from a new graphics index, `graphics/index.json`, which also
  holds each graphic's takeaway sentence; tests keep the index, the SVG files, the
  pages and the generated page in agreement. The module text stays the source of
  truth (#283).

- Module 0.5 (what kinds of tools are these?), a short rewrite of the AI tooling
  taxonomy for newcomers; the long product tables stay in
  `examples/ai-tooling-taxonomy.md`. The LLM prerequisite is now Module 0.6, and
  the local setup page is split into Module 0.7 (set up VS Code) and Module 0.8
  (connect VS Code to Git, GitHub and an AI assistant, which now includes a short
  step for adding an assistant). Module 0.6's paper practice now states
  permissions, starting and success state, likely errors and cleanup. ADR 0015
  records the new `0_prerequisites/` layout. Old file names changed:
  `prerequisite-what-is-an-llm-assistant.md` and `setup-local-dev-environment.md`
  are gone (#272).

- Mermaid diagrams on the pages that had none or where a decision is easier to
  follow as a picture: the GitLab to GitHub mapping (Module 0.4), the order of an
  issue body and the preview loop (Module 1.3), which undo command to use (Module
  1.2), the first moves in a security situation (Module 3.4), and which history
  tool to use (Module 3.6) (#275).

- Module 0.1 is now four short pages: Module 0.1 (version control), Module 0.2
  (Git), Module 0.3 (GitHub, with the account-protection checklist, the issue to
  merge loop and this team's rules) and Module 0.4 (coming from GitLab, for teams
  moving to GitHub, with the GitLab to GitHub mapping and the GitHub/GitLab/Azure
  DevOps table). Nothing was dropped from the old Module 0.1; it moved to
  the page it belongs on. Each page has an explainer graphic (#272).

- An explainer graphic on every lesson page: 26 standalone SVG files in
  `education/graphics/` (Module 1.2 has two), each drawing one idea as an
  everyday picture, with alt text, a title and description, and light and dark
  themes. The module text stays the source of truth. A test checks that every
  page embeds its graphic and that each file is safe and accessible; the README
  lists them all (#270).

- A Markdown showcase document in `education/examples/`: one fictional sample
  handbook that uses every kind of GitHub-rendered Markdown formatting in context
  (headings, alerts, task lists, tables, code and diff blocks, Mermaid, reference
  links, footnotes, math, escaping and more), linked to and from the existing
  lookup reference (#264).

- The local setup page now has a step for telling Git who you are (`user.name`,
  `user.email`; company initials and company email for company repositories, an
  addendum recommending the GitHub noreply address for personal repositories,
  a check and what to do when commits show the wrong author) and an optional
  step to install and sign in to the GitHub CLI. The diagram, self-check, timing
  (~35 minutes) and the education README entry follow, and Module 1.2 lists the
  "Author identity unknown" error with a link to the new step (#256).

- The Mermaid diagram showcase now covers the ten newest diagram types (use
  case, Venn, Ishikawa, Wardley, tree view, railroad, Cynefin, event modeling,
  agent flow, and swimlane), 33 types in all, each with a fictional example that
  parses under Mermaid 12.0.0 in CI. They are listed in a new section and in the
  chooser table (#239).
- The showcase records how it renders on GitHub, checked on 2026-10-06: GitHub's
  viewer is on Mermaid 11.17.2, so ZenUML, use case, and agent flow show as an
  empty frame with "Syntax error in text" there, and each now has a note saying
  so. The other 30 draw. An earlier version of the showcase said all ten newest
  types needed Mermaid 12; only use case and agent flow do (#254).

## [2.0.0] - 2026-10-05

### Added (since `education-v1.0.0`)

- Module 4.1, reviewing changes an AI agent wrote: how an agent's pull request
  differs (scope creep, invented APIs, claimed checks that did not happen,
  special cases that pass, weakened safety nets), a review order, and a paper
  exercise on an invented flawed pull request with a model answer. It is the
  first module in `4_next-step/` and is optional (#230).
- Beginner modules 1.3 (Markdown for issues and pull requests), 1.4 (finding
  your way around a repository), 1.5 (what never goes in a repository), and 1.6
  (skills, instruction files, and MCP servers).
- Intermediate modules 2.3 (writing a good issue), 2.4 (writing a reviewable
  pull request), 2.5 (triage and backlog hygiene), 2.6 (where does this thought
  belong?), 2.7 (contributing to someone else's repository), 2.8 (why the rules
  exist), and 2.9 (safety with skills and MCP servers).
- Module 3.2 now covers milestones on a board and which board and view to use.
- `examples/ai-tooling-taxonomy.md`, a reference page that classifies developer
  and AI tools and marks which ones the program covers.
- A tools policy: all Git activity in the program is done in VS Code or on the
  command line (GitHub Desktop is out of scope).
- The setup page's extensions section is now two tiers (recommended and
  suggested), with Marketplace links checked on 2026-10-01.

### Fixed

- The facilitator guide no longer says every module works entirely through the
  web UI: Modules 1.2, 1.5, and 3.6 need a terminal and Git. The README entry
  for Module 3.6 now says so before you pick it (#126).
- Module 3.6 and Module 1.2 example commands now work as written (staging
  before commits, returning to the scratch branch before the undo exercise),
  and the reflog expiry defaults are stated correctly.
- Modules 1.1 and 2.1 teach criterion, then evidence, then `Closes`, and the
  Module 2.1 exercise now has a genuinely pending criterion.
- Module 0.1's account-recovery advice now matches GitHub's documentation.
- `facilitator-guide.md` setup list and checklist cover every module that uses
  the sandbox, and the Advanced modules' "independent of" lists cover all of
  Modules 3.1 to 3.6.
- The setup page is no longer titled "Extra:", matching its role as a
  conditional prerequisite (ADR 0009).

### Changed

- The LLM prerequisite no longer presents chat versus agent as the only
  distinction. Its vocabulary now separates product, model, instructions,
  context, tools, and permission; the diagram shows that what an assistant can
  do depends on enabled and permitted tools; and a new paper exercise covers
  scoping a task, checking actual actions, sensitive input, untrusted
  instructions, and human decision gates, with answer criteria on the
  self-check. Timing is now about 25 minutes. A Module 4.1 on reviewing agent
  changes is tracked in #230 (#152).
- Every module with an exercise now states, as bold labels, the **Permissions**
  it needs, its **Starting state**, its **Success state**, its **Likely errors**
  with the cause and fix of each, and its **Cleanup**. Modules 1.1, 1.2, 2.1,
  2.2, 3.1, 3.3, 3.4, and 3.6 gained the whole block; the others gained
  Permissions and Likely errors. Modules 0.1 and 3.5 are reading only. A test
  now enforces this (#151).
- Exercises no longer have every learner push the same branch name. Module 1.2's
  `conflict-a` and `conflict-b`, Module 2.4's two `docs/` branches, and Module
  2.6's ADR branch now include your name (#151).
- Module 3.2 now tells issue, pull request, and draft items apart by icon and
  number. Before, it said any item without an issue number is a draft, which is
  wrong for a pull request item (#151).
- Examples that read as drawn from a real workplace were replaced with invented,
  neutral ones, and the setup page says "your organization" and "work tool"
  instead of "the company" (#122).
- **Breaking:** every numbered lesson is renamed to `module-<tier>-<n>-<name>.md`
  and referred to as "Module `<tier>.<n>`" (ADR 0011, issue #161). Links and
  bookmarks to the old file names will 404; there are no redirects. Content is
  unchanged apart from titles, numbers, and cross-references.

  | Old file | New file |
  | --- | --- |
  | `0_prerequisites/session-0-what-is-version-control.md` | `0_prerequisites/module-0-1-what-is-version-control.md` |
  | `1_beginners/session-1-getting-started.md` | `1_beginners/module-1-1-getting-started.md` |
  | `1_beginners/session-2-local-git-basics.md` | `1_beginners/module-1-2-local-git-basics.md` |
  | `2_intermediate/module-2a-issue-first-and-closure-gate.md` | `2_intermediate/module-2-1-issue-first-and-closure-gate.md` |
  | `2_intermediate/module-2b-pr-review-and-branch-conventions.md` | `2_intermediate/module-2-2-pr-review-and-branch-conventions.md` |
  | `3_advanced/module-3a-branch-protection-and-rulesets.md` | `3_advanced/module-3-1-branch-protection-and-rulesets.md` |
  | `3_advanced/module-3b-projects-boards.md` | `3_advanced/module-3-2-projects-boards.md` |
  | `3_advanced/module-3c-releases.md` | `3_advanced/module-3-3-releases.md` |
  | `3_advanced/module-3d-security-response.md` | `3_advanced/module-3-4-security-response.md` |
  | `3_advanced/module-3e-actions-runners-and-agents.md` | `3_advanced/module-3-5-actions-runners-and-agents.md` |
  | `3_advanced/module-3f-rebase-cherry-pick-and-reflog.md` | `3_advanced/module-3-6-rebase-cherry-pick-and-reflog.md` |

- The reserved `4_next-level/` tier is now `4_next-step/`, created with
  `module-plan.md`, a plan of candidate advanced modules (none built). The
  facilitator guide's completion line now lists modules 0.1 to 3.6.

- **Breaking:** `education/intermediate/session-2-our-workflow.md` and
  `education/advanced/session-3-advanced-github.md` are removed. Their
  content is split across six new self-paced modules:
  `education/intermediate/module-2a-issue-first-and-closure-gate.md`,
  `education/intermediate/module-2b-pr-review-and-branch-conventions.md`,
  `education/advanced/module-3a-branch-protection-and-rulesets.md`,
  `education/advanced/module-3b-projects-boards.md`,
  `education/advanced/module-3c-releases.md`, and
  `education/advanced/module-3d-security-response.md`. Any external link
  or bookmark to the old two-session paths will 404 — see issue #65 and
  `docs/superpowers/specs/2026-09-28-education-v2-self-training-design.md`
  for the rationale.
- The program's primary delivery mode is now self-paced/solo, not
  facilitator-narrated; facilitator-led delivery is still supported via
  inline "Facilitator note" callouts in each module.
- `education/README.md`'s routing flowchart, table, and topic mindmap
  updated to route into the six modules.
- `education/facilitator-guide.md` updated for module-aware completion
  tracking and to explain the facilitator-note callout convention.
- **Breaking:** `education/beginners/`, `education/intermediate/`,
  `education/advanced/`, `education/extra/`, and `education/llm/` are
  renamed/merged to `education/0_prerequisites/`, `education/1_beginners/`,
  `education/2_intermediate/`, and `education/3_advanced/` — numbered for
  reading order (ADR 0009, refining ADR 0007). `0_prerequisites/` holds
  Session 0, the (now required) LLM Pre-requisite page, and the
  (conditional) local-dev-setup page together. Any external link or
  bookmark to the old folder paths will 404 — see issue #109 and ADR 0009
  for the rationale. All content unchanged beyond internal cross-reference
  paths; files moved via `git mv` to preserve history.

### Added

- Each of the six new modules includes a hands-on exercise (Module 2a's
  live `Refs`/`Closes` connected-branch gotcha trigger is the centerpiece),
  a self-graded self-check, and a feedback prompt pointing at this repo's
  Discussions (Ideas category).
- `education/beginners/session-0-what-is-version-control.md` — a
  reading-only primer positioned before Session 1: what version control
  is, plain-terms vocabulary (commit/branch/push/pull/PR/merge), how
  GitHub's workflow assembles them, and a short GitHub vs GitLab vs Azure
  DevOps terminology table that points to the full `github-for-ado-users`
  and `github-for-gitlab-users` skills for depth. See issue #72.
  `education/README.md`'s routing flowchart, table, mindmap, and
  materials list updated to route into it ahead of Session 1.
- `education/beginners/session-2-local-git-basics.md` — hands-on
  command-line git, positioned after Session 1 and before Module 2a:
  working tree vs staging vs commit, the clone/push/pull loop, causing
  and resolving a real merge conflict on purpose, and the difference
  between `git restore`, `git revert`, and `git reset` for undoing a
  mistake. Entirely optional — every later module still works through
  the web UI alone. See issue #68. `education/README.md`'s routing
  flowchart, table, mindmap, and materials list updated, and
  `education/facilitator-guide.md` updated with its sandbox
  requirements (git installed locally, clone access; no new repo
  scaffolding beyond what Session 1 already needs).
- `education/beginners/session-0-what-is-version-control.md` gained a
  "Protect your account before you need to" section: 2FA/authenticator
  setup, durable recovery-code storage, re-registering 2FA before replacing a
  device, GitHub Mobile as a legitimate option, and the locked-out
  recovery path. Prompted by the common failure of losing access after a
  device replacement with no recovery codes saved. See issue #90. (The advice
  about a shared authenticator in this first version was removed in #143.)
- `education/extra/setup-local-dev-environment.md` — new Extra-tier
  content (per ADR 0007's tier scheme): installing Git on Windows,
  installing VS Code, connecting VS Code to GitHub Enterprise, and a
  recommended-extensions list (Markdown, Mermaid preview, PowerShell,
  GitHub Pull Requests and Issues) with why each one earns its place.
  Optional, doesn't gate any other module — Session 2 already assumed
  Git was installed; this is where that assumption gets satisfied. See
  issue #93. `education/README.md`'s routing flowchart, table, mindmap,
  and materials list updated.
- `education/advanced/module-3e-actions-runners-and-agents.md` — what a
  GitHub Actions workflow is, GitHub-hosted vs. self-hosted runners (and
  the security caveat on self-hosted runners against a public repo), and
  GitHub's Copilot coding agent — with the key point that a PR it opens
  goes through the exact same review/merge gate as a human-authored one.
  Deliberately scoped to the GitHub platform feature, not ADR 0007's LLM
  track (personal AI-tool usage). See issue #96. `education/README.md`
  routing updated; Module 3d's "last module" pointer updated to hand off
  to 3e.
- `education/llm/prerequisite-what-is-an-llm-assistant.md` — the first
  content in ADR 0007's LLM track: core vocabulary (model, prompt, context
  window, chat vs. agent mode), the agentic file/commit-editing behavior
  surprise named directly, and the confidently-wrong (hallucination)
  caveat. Prompted by colleagues new to LLM tooling being surprised by
  exactly these things. See issue #98. `education/README.md` gained a
  "Two tracks" pointer section and a materials-list entry — full
  GitHub/LLM track routing stays deferred per ADR 0007's Consequences.
- `education/beginners/session-0-what-is-version-control.md` gained a
  caveat: this program's full issue-branch-PR-review ceremony isn't
  one-size-fits-all — it earns its keep on higher-stakes repos, a
  low-stakes repo may reasonably use a lighter subset, ask the
  maintainer rather than assuming either way. Cross-references
  `docs/repo-settings-snapshot.md` and `github-issue-first`'s "Scaling
  ceremony to repo risk" section (added in #92) rather than duplicating
  them. See issue #102.
- `education/advanced/module-3f-rebase-cherry-pick-and-reflog.md` —
  resolves issue #69 (decision: add the module, not scope out). Interactive
  rebase for cleaning up commit history, cherry-pick for moving one commit
  between branches, and `git reflog` for recovering from a `reset --hard`
  that looks unrecoverable — all three framed under the same
  don't-rewrite-pushed-history rule Session 2 established for `reset
  --hard`. Two Mermaid diagrams. `education/README.md` routing updated;
  Module 3e's ending now hands off to 3f.
- `education/examples/markdown-formatting-showcase.md` and
  `education/examples/mermaid-diagram-types-showcase.md` — lookup
  references, not lessons: every GitHub-Flavored-Markdown feature worth
  knowing with raw syntax + rendered output side by side, and one minimal
  example of each major Mermaid diagram type confirmed to render on
  GitHub.com. See issue #104. Linked from `education/README.md`'s
  materials list.
- `education/extra/setup-local-dev-environment.md`'s recommended-
  extensions table gained a **Markdown PDF** row (exports to PDF/HTML,
  renders Mermaid diagrams in the export) — offline reading and printing
  weren't covered. See issue #106.
- `education/examples/mermaid-diagram-types-showcase.md` expanded from
  12 to 23 diagram types, split into "Established" (added requirement,
  C4 context, Sankey, XY chart) and "Newer/extended" tiers (architecture,
  block, kanban, radar, packet, ZenUML, treemap) — the latter explicitly
  flagged as unconfirmed on GitHub.com rather than claimed working,
  since GitHub's own diagram-support announcement predates them. See
  issue #111.

## [1.0.0] - 2026-09-26

### Added

- `education/README.md` — program overview with audience-tier routing
  (a flowchart routing background to entry point) and a topic-coverage
  mindmap.
- `education/beginners/session-1-getting-started.md` — full hands-on
  content for true beginners, entirely GitHub-web-UI-based (no command
  line): a `gitGraph` plus a click-through flowchart illustrating the
  issue → branch → commit → PR → review → merge → issue-closes loop.
- `education/intermediate/session-2-our-workflow.md` — outline and
  talking points on issue-first, the acceptance-criteria closure gate
  (with a state diagram and the `Refs`/`Closes` connected-branch gotcha
  from ADR 0001), PR review etiquette (a sequence diagram), and branch/
  milestone conventions.
- `education/advanced/session-3-advanced-github.md` — outline and talking
  points on branch protection/rulesets (a decision-tree flowchart),
  Projects boards, releases (a timeline diagram), and security-response
  basics.
- `education/cheat-sheet.md` — one-page leave-behind reference covering
  both the GitHub web UI and CLI equivalents, plus this team's specific
  conventions.
- `education/facilitator-guide.md` — sandbox repo requirements and reset
  procedure (a state diagram), a pre-session checklist, new-hire re-run
  guidance, completion tracking, and an appendix of `gh api` commands for
  extracting an organization's real settings (placeholder syntax only —
  no real values ever committed here, since this repository is public).
- `.markdownlint-education.jsonc` — a dedicated markdownlint config for
  `education/**`, disabling only `MD013` (line length), since that rule is
  incompatible with real table content and Mermaid diagram labels.

### Fixed

- Session 2's closure-gate state diagram originally only allowed a `Refs
  #N` PR to open after a criterion was already met, contradicting this
  team's actual, documented order (the PR opens first; evidence is
  gathered while it's open). Corrected before this tag.
- A diagram caption mismatch in Session 1 (said diagrams were side by
  side; they render stacked). Corrected before this tag.
- Cross-references from `README.md`, `CLAUDE.md`, and `CHANGELOG.md` into
  `education/` were initially missing entirely. Added before this tag.
