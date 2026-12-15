# Mermaid Diagram Types Showcase

Copyable examples of 33 diagram types plus Mermaid 12 visual features, grouped
by **what you want to explain** rather than when a diagram was added. Every
example has one visual job: follow a process, show an interaction, map a
structure, track time, compare values, or frame a decision.

## Choose the right visual

| Category | What you want to explain | Diagrams |
| --- | --- | --- |
| [Processes, workflows, and handoffs](#processes-workflows-and-handoffs) | Steps, decisions, states, lanes, and boards | [Flowchart](#flowchart), [State](#state-diagram), [Swimlane](#swimlane-diagram), [Agent flow](#agent-flow-diagram), [Kanban](#kanban) |
| [Interactions and system boundaries](#interactions-and-system-boundaries) | Who talks to whom, actors, events, and system context | [Sequence](#sequence-diagram), [ZenUML](#zenuml), [Use case](#use-case-diagram), [Event modeling](#event-modeling-diagram), [C4](#c4-diagram-context-level) |
| [Architecture, structure, and data models](#architecture-structure-and-data-models) | Services, grids, types, records, branches, trees, and binary fields | [Architecture](#architecture-diagram), [Block](#block-diagram), [Class](#class-diagram), [ER](#entity-relationship-diagram), [Requirements](#requirement-diagram), [Tree view](#tree-view), [Git graph](#git-graph), [Packet](#packet-diagram) |
| [Time, planning, and experience](#time-planning-and-experience) | Schedules, milestones, and user journeys | [Gantt](#gantt-chart), [Timeline](#timeline), [Journey](#user-journey) |
| [Quantities, distributions, and comparisons](#quantities-distributions-and-comparisons) | Bars, shares, tradeoffs, flows, profiles, and overlaps | [XY](#xy-chart), [Pie](#pie-chart), [Quadrant](#quadrant-chart), [Sankey](#sankey-diagram), [Radar](#radar-chart), [Treemap](#treemap), [Venn](#venn-diagram) |
| [Analysis, strategy, and grammars](#analysis-strategy-and-grammars) | Topic trees, root causes, maturity maps, complexity, and syntax rules | [Mindmap](#mindmap), [Ishikawa](#ishikawa-fishbone-diagram), [Wardley](#wardley-map), [Cynefin](#cynefin-diagram), [Railroad](#railroad-diagram) |
| [Styling, looks, and Mermaid 12 visual features](#styling-looks-and-mermaid-12-visual-features) | Dark mode, hand-drawn look, BPMN shapes, grid layout, and step animation | [Dark mode and looks](#dark-mode-built-in-themes-and-looks), [BPMN shapes](#bpmn-process-shapes), [Grid layout](#grid-layout), [Step animation](#step-animation-in-flowcharts) |

## Read, copy, and adapt

- **Dark mode by default:** none of the 33 examples below hardcode `theme: "base"`
  or light-only fills. Leaving the theme unset lets GitHub, VS Code, and other
  viewers switch cleanly between light and dark mode with readable contrast.
  See [Dark mode, built-in themes, and looks](#dark-mode-built-in-themes-and-looks)
  if you want a custom look or explicit theme.
- **Copy the whole fenced block.** Where an example keeps a `---` configuration
  header, it sets layout or spacing only (such as `mirrorActors: false` or
  `bitsPerRow: 32`), not light-only colors.
- **Keep `-beta` keywords where shown.** Several newer diagram types still use
  a `-beta` header keyword as part of their syntax; keep it when copying.
- **Keep labels short.** Use `LR` for a short horizontal sequence and `TD` for
  branching paths. Split a crowded diagram into two smaller ones.
- **Illustrative data only.** Values, dates, and scores below are fictional
  examples, not repository metrics or delivery commitments. Every diagram has a
  nearby plain-text explanation.

Use the Mermaid preview described in
[Module 0.8: Connect VS Code to Git, GitHub and an AI assistant](../0_prerequisites/module-0-8-connect-vs-code-to-git-github-and-an-llm.md)
when working locally. Preview in the viewer your readers will use; a diagram
configuration cannot add a diagram type missing from that renderer.

**Checked against Mermaid 12.4.1.** Every example here except ZenUML parses
under that version, which is pinned in `package.json` and checked by
`tests/mermaid-diagrams.test.mjs` on every pull request, so a diagram that
stops parsing fails CI. A parse check proves the syntax is valid for that
version; it does not prove a viewer draws it the same way.

**On GitHub.** GitHub's viewer printed Mermaid 11.17.2 when this page was
checked on 2026-10-06. Three of the 33 diagram types need more than that, and
GitHub shows each as an empty frame or "Syntax error in text": ZenUML (it needs
an integration that core Mermaid does not include), use case, and agent flow
(both need Mermaid 12). Each has an **On GitHub** note directly above it. They
still render in a Mermaid 12 viewer and should start rendering on GitHub once
GitHub upgrades its bundled Mermaid version. The other 30 diagram types draw on
GitHub today; the newer Mermaid 12.3/12.4 visual features at the bottom of the
page carry their own preview notes.

Mermaid 12 changed the defaults. Per its 12.0.0 release notes, flowchart, class,
state, entity-relationship, and requirement diagrams that do not name a layout
are now laid out by ELK instead of dagre, and the default look is new, so a
diagram can be arranged differently from an earlier screenshot or from a viewer
still on Mermaid 11. To keep the previous arrangement, add `layout: dagre` (and
`look: classic` for the old look) to the diagram's configuration.

## Processes, workflows, and handoffs

### Flowchart

**Use for:** A process with a decision and a clear destination. A change either
returns for more evidence or proceeds to review. Rounded ends, a decision
diamond, and labelled arrows make the two paths easy to follow.

```mermaid
---
config:
  flowchart:
    curve: "basis"
    nodeSpacing: 35
    rankSpacing: 55
---
flowchart LR
    A([Notice a gap]) --> B[Define the outcome]
    B --> C{Evidence ready?}
    C -->|Yes| D[Request review]
    C -->|Not yet| E[Gather evidence]
    E --> C
    D --> F([Ready for a decision])
```

**Try changing:** `LR` to `TD`, then compare the reading direction.

### State diagram

**Use for:** An item's states and the events that change them. This includes a
normal completion path and a return to open when an audit finds an outstanding
criterion. A merge alone is not the evidence gate.

```mermaid
stateDiagram-v2
    direction TB
    [*] --> Open
    Open --> InReview: PR opened
    InReview --> Open: Changes requested
    InReview --> Verified: Criteria have evidence
    Verified --> Closed: Approved merge and audit
    Closed --> Open: Pending criterion found
    Closed --> [*]
```

### Swimlane diagram

**Use for:** Handoffs between roles in one process. It reuses flowchart syntax,
and each `subgraph` is a lane: a reader works through a module, then hands the
result to a maintainer.

```mermaid
swimlane-beta
  subgraph Reader
    A[Open the module] --> B[Do the exercise]
  end
  subgraph Maintainer
    C[Review the pull request]
  end
  B --> C
```

### Agent flow diagram

**Use for:** The loop an AI agent follows, with the point where a person
decides. It uses the same node and arrow syntax as a flowchart. The agent
plans, acts, checks, and repeats; a maintainer, not the agent, merges. Mermaid
12.4 also accepts `agentflow` without `-beta`.

**On GitHub (checked 2026-10-06):** this shows as an empty frame with "Syntax
error in text", because GitHub's viewer is on Mermaid 11.17.2 and agent flow
needs Mermaid 12. It renders in a Mermaid 12 viewer.

```mermaid
agentflow-beta
  start((Task)) --> plan[Plan the change]
  plan --> act[Run a tool]
  act --> check{Checks pass?}
  check -->|yes| review[Human reviews the diff]
  check -->|no| plan
  review --> done((Merged by a maintainer))
```

### Kanban

**Use for:** Work grouped by status. Each column has a stable identifier and a
readable label; the cards are fictional examples at different stages. A Mermaid
board is a picture, not a live GitHub Projects board.

```mermaid
kanban
    todo[Planned]
      draft[Draft an example]
      caption[Write its caption]
    review[In review]
      wording[Check the wording]
    done[Verified]
      preview[Render the diagram]
```

## Interactions and system boundaries

### Sequence diagram

**Use for:** Interactions in time order. A contributor submits a change, the
reviewer checks its evidence, and GitHub records the review. Numbered messages
make the order explicit; translucent `rgba(...)` phase bands stay readable in
both light and dark themes.

```mermaid
---
config:
  sequence:
    mirrorActors: false
    messageMargin: 35
---
sequenceDiagram
    autonumber
    actor C as Contributor
    participant G as GitHub
    actor R as Reviewer
    rect rgba(59, 130, 246, 0.14)
        C->>G: Open PR with evidence
        G-->>R: Request review
    end
    rect rgba(13, 148, 136, 0.14)
        R->>G: Check diff and criteria
        Note over R,G: Separate merge decision
        G-->>C: Review feedback
    end
```

### ZenUML

**Use for:** Interactions expressed as nested calls. The contributor asks for a
review; the assistant reads criteria and inspects evidence through GitHub.
Nesting shows that these calls happen inside the review request.

**On GitHub:** this shows as an empty frame with "Syntax error in text", because
GitHub's viewer does not include the ZenUML integration. View it in a viewer
that registers it (see the preview note below), or use the sequence diagram.

```mermaid
zenuml
    title Review interactions
    Contributor->Assistant: RequestReview() {
        Assistant->GitHub: ReadCriteria()
        Assistant->GitHub: InspectEvidence()
    }
```

**Preview note:** your renderer must register the
[Mermaid ZenUML integration](https://mermaid.js.org/syntax/zenuml.html#integrating-with-your-librarywebsite).
Use the sequence-diagram example above when that integration is unavailable.

### Use case diagram

**Use for:** Who does what with a system. A reader works through modules and a
maintainer reviews pull requests; reviewing includes checking the acceptance
criteria. The boundary names the system, and the people sit outside it.

**On GitHub (checked 2026-10-06):** this shows as an empty frame with "Syntax
error in text", because GitHub's viewer is on Mermaid 11.17.2 and use case
needs Mermaid 12. It renders in a Mermaid 12 viewer.

```mermaid
usecase-beta
  actor Reader
  actor Maintainer
  systemBoundary Training["Training program"]
    ReadModule(Read a module)
    DoExercise(Do the exercise)
    ReviewPr(Review a pull request)
    CheckCriteria(Check the criteria)
  end
  Reader --> ReadModule
  Reader --> DoExercise
  Maintainer --> ReviewPr
  ReviewPr --include--> CheckCriteria
```

### Event modeling diagram

**Use for:** A system as a timeline of frames. Each numbered frame is a command
(`cmd`), an event (`evt`), or a read model (`rmo`). Names are single words. The
keyword has no `-beta`.

```mermaid
eventmodeling
  tf 01 cmd OpenPullRequest
  tf 02 evt PullRequestOpened
  tf 03 rmo ReviewQueue
  tf 04 cmd ApproveChange
  tf 05 evt ChangeApproved
```

### C4 diagram (context level)

**Use for:** People and systems at a high level. A colleague asks a coding
assistant for help; the assistant interacts with GitHub when tools and
authorization permit it. C4 has its own layout commands.

```mermaid
C4Context
    title A colleague and the workflow tools
    Person(colleague, "Colleague", "Learns and reviews changes")
    System(assistant, "Coding assistant", "Uses workflow skills")
    System_Ext(github, "GitHub", "Issues, pull requests, checks")
    Rel(colleague, assistant, "Asks for help")
    Rel(assistant, github, "Uses authorized tools")
    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

**Preview note:** C4 is experimental in Mermaid; check its layout in your target
viewer.

## Architecture, structure, and data models

### Architecture diagram

**Use for:** Services grouped within an infrastructure boundary. A
documentation server and its database belong to the same group; their
connection is explicit. Built-in icons avoid a dependency on a custom icon
pack.

```mermaid
architecture-beta
    group docs(cloud)[Documentation]
    service web(server)[Preview server] in docs
    service store(database)[Example store] in docs
    web:R -- L:store
```

### Block diagram

**Use for:** A deliberately arranged grid of components. Three components
occupy alternate columns, leaving room for arrows. Spacing clarifies the flow
without adding more boxes.

```mermaid
block-beta
    columns 5
    source["Markdown"] space renderer["Mermaid"] space output["Diagram"]
    source --> renderer
    renderer --> output
```

### Class diagram

**Use for:** Types, their properties, and their relationships. An issue defines
criteria; a pull request references the issue and supplies evidence for review.

```mermaid
classDiagram
    direction LR
    class Issue {
      +int number
      +string title
      +list criteria
    }
    class PullRequest {
      +string branch
      +list evidence
      +requestReview()
    }
    PullRequest --> Issue : references
```

### Entity relationship diagram

**Use for:** Records and cardinality. One issue can have several pull requests;
each pull request in this simplified model references one issue. `PK`
identifies the primary key and `FK` the linking field.

```mermaid
erDiagram
    direction LR
    ISSUE ||--o{ PULL_REQUEST : has
    ISSUE {
      int number PK
      string title
      string milestone
    }
    PULL_REQUEST {
      int number PK
      int issue_number FK
      string branch
    }
```

### Requirement diagram

**Use for:** An explicit requirement and what satisfies or verifies it. The PR
template prompts for evidence; a closure review verifies that evidence exists.

```mermaid
requirementDiagram
    requirement closureGate {
      id: 1
      text: "Every criterion has evidence"
      risk: high
      verifymethod: inspection
    }
    element PRTemplate {
      type: document
    }
    element ClosureReview {
      type: process
    }
    PRTemplate - satisfies -> closureGate
    ClosureReview - verifies -> closureGate
```

### Tree view

**Use for:** A folder or hierarchy as an indented tree. The fictional tree
shows three of the education folders, each with one file.

```mermaid
treeView-beta
    "education"
        "0_prerequisites"
            "module-0-1-what-is-version-control.md"
        "1_beginners"
            "module-1-1-getting-started.md"
        "4_next-step"
            "module-4-1-reviewing-changes-an-ai-agent-wrote.md"
```

### Git graph

**Use for:** Commits, branches, and merges. The feature branch contains two
commits before it merges into `main`. Commit labels describe changes; the graph
shows topology rather than the full review process.

```mermaid
---
config:
  gitGraph:
    showBranches: true
    showCommitLabel: true
---
gitGraph
    commit id: "Start"
    branch docs-example
    checkout docs-example
    commit id: "Draft"
    commit id: "Review edits"
    checkout main
    commit id: "Other work"
    merge docs-example id: "Reviewed merge"
```

### Packet diagram

**Use for:** Fields at specific bit positions. This fictional 32-bit header
contains four 8-bit fields. Labels and boundaries explain the layout; it is not
a real network protocol definition.

```mermaid
---
config:
  packet:
    bitsPerRow: 32
---
packet-beta
    0-7: "Version"
    8-15: "Flags"
    16-23: "Length"
    24-31: "Checksum"
```

## Time, planning, and experience

### Gantt chart

**Use for:** Task duration, overlap, and dependencies. A completed draft is
followed by an active review and planned verification. The final marker is a
decision milestone, not a publish command.

```mermaid
---
config:
  gantt:
    barHeight: 24
    barGap: 8
    topPadding: 50
---
gantt
    title A small documentation change
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    todayMarker off
    section Prepare
    Draft example :done, draft, 2026-10-01, 2d
    section Check
    Review wording :active, review, after draft, 2d
    Verify preview :verify, after review, 1d
    section Decide
    Ready for decision :milestone, after verify, 0d
```

### Timeline

**Use for:** Milestones in order when duration is not the point. These four
illustrative stages show how a rough idea becomes a verified example.

```mermaid
timeline
    title From idea to a reusable example
    Discover : Describe the gap
    Draft : Write a small example
    Review : Check clarity : Gather feedback
    Verify : Render it : Record the result
```

### User journey

**Use for:** The experience of moving through a process. Scores run from 1
(difficult) to 5 (smooth). The lower feedback score suggests a place for better
instructions; the values are fictional.

```mermaid
journey
    title A learner's first pull request
    section Prepare
      Understand the goal: 4: Learner
      Make a small change: 4: Learner
    section Review
      Interpret feedback: 2: Learner, Reviewer
      Improve the example: 4: Learner
    section Complete
      Verify the outcome: 5: Learner, Reviewer
```

## Quantities, distributions, and comparisons

### XY chart

**Use for:** Values across categories or time. The bars show completed practice
tasks in four fictional weeks: 4, 9, 6, and 15. A zero baseline lets readers
compare bar lengths fairly.

```mermaid
---
config:
  xyChart:
    width: 620
    height: 340
---
xychart-beta
    title "Completed practice tasks"
    x-axis [Week 1, Week 2, Week 3, Week 4]
    y-axis "Tasks" 0 --> 20
    bar [4, 9, 6, 15]
```

### Pie chart

**Use for:** A few parts of one total. Ten fictional learning tasks are split
into seven complete, two in progress, and one planned. `showData` makes counts
visible in the legend rather than relying on slice size alone.

```mermaid
pie showData
    title Ten learning tasks
    "Complete" : 7
    "In progress" : 2
    "Planned" : 1
```

### Quadrant chart

**Use for:** Tradeoffs across two axes. Impact increases to the right; effort
increases upward. The lower-right quadrant contains useful, smaller changes.
This comparison aid does not replace the repository's priority labels.

```mermaid
quadrantChart
    title Choosing the next improvement
    x-axis Lower impact --> Higher impact
    y-axis Lower effort --> Higher effort
    quadrant-1 Plan carefully
    quadrant-2 Reconsider scope
    quadrant-3 Optional polish
    quadrant-4 Good starting points
    Correct an example: [0.82, 0.22]
    Add a new track: [0.75, 0.78]
    Rename a heading: [0.18, 0.18]
    Rebuild the website: [0.22, 0.72]
```

### Sankey diagram

**Use for:** Quantities moving between stages. Of ten fictional submissions,
seven are ready and three need changes. Outgoing values sum to the incoming
ten; band width represents quantity, not priority.

```mermaid
---
config:
  sankey:
    showValues: true
    linkColor: "gradient"
    nodeAlignment: "left"
---
sankey-beta
Submitted,Reviewed,10
Reviewed,Ready,7
Reviewed,Needs changes,3
```

### Radar chart

**Use for:** Several comparable measures on the same scale. Two fictional
practice profiles are compared across Git, GitHub, review, and automation. The
fixed 0–5 scale avoids rescaling around whichever series is visible; these are
illustrative scores.

```mermaid
---
config:
  radar:
    width: 560
    height: 400
---
radar-beta
    title Practice profiles
    axis git["Git"], github["GitHub"], reviews["Review"], automation["Automation"]
    curve starting["Starting point"]{3, 2, 1, 1}
    curve practiced["After practice"]{4, 4, 3, 3}
    min 0
    max 5
    ticks 5
    showLegend true
```

### Treemap

**Use for:** Parts within nested groups. The fictional collection has six
GitHub lessons, two LLM lessons, and two example pages. Rectangle area
represents the values; the parent label groups the ten items.

```mermaid
treemap-beta
"Education collection"
    "GitHub lessons": 6
    "LLM lessons": 2
    "Example pages": 2
```

### Venn diagram

**Use for:** What two groups share. The fictional counts show modules done in a
web browser, modules done in a terminal, and the few that need both. The
overlap is its own labelled region.

```mermaid
venn-beta
  title "Modules by how you do them"
  set Web["Web UI"]: 10
  set Terminal["Terminal"]: 4
  union Web,Terminal["Mixed"]: 2
```

## Analysis, strategy, and grammars

### Mindmap

**Use for:** A topic and its parts. Three branches group the learning path into
understanding, practice, and verification. Indentation defines the hierarchy.

```mermaid
mindmap
  root((Learn the workflow))
    Understand
      Issues and criteria
      Branches and commits
    Practice
      Make a small change
      Request review
    Verify
      Inspect evidence
      Audit completion
```

### Ishikawa (fishbone) diagram

**Use for:** Causes behind one problem, grouped by category. The first line is
the effect, and each indented group lists its causes.

```mermaid
ishikawa-beta
    Release is late
    Process
        Unclear acceptance criteria
        Changelog reviewed at the end
    People
        One maintainer
    Tools
        Slow checks
```

### Wardley map

**Use for:** Where the parts of a service sit by visibility to the user and
maturity. Each component has two coordinates between 0 and 1, links show
dependency, and an `evolve` line shows where a component is expected to move.

```mermaid
wardley-beta
title Documentation site
anchor Reader [0.95, 0.63]
component Training module [0.78, 0.62]
component Diagram showcase [0.55, 0.45]
component Mermaid renderer [0.30, 0.75]
Reader -> Training module
Training module -> Diagram showcase
Diagram showcase -> Mermaid renderer
evolve Mermaid renderer 0.9
```

### Cynefin diagram

**Use for:** Sorting work by how predictable it is: clear, complicated, complex,
or chaotic. Each domain lists fictional items, so a reader can see which kind
of response each needs.

```mermaid
cynefin-beta
  title Where does this work belong
  complex
    "Try a new teaching format"
  complicated
    "Plan a release"
  clear
    "Fix a typo"
  chaotic
    "Respond to a leaked secret"
```

### Railroad diagram

**Use for:** The shape of a text rule. This one is an EBNF grammar for a branch
name: a type, a slash, then words joined by hyphens. Alternatives branch, and
`{ ... }` repeats. The keyword `railroad-ebnf-beta` selects EBNF notation;
Mermaid 12.4 also ships `railroad-abnf-beta` and `railroad-peg-beta` for ABNF
and PEG grammars.

```mermaid
railroad-ebnf-beta
  branch = type , "/" , description ;
  type = "fix" | "feat" | "docs" | "test" | "ci" ;
  description = word , { "-" , word } ;
  word = letter , { letter | digit } ;
```

## Styling, looks, and Mermaid 12 visual features

These examples show visual options you can combine with the diagrams above.
Check the preview note on each feature before relying on it in a GitHub README.

### Dark mode, built-in themes, and looks

**Why hardcoded `theme: "base"` breaks dark mode:** in Mermaid's `base` theme,
`background` defaults to light grey (`#f4f4f4`) with `darkMode` off. Adding
`theme: "base"` with light `themeVariables` or light `classDef`/`style` fills
overrides GitHub's automatic light/dark switching, leaving a pale box or low
contrast text for dark-mode readers.

**What to do instead:**

1. **For GitHub READMEs, issues, and PRs:** omit `theme:` so the viewer picks
   its own light or dark theme automatically.
2. **For an informal sketch style that still adapts to light/dark:** set
   `look: "handDrawn"` (or `look: "neo"` / `look: "classic"`) **without**
   setting `theme:`.
3. **For exported slides or single-background docs:** pick a built-in theme
   explicitly — `default`, `dark`, `neutral`, or `forest`, or Mermaid 12's
   `redux`, `redux-dark`, `redux-color`, `redux-dark-color`, `neo`, and
   `neo-dark`.

```mermaid
---
config:
  look: "handDrawn"
---
flowchart LR
    A[Draft idea] --> B[Sketch flow] --> C[Agree scope]
```

**Try changing:** replace `"handDrawn"` with `"neo"` or `"classic"`. To lock a
diagram to dark colors for a dark slide deck, add `theme: "dark"` (or
`theme: "neo-dark"` in Mermaid 12) under `config:`.

### BPMN process shapes

**Use for:** Standard BPMN-style process notation inside a regular flowchart
using Mermaid 12.3's `@{ shape: ... }` node syntax (`bpmn-start`,
`bpmn-activity`, `bpmn-gateway`, `bpmn-end`, `bpmn-data`, `bpmn-data-store`).

**Preview note:** BPMN shapes were added in Mermaid 12.3. Older viewers (such
as GitHub's Mermaid 11.x renderer) may reject or simplify these shapes; preview
in a Mermaid 12.3+ viewer before using them in a shared README.

```mermaid
flowchart LR
    S@{ shape: bpmn-start, label: "PR opened" } --> T@{ shape: bpmn-activity, label: "Run checks" }
    T --> G@{ shape: bpmn-gateway, label: "Checks pass?" }
    G -->|Yes| E@{ shape: bpmn-end, label: "Ready for merge" }
    G -->|No| T
    D@{ shape: bpmn-data, label: "Test report" } -.-> T
```

### Grid layout

**Use for:** Placing flowchart nodes into explicit rows and columns when an
automatic layout rearranges boxes unpredictably.

**Preview note:** `layout: grid` was added in Mermaid 12.4. Viewers on older
Mermaid versions ignore the grid layout and fall back to default positioning.

```mermaid
---
config:
  layout: grid
---
flowchart LR
    A@{ label: "Docs site", row: 1, column: 1 } --> B@{ label: "Validation CI", row: 1, column: 2 }
    C@{ label: "Skills source", row: 2, column: 1 } --> B
    B --> D@{ label: "Release package", row: 1, column: 3 }
```

### Step animation in flowcharts

**Use for:** Walking a reader hop-by-hop through a request, CI pipeline, or
review path. Give each edge an ID (`e1@-->`) and assign a `step` number;
edges with the same step animate in parallel. `stepDuration` is measured in
**seconds** (default `1`). For continuous marching-ants flow instead of
numbered hops, use `e1@{ animate: true }`.

**Preview note:** flowchart step animation was added in Mermaid 12.3. It
respects `prefers-reduced-motion`, and static exports or older renderers draw
the normal flowchart without the moving dot.

```mermaid
---
config:
  flowchart:
    stepNumbers: true
    stepDuration: 1.5
---
flowchart LR
    A[Open PR] e1@--> B[CI workflow]
    B e2a@--> C1[Lint and validate]
    B e2b@--> C2[OS matrix tests]
    C1 e3a@--> D[Review evidence]
    C2 e3b@--> D
    D e4@--> E[Maintainer merges]
    e1@{ step: 1 }
    e2a@{ step: 2 }
    e2b@{ step: 2 }
    e3a@{ step: 3 }
    e3b@{ step: 3 }
    e4@{ step: 4 }
```

## Make your own diagram clearer

1. Choose the category and diagram type that answer the reader's question.
2. Leave `theme:` unset for shared GitHub docs so both light and dark modes
   stay readable.
3. Write the main path before adding secondary branches.
4. Keep labels short and identify what arrows or values mean.
5. Preview at the width your readers will see and check for clipped labels.
6. Keep a nearby sentence explaining relationships or the underlying values.

For custom themes or diagram-level options, see the
[Mermaid theme reference](https://mermaid.js.org/config/theming.html).
