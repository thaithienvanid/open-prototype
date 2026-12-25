# Status

What was run, when, on what, and what no one has verified. A number here is a reading on one day, not a promise. The promises are in the [specification](specification.md).

## In short

- No version is released. The first tag will be `v0.1.0`.
- The full check passes on macOS, Linux, and Windows, on GitHub's machines, on 25 December 2026.
- No team has used the tool on real work yet. Everything below is tests, tools, and agents.

## The last full check

25 December 2026, on Linux x64 in a container with 4 processors, Bun 1.5.0 or newer, Chrome 159.

`bun run check` passed every step: lint and format, the types of the tool and the viewer, the built viewer against its source, the tests, and the compiled binary. 1,678 tests passed, 5 were skipped, and none failed. Skipped: four that need the command of Antigravity, Muse Code, or Codex, and one for a disk that ignores case.

## Accessibility scan

25 December 2026, axe-core 4.14.1, WCAG 2.0 to 2.2 A and AA and its best practices, run by hand.

| What was scanned | Views | Found |
| --- | --- | --- |
| The viewer: its three tabs, a comment being written, and the shortcuts, in both themes at 1440 and 390 pixels | 20 | one kind, below |
| The example, every state in both themes at two widths | 128 | nothing |
| The showcase's storefront, the same | 236 | nothing |
| The showcase's console, the same | 376 | nothing |

The one kind is `label-content-name-mismatch`, on the list of screens. Each state's row shows its number key, which its name leaves out because the shortcut list says it. The name still starts with the words a person sees, so it stays.

A scan finds perhaps a third of accessibility faults. No person has used the viewer with a screen reader.

## Reviews by agents

No person outside the project has reviewed it. On 25 December 2026, two fresh agents did, with no word of what to expect.

- **One tried to break it.** It found a save that could be cut short in silence on an almost full disk, and a Chrome that dies at once reported as a fault of the tool. Both are fixed, each with a test. Its attacks on the reader, the paths, the server, and the page did not get through.
- **One used it for the first time,** as a designer and then as a reviewer. Both jobs worked end to end. Of its ten worst troubles, eight are fixed; the Board's small pictures and JSON as the plain output of `open-prototype shots` were left, for the reasons in [decisions](decisions.md) and [architecture](architecture.md#known-weak-points).

CodeQL's `security-extended` queries read the code on 19 November 2026. One finding was fixed. The rest were left: races only another program of the same user can win, and reads in tests. It is not run on a schedule.

## Not verified

- **Real use.** No team has taken a design from this tool to a built interface.
- **People.** No screen reader, no Firefox, no Safari, no touch on a real phone, no phone over `open-prototype serve --lan`.
- **The showcase.** Its main paths were clicked through in Chrome, a purchase and a shipment among them. Not every state was looked at in dark, or right to left. At 320 pixels with text at 200%, some addresses and ids still break across lines.
- **`--open`** on Windows or on a Linux desktop.
- **The release workflow** as it is now. A trial on 19 November 2026 built and ran all five binaries. The steps that sign, attest, and publish have never run.
- **An old processor.** Whether the x64 binaries need AVX2 is not known. No Intel Mac was tried.
- **A disk with no hard links,** such as exFAT. Its path in the code is tested by a forced error only.
- **What `build` and `serve` send.** Their code opens no connection out. Only the capture's Chrome is watched for one.
- **The harnesses** since 19 November 2026. [The install steps](../llms-install.md) say what each one showed that day. OpenCode's plugin on Windows was never run.
