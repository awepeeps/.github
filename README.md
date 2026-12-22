# Awepeeps GitHub defaults

Public community defaults for repositories owned by [awepeeps](https://github.com/awepeeps).

The organization overview is maintained in `profile/README.md`.

## Shared defaults

- CONTRIBUTING.md: basic contribution guidance.
- SUPPORT.md: how to ask for help.
- .github/pull_request_template.md: a concise change and verification template.
- .github/ISSUE_TEMPLATE/: bug reports and feature requests.

GitHub uses supported defaults when a repository owned by this account has no local equivalent. Local files take precedence. Defaults are not copied into clones, and defaults from an upstream organization do not automatically extend to forks owned by another account.

Project-specific setup, session guidance, and validation remain in each project repository.

Workflows, branch protection, repository settings, and agent instructions require explicit configuration. Merely placing them here does not apply them across the account.

## Standards

- [`standards/core.md`](standards/core.md) — the shared core, byte-identical in all five owner `.github` repositories.
- [`standards/owner.md`](standards/owner.md) — scope, protection, required checks and owner rules for `awepeeps`.
- `just core-drift` compares this core copy with the other two personal owners. The work-side copies are deliberately not checked; the homelab owner can ask for a one-time look.

See [GitHub's default community health file documentation](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file).
