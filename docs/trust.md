# Trust and compliance

One page for the person who decides whether a team may use open-prototype. Each claim names where it is held. What is not known is said at the end.

## In short

- It is a command-line tool and an HTML page. There is no service, account, or database.
- It sends nothing off the machine. There is no telemetry and no update check.
- It has no runtime dependency beyond Bun. A release binary carries Bun inside.
- A design is treated as hostile input. It cannot run a script or load from the network in the built page.
- The licence is Apache-2.0. The notices of what a binary carries are in [`THIRD-PARTY-NOTICES.md`](../THIRD-PARTY-NOTICES.md).

## Where data goes

| Data | Stays in | Leaves when |
| --- | --- | --- |
| Designs, tokens, example data | the project folder | you share the folder |
| Built pages and pictures | the output folder, `.prototype/` | you share a file; a page holds the design, its findings, and its earlier rounds |
| Comments a reviewer writes | that reviewer's own browser storage, until they clear it, also after a download | the reviewer downloads or copies the round |
| Saved rounds | `rounds/` beside the design | you commit or share them |
| The capture's Chrome profile | the system's temporary folder, private to the user | never; it is removed at the end, or by the next capture after a forced kill |

A comment holds its text, the element it names, and an optional reviewer name (`by`). The viewer never fills in a name. So the personal data a project holds is what people type. To delete it, delete the files, clear the page's data in each reviewer's browser, and, if you committed the rounds, remove them from Git's history.

Three things reach outside the tool's own process. `--open` hands the page to your default browser. `serve` listens on this machine, or on your network with `--lan`. `shots --capture` starts your own Chrome over a private pipe. `PROTOTYPE_OFFLINE=1` stops `serve` from starting, and nothing else.

An AI agent that uses the tool sends what it reads to its own provider. That is the agent's data flow, not the tool's, and your policy for the agent covers it.

## Controls

**No version is released yet.** The bill of materials, the sums, and the attestations come with the first one, and the steps that make them have not run. They cover the release binaries. The plugins and `bun add` install what is on `main`, unless you pin a tag with `#v<version>`. For a controlled rollout, use a release binary or a pinned tag.

| You may be asked for | Here |
| --- | --- |
| Threat model, and each control with its test | [specification](specification.md#safety), [test plan](test-plan.md#controls) |
| Software bill of materials | `sbom.cdx.json` on each release, CycloneDX 1.6 |
| Build provenance | a signed attestation for each binary, the bill, and the sums; check a file with `gh attestation verify` |
| Integrity of a download | `SHA256SUMS` on each release |
| Pinned build | every GitHub Action by its commit, development tools by a lock file, the Linux image by its digest |
| Change control | the full check on macOS, Linux, and Windows for every pull request, every push to main, and before every release. The owner can push past it to main, but not into a release |
| Vulnerability reports | private, by [`SECURITY.md`](../SECURITY.md) |
| Audit trail of a review | rounds and changes as files, with Git's history |
| Data retention and deletion | your own files, each reviewer's browser, and your Git history; nothing is held elsewhere |

## Accessibility

The viewer is built to WCAG 2.2 AA. Its tests hold contrast in both themes, keyboard use, focus, names and roles, 320 px width, and text at 200%. An automated scan of every view is in [status](status.md#accessibility-scan). No person has used it with a screen reader, so this is a design target and test evidence, not a statement of conformance.

The checks of a design name the WCAG criterion each rule answers to. Passing them does not make a design accessible.

## Support

The newest release is supported. A security fix comes as a new version, not as a patch to an old one. The project is kept by one person, so there is no agreed response time.

## What this is not

- **Not all verified.** [What no one has checked](status.md#not-verified) is listed with the test results.
- **No certification.** The tool has no SOC 2, ISO 27001, or VPAT. There is no hosted service for the first two to cover.
- **Not a signed binary.** macOS and Windows may warn. Provenance is signed; the file itself is not.
- **Not a private store.** Every page opened from a file shares one browser storage. For a private review, use `open-prototype serve`.
- **Not safe to open raw.** Never open a design file you did not write in a browser. Build it first. The other limits are in [what is not defended](specification.md#what-is-not-defended).
