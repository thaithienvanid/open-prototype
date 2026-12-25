# Procedures

The steps for work that is done rarely and must be done right. The steps to change the code are in [CONTRIBUTING](../CONTRIBUTING.md#recipes).

## Release a version

1. On a clean main, run `bun run check`.
2. Raise the version in `package.json`, `.claude-plugin/plugin.json`, and `.antigravity-plugin/plugin.json`. Write the reference again, since its first line names the version.
3. In `CHANGELOG.md`, rename `## Unreleased` to `## <version> (<day>)`. The release takes its text from that section.
4. If a printed key was renamed, removed, or retyped, check that `OUTPUT_VERSION` rose. If a design or a stored round must change, check `FORMAT` or `ROUND_VERSION`.
5. Push to main and wait for the check.
6. Try it: `gh workflow run release.yml` builds and runs all five binaries from main and publishes nothing.
7. Tag that commit `v<version>` and push the tag.

The tag runs the check again, builds each binary on its own system, and runs it there. It then writes the bill of materials and the sums, signs their provenance, uploads all to a draft, and publishes the draft last. If a step fails, nothing is published: delete the draft if there is one, delete the tag, fix main, and tag again.

**Look at it after.** Download one binary, run `shasum -a 256 -c SHA256SUMS --ignore-missing` and `gh attestation verify <file> --repo thaithienvanid/open-prototype`, and run `--version`.

## Withdraw a release

1. Revert the fault on main first. The plugins and `bun add` install from there.
2. Edit the release's text to say what is wrong and which version to use instead.
3. Mark it as a pre-release, so `releases/latest` no longer points to it. Do not delete it: people have pinned it.
4. Fix it in a new version, soon: with no other release, `releases/latest` has nothing to serve. Never move a tag that was published.

## Handle a vulnerability report

1. Answer in the private advisory. Reproduce it with the smallest design that shows the fault.
2. Write the test that fails first, in the advisory's private fork.
3. Fix it, run `bun run check`, and release a new version.
4. Publish the advisory with the versions it touches, and thank the reporter if they wish it.

## Raise the version of Bun

Bun's version is written in several places, and `tests/sbom.test.ts` fails while they differ.

1. Raise `engines.bun` and `@types/bun` in `package.json`, `bun-version` in both workflows, the image and its digest in `tools/check-linux.sh`, and each page that names it.
2. Install that Bun, run `bun install`, then `bun run build:viewer`, because the bundler's output can change.
3. Run `bun run check`, and `sh tools/check-linux.sh`.

Dependabot raises the other development tools and the actions, once a week.

## Start main's history again

This rewrites what others have cloned. Do it only when the owner says so, and only before the first release.

1. Note the present commit: `git rev-parse origin/main`. It is the way back.
2. The ruleset "main: no force push" refuses the push. The owner turns it off under Settings, Rules.
3. Push with `git push --force-with-lease=main:<that commit> origin <branch>:main`.
4. The owner turns the ruleset on again.
5. To go back, push the noted commit the same way.
