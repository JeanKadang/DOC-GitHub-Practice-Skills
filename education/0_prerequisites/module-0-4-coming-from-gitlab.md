# Module 0.4: Coming from GitLab

**Audience:** Anyone on a team that uses GitLab today and is moving to GitHub,
or who works with such a team. Read [Module 0.3](module-0-3-what-is-github.md)
first. Conditional: skip it if you are not coming from GitLab.

**Format:** Reading only. No account needed, nothing to click.

**Timing budget:** ~10 minutes.

![Four GitLab terms mapped to GitHub: merge request to pull request, epic to issue with sub-issues, issue board to Projects, and the GitLab CI file to Actions workflows, which is a rewrite and not a rename.](../graphics/module-0-4-coming-from-gitlab.svg)

## Why this exists

Other teams use GitLab and are supposed to move to GitHub. The good news is
that Git does not change, so your commits, branches and habits carry over.
What changes is the vocabulary, and a few places where GitLab has a real
feature GitHub does not, or where a familiar word means something slightly
different. This page orients you. The full mapping, with the reasoning, is in
the `github-for-gitlab-users` skill (`skills/github-for-gitlab-users/SKILL.md`),
and this page does not repeat it. It also does not cover how to migrate
repositories. Rewriting a pipeline is taught in
[Module 4.12](../4_next-step/module-4-12-moving-a-gitlab-pipeline-to-actions.md),
once you have done Module 3.5.

## What stays the same

Commits, branches, merging after review, and the idea that a change is
proposed, reviewed and then merged. A GitLab merge request is a GitHub pull
request; a GitLab issue is a GitHub issue.

```mermaid
flowchart LR
    subgraph GL[GitLab]
        G1[Merge Request]
        G2[Epic]
        G3[Issue Board]
        G4[.gitlab-ci.yml]
        G5[Group with subgroups]
    end
    subgraph GH[GitHub]
        H1[Pull Request]
        H2[Epic issue +<br/>sub-issues]
        H3[Projects:<br/>a view over issues]
        H4[Actions workflows<br/>in .github/workflows]
        H5[Organization,<br/>flat]
    end
    G1 --> H1
    G2 --> H2
    G3 --> H3
    G4 -. "rewrite, not rename" .-> H4
    G5 -. "no nested subgroups" .-> H5
```

What this shows: where each GitLab concept lands on GitHub. Solid arrows are
renamed equivalents; dotted arrows are the two places where a rename is not
enough.

## Quick orientation

The core mechanism from Modules 0.1 to 0.3 (commit, branch, push, pull, review,
merge) is the same everywhere — Git itself doesn't change. What changes is the vocabulary
and a few structural features. Quick orientation:

| Concept | GitHub | GitLab | Azure DevOps |
| --- | --- | --- | --- |
| Review request | Pull Request | Merge Request | Pull Request |
| Tracked work item | Issue | Issue | Work Item |
| Release bucket | Milestone | Milestone | Iteration (different meaning — see below) |
| CI/CD config | `.github/workflows/*.yml` | `.gitlab-ci.yml` | Pipelines (YAML or classic editor) |
| Kanban-style view | Projects (v2) | Issue Board | Boards |

Two traps worth knowing before you hit them: GitHub milestones are a
**release bucket only** — GitLab and Azure DevOps both use "milestone" or
"iteration" language that can also mean a time-boxed sprint, which GitHub
milestones don't do. And `.gitlab-ci.yml` is not something you rename into
a GitHub Actions file — it's a different system with a different trigger
model.

This table is deliberately short — just enough to stop a familiar word from
meaning the wrong thing. For the full mapping (work item types, boards,
wikis, pipelines, and the traps specific to each tool), see
`skills/github-for-ado-users/SKILL.md` (Azure DevOps / TFS) or
`skills/github-for-gitlab-users/SKILL.md` (GitLab) before you start relying
on GitHub day to day.

## Three differences that cost the most

Each is covered in full in the skill; here is the one-line version.

- **`.gitlab-ci.yml` is not a file you rename.** GitLab CI is one file with
  stages. GitHub Actions is a different system: several workflow files and a
  different trigger model. GitHub Actions Importer can draft a starting point
  (see [Module 4.12](../4_next-step/module-4-12-moving-a-gitlab-pipeline-to-actions.md)),
  not a drop-in conversion — plan a pipeline rewrite, not a find-and-replace.
- **Milestones may need to split in two.** If your milestones doubled as
  release buckets and time-boxed iterations, GitHub milestones only do the
  first. Cadence belongs in a Projects iteration field.
- **Groups and subgroups become flat organizations.** GitHub has no nested
  subgroup hierarchy, so plan for it. Scoped labels (`key::value`) also become
  flat labels, and approval rules are less granular.

A GitLab wiki is not automatically a problem: leave an established,
actively used one alone, and read the skill before deciding what to do with it.

## What GitHub adds

Discussions for open exploration (so questions and proposals do not sit in the
issue list as tickets that can never close), native sub-issues for one level of
nesting, and release notes generated from merged pull requests. [Module 2.6](../2_intermediate/module-2-6-where-does-this-thought-belong.md)
covers where a thought belongs.

## Where to go next

- The `github-for-gitlab-users` skill, for any specific concept you are mapping.
- [Module 0.5: What kinds of tools are these?](module-0-5-what-kinds-of-tools-are-these.md)
  and [Module 0.6: What Is an LLM Assistant?](module-0-6-what-is-an-llm-assistant.md)
  (both required), then [Module 1.1: Getting Started](../1_beginners/module-1-1-getting-started.md).
- If you come from Azure DevOps or Jira instead, read
  [Module 0.9](module-0-9-coming-from-azure-devops.md) or
  [Module 0.10](module-0-10-coming-from-jira.md), then use
  `skills/github-for-ado-users/SKILL.md` alongside the table above.

## Self-check

- What is the GitHub name for a GitLab merge request?
- Why can you not just rename `.gitlab-ci.yml` to move your pipeline?
- If your GitLab milestones doubled as sprints, where does that cadence go on GitHub?

Not confident on any of these? Re-read the section above, or the skill.

## Feedback

Something unclear, wrong, or worth improving on this page? Open a
Discussion in this repo (**Ideas** category). Concrete, actionable
feedback gets converted into a tracked issue, per this repo's own
issue-first convention — see `skills/github-issue-first/decisions-and-discussions.md`,
Discussions section.

---

Next: [Module 0.5: What kinds of tools are these?](module-0-5-what-kinds-of-tools-are-these.md),
then [Module 0.6: What Is an LLM Assistant?](module-0-6-what-is-an-llm-assistant.md)
and [Module 1.1: Getting Started](../1_beginners/module-1-1-getting-started.md).
