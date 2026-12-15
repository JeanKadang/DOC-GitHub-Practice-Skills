# Planning a migration to GitHub

Companion reference to [SKILL.md](SKILL.md). Read this when the question is
"how do we move our whole estate" rather than "what is the equivalent", or when
checking GitHub Enterprise Cloud with data residency (GHE.com / Enterprise
Managed Users) differences. It applies to Azure DevOps, Bitbucket, Jenkins,
GitLab, and TFS sources.

This skill explains; it does not move anything.

## 1. Classify before you move

Put every repository and every pipeline in one of three tiers: **easy to
migrate**, **needs some work**, **not migratable as it is**. Use objective,
tool-reported signals so the answer is the same for every source system.

| Signal | What it decides |
|---|---|
| Repository size | GitHub recommends repositories under 1 GB, strongly under 5 GB; over that it needs splitting or history work |
| Largest tracked file | GitHub warns at 50 MiB and blocks above 100 MiB; Git LFS or removal is needed before the push |
| Version control | TFVC must become Git first; that is a separate conversion, not a copy |
| Pipeline conversion | Convertible with no unsupported steps is easy; converted with unsupported or unknown steps needs rework; unsupported is rebuilt as Actions |

The cut-offs are your own choice inside GitHub's fixed limits; one assessment
used 2 GB and 5 GB. Whether a repository is empty or dormant is a separate
retention decision (archive or delete), not a complexity score. GitHub Actions
Importer provides `audit` (analyze the footprint), `forecast`, `dry-run`
(convert one pipeline and print the workflow) and `migrate` (convert and open a
pull request) across supported CI sources (including Jenkins, Azure DevOps
Pipelines, and GitLab CI — recheck the current supported-source list in GitHub
Docs before planning). Mandatory build tools, scripted pipelines, secrets,
self-hosted runners, and unknown plugins still require manual rework, so treat
the converter as a starting point rather than a drop-in translation.

## 2. Standardization is a separate screen

A repository that converts cleanly can still be unfit to move: no owner, no
branch rules, hardcoded credentials, copied pipelines, committed binaries.
Check each one against the baseline in `github-repo-configure` ("The minimum
baseline"). Fix what fails, or record a dated exception with an approver, before
it counts as migrated. Moving it unchanged only relocates the problem.

## 3. Tools and sources

GitHub Enterprise Importer migrates repositories from Azure DevOps Cloud,
Bitbucket Server and Data Center (5.14 and later), GitLab, GitHub Enterprise
Server and GitHub.com. Bitbucket Cloud is not in that list, and the classic
"Import repository" importer is not available on GHE.com. Pipelines are a
separate job (Actions Importer above, or a rewrite). Migrate a submodule before
the repository that contains it and rewrite its URL, because the parent will not
build otherwise.

## 4. Sequence and who does the work

Stand up the governed platform first: identity, repository creation rules, the
security baseline and audit-log streaming, before any workload moves. This phase
is easy to underestimate; do not compress it to shorten the schedule. Then move
the most similar source first (existing GitHub organizations), then the next
source, and the hardest last (very large repositories, automation that must be
rebuilt). The platform team owns the platform and its guardrails; each team
migrates its own repositories and pipelines with runbooks, templates and a
support channel. Run representative pilots, and measure them, before you retire
any existing scanner or change any licence.

## 5. GitHub Enterprise Cloud with data residency (GHE.com)

GHE.com uses Enterprise Managed Users (EMU): the identity provider provisions
every account. Checked on 2026-10-22 against GitHub Docs:

- **Not available, by design:** public repositories and gists, and the classic
  importer. Use internal repositories for sharing inside the enterprise.
- **Not available yet (may change):** macOS GitHub-hosted runners, Maven and
  Gradle in GitHub Packages, the GitHub Marketplace for browsing or installing,
  dependency insights, and audit-log streaming to Amazon S3 with OIDC.
- **Works differently:** the API, container registry, raw-content, SSH clone,
  OIDC issuer and SCIM URLs move to your enterprise subdomain, so every script,
  workflow or integration that hard-codes `github.com`, `ghcr.io` or
  `githubusercontent.com` needs updating. Every API request must be
  authenticated, and `GITHUB_TOKEN` does not reach resources on GitHub.com.
  Actions that call `api.github.com` may fail unless the author supports it.
  A managed user account cannot create public content or collaborate outside the
  enterprise.

## 6. The change is in how people work

Git and GitHub branching, pull requests, review and CI differ materially from
Bitbucket, Azure DevOps and Jenkins. Plan and resource training and support as
part of the programme; teams that treat it as a tooling swap carry old habits
onto the new platform.

Sources: GitHub Docs pages on GitHub Enterprise Importer, Actions Importer,
large files, and GHE.com features and Enterprise Managed Users, read 2026-10-22.
They carry no update date, so recheck a limit before you rely on it. Not
checked: TFVC conversion tools and Copilot plans on managed accounts.
