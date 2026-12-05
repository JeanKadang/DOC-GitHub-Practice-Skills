# From issue to release

**15 min · Outcome** — point to the evidence that allows a merge, a test deployment
and a later production deployment in a small website project.

```mermaid
flowchart TD
    P["Pull request"] --> R{"Protected branch checks pass?"}
    R -- "No" --> F["Fix the change or the check"]
    F --> P
    R -- "Yes" --> M["Merge and verify the build"]
    M --> C["Package the tested artifact"]
    C --> T{"Test deployment passes?"}
    T -- "No" --> B["Restore the previous test site"]
    T -- "Yes" --> A{"Production approved?"}
    A -- "No" --> W["Keep the existing production site"]
    A -- "Yes" --> P2{"Deploy and verify the same package"}
    P2 -- "Fails" --> R2["Restore and verify previous production"]
    P2 -- "Passes" --> L["Record the live version"]
```

## Where each decision lives

| On GitHub | Example decision for the noticeboard |
| --- | --- |
| **Issues → Milestones** | Group the hours and navigation issues for the next release. A milestone tracks work. |
| **Settings → Rules → Rulesets** | Protect `main` against deletion or force pushes. Require a PR and named checks for build, links and public-package contents. Set a separate review requirement where another reviewer is available. |
| **Actions → Workflow run** | Run site and link tests against the PR. After merge, identify the successful build by commit and run, and keep its packaged artifact. |
| **Releases** | Draft the notes for a version tied to a tag. Attach the exact tested package and its SHA-256 checksum. Enable release immutability if published assets and tags must stay fixed. |
| **Settings → Environments** | Separate test and production. Put non-secret settings in variables and credentials in environment secrets. Restrict eligible refs. Set required reviewers where the plan and visibility support it. |
| **Actions → Deployment run** | Back up before replacing files. Check the home page and the expected link on the deployed site. Restore and verify the previous site if validation fails. |
| **Settings → Actions / Dependabot PRs** | Use minimal workflow token permissions and pin external actions to reviewed full commit SHAs. Review Dependabot update PRs through the normal checks. |

**Maintainer exercise** — open your practice repository's Rulesets page. Find
the settings for requiring a PR and named checks. Write down what those checks
would prove, and whether your plan, visibility and permissions let you enforce
them. Keep your notes if the controls are unavailable. Deployment reviewer
rules have separate availability. Record who authorizes and runs a production
deployment if GitHub cannot enforce the reviewer step for your setup.

## Make the decision

Paper scenario. The milestone has one remaining issue. The PR contains the hours
page and all required checks are green. A teammate also has a ZIP that they
rebuilt locally from the same commit. Later, the test deployment of the verified
CI package returns a 404 for `hours.html`.

1. Which ZIP should the release use, and what identifies it?
2. What should the deployment and the team do after the 404?

<!-- markdownlint-disable MD033 -->

<details>
<summary>Check your answer</summary>

- Use the exact tested CI artifact, identified by commit, workflow run and
  package checksum. A fresh build is a separate artifact.
- Restore and verify the previous test site. Record the failed URL path and
  result, diagnose it, and keep production on the previously approved version.
- Record the evidence for each issue criterion before deciding whether the
  issue is done. A green check only covers the behavior it tested.

</details>

<!-- markdownlint-enable MD033 -->

**Check yourself** — you can describe why a green PR and a successful
deployment are two different pieces of evidence.

[Ruleset options](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
· [Environment availability and protection rules](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
· [Workflow artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data)
· [Action versions and full commit SHAs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/find-and-customize-actions)
· [More on releases](../../3_advanced/module-3-3-releases.md)
