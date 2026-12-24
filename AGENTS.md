# Repository guidance: Awepeeps .github

Scope: **every file in this repository**.

## What this repository is

The organization's default community files (`CONTRIBUTING.md`, `SUPPORT.md`,
the pull request template, the issue forms) and the profile README, plus the
repository standard shared by the five owner accounts.

## Standards

- `standards/core.md` is copied byte-for-byte from the shared source. Do not
  edit it. Change it only through one pull request per owner that applies the
  same bytes to all five `.github` repositories, then run `just core-drift`.
- `standards/owner.md` is this owner's profile: scope, protection, required
  checks and owner rules.
- `scripts/core-drift.ts` is copied unchanged as well.

## Commands

- `just` lists the recipes.
- `just install` installs the pinned tools from `mise.toml`.
- `just fmt`, `just fmt-check` format the files this repository owns.
  `standards/core.md`, `scripts/core-drift.ts` and `profile/README.md` are
  excluded in `.formatignore`.
- `just check` runs formatting, lint and the tests. No CI workflow runs it here, so run it before a pull request.
- `just hooks` points Git at the committed `.githooks` directory.
- `just agent-files` fails when `.agents/skills` and `.claude/skills` differ.
- `just core-drift` compares the core copy with the other two personal owners. The work-side copies are deliberately not checked; the homelab owner can ask for a one-time look.

## Rules

- Keep the profile and the community files generic and short.
- Do not add a workflow here to make another repository conform. Workflows and
  settings live in each repository.
- No secrets, host paths, player names or instance values anywhere, including
  examples.

## Auditing

`just fleet-audit` checks every `awepeeps` repository against the core and owner standards and
exits 1 on a gap. `just fleet-audit --timing` adds the C5.1 median pull request CI wall time;
`--owner <owner>` narrows the scope and `--json` prints machine output. Rows in a repository's
`docs/exceptions.md` are reported as excepted, not failures. The audit is read-only, needs `gh`
logged in, and runs locally rather than in CI.
It reads only `deathpie`, `awepeeps` and `sakuragaoka-homelab`; do not add a work owner.
