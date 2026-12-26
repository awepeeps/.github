// Runs the classify step of the Dependabot workflow against a fake `gh`.
import { expect, test } from "bun:test";
import {
  chmodSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Step = { id?: string; run?: string };

const workflow = Bun.YAML.parse(
  readFileSync(
    join(import.meta.dir, "../.github/workflows/dependabot-automerge.yml"),
    "utf8",
  ),
) as { jobs: { label: { steps: Step[] } } };
const script = workflow.jobs.label.steps.find((s) => s.id === "classify")!.run!;

const fakeGh = `#!/usr/bin/env bash
[[ $COMMITS == fail ]] && exit 1
printf '%s\\n' "$COMMITS"
`;

/** A commit as the pull request commits API lists it. */
const commit = (
  author: string | null = "dependabot[bot]",
  committer = "web-flow",
  verified = true,
  sha = "abc",
) => ({
  sha,
  author: author && { login: author },
  committer: { login: committer },
  commit: { verification: { verified } },
});

function classify(commits: string, level = "minor") {
  const dir = mkdtempSync(join(tmpdir(), "classify-"));
  try {
    writeFileSync(join(dir, "gh"), fakeGh);
    chmodSync(join(dir, "gh"), 0o755);
    const type = `version-update:semver-${level}`;
    const output = join(dir, "output");
    const result = Bun.spawnSync(["bash", "-eo", "pipefail", "-c", script], {
      env: {
        PATH: `${dir}:${process.env.PATH}`,
        GITHUB_OUTPUT: output,
        COMMITS: commits,
        REPO: "o/r",
        PR: "7",
        HEAD_SHA: "abc",
        UPDATE_TYPE: type,
        DEPENDENCIES: JSON.stringify([{ updateType: type }]),
      },
    });
    return {
      code: result.exitCode,
      output: existsSync(output) ? readFileSync(output, "utf8").trim() : "",
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const first = commit("dependabot[bot]", "web-flow", true, "old");

test("is safe when every commit is Dependabot's", () => {
  expect(classify(JSON.stringify([first, commit()])).output).toBe("kind=safe");
});

test("holds a commit that is not Dependabot's", () => {
  for (const extra of [
    commit("a-person", "a-person"),
    commit("a-person", "web-flow"),
    // A forged author address: signed by the pusher, or not signed.
    commit("dependabot[bot]", "a-person"),
    commit("dependabot[bot]", "web-flow", false),
    commit(null),
  ]) {
    expect(classify(JSON.stringify([first, extra])).output).toBe(
      "kind=unknown",
    );
  }
  // A person's commit on a later page of the list.
  const paged = `${JSON.stringify([commit()])}\n${JSON.stringify([commit("a-person")])}`;
  expect(classify(paged).output).toBe("kind=unknown");
  // The head must be among the commits read.
  for (const list of [JSON.stringify([first]), "[]"]) {
    expect(classify(list).output).toBe("kind=unknown");
  }
});

test("a major stays a major, and a failed read is never safe", () => {
  expect(classify("fail", "major").output).toBe("kind=major");
  const failed = classify("fail");
  expect(failed.code).not.toBe(0);
  expect(failed.output).toBe("");
});
