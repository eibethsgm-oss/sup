# Security Remediation Evidence — 2026-12-14

## Implemented in this PR
- Replaced inherited Microsoft-owned repository disclosure instructions with a policy scoped to this fork of the devcontainers specification.
- Fork-specific reports are directed to GitHub private vulnerability reporting at https://github.com/eibethsgm-oss/sup/security/advisories/new, if enabled.
- The policy prohibits public disclosure and distinguishes this fork's issues from vulnerabilities in Microsoft-owned upstream projects.
- Added a regression test and a read-only GitHub Actions workflow.

## Regression evidence
- [Security Policy Regression Tests run 49150588379](https://github.com/eibethsgm-oss/sup/actions/runs/49150588379): passed.

## Residual risks / required maintainer action
- Enable and test GitHub private vulnerability reporting in repository settings. If unavailable, request a secure channel without sending exploit details.
- `main` branch protection remains a repository settings action.
- The specification proposal's normative/experimental status still needs upstream reconciliation; no normative spec semantics were changed here.

## Safety
No `main` changes, force-push, merge, or deployment performed.
