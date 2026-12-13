# Security Remediation Evidence — 2026-12-14

## Scope and disposition
This PR records governance and policy-inheritance findings for this fork of `devcontainers/spec`. It does not modify upstream specification semantics. Branch base: `main` at `c95ffeed1d059abfe9ffbe79762dc2fa4e7c2421`.

## Evidence-backed findings

### SUP-01 — Inherited security reporting destination
- Evidence: [SECURITY.md](https://github.com/eibethsgm-oss/sup/blob/main/SECURITY.md).
- Current instructions direct reports to Microsoft's MSRC.
- That destination is an upstream organization contact and is not verified as a monitored reporting channel for this fork.
- Risk: reports concerning fork-specific changes may be misrouted.

### SUP-02 — Default branch is not protected
- Evidence: GitHub branch metadata for `main` reports `protected: false`.
- Risk: changes can bypass review and required CI checks.

### SUP-03 — No repository workflow files observed
- Evidence: recursive tree inspection did not return files under `.github/workflows/`.
- This is a control-coverage gap to validate, not a claim that the project has no testing elsewhere.

### SUP-04 — Specification status needs freshness review
- Evidence: [lockfile proposal](https://github.com/eibethsgm-oss/sup/blob/main/docs/specs/devcontainer-lockfile.md).
- The document includes proposal and implementation-status context. Its status should be checked against current upstream specification and implementation before consumers treat it as normative.

## Required remediation
1. Establish a maintainer-controlled private vulnerability reporting route.
2. Add CI for markdown/spec validation and link checking, without changing normative content.
3. Protect `main` with required PR review and required checks.
4. Mark proposal/experimental specifications clearly and reconcile status with upstream.

## Verification state
No new security contact was invented. No CI or branch protection changes are included in this evidence-only commit.

## Acceptance criteria
- Reporting route is verified and monitored.
- Spec validation passes on PRs.
- Proposal status and normative status are unambiguous.
- Branch protection is confirmed.

## Safety
No changes to `main`; no force-push; no merge or deployment performed.
