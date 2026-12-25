# Decisions

Each entry says what was decided, why, and what would change it. A decision that changes gets a new line here in the same commit as the code.

## Product

**A design is plain HTML, with no real components.** It works with any framework, runs nothing, and an agent writes it fast. Changes if: teams report that the drawn and the built interface drift apart in ways Compare and `open-prototype stories` do not catch.

**Reviews are files in the repository.** Many reviewers share rounds by committing `rounds/`, with its history. There is no server to run, secure, or pay for. Changes if: people report the download as the friction.

**No recorded approval.** A person's yes belongs where the team already decides, such as a pull request. The tool records which comments each change answered.

**Windows is claimed as macOS and Linux are.** The full check runs on all three for every pull request and every push to main, and a failure on any one stops a release. The tool claims a system only where its check passes.

**`shots`, `screens`, `components`, and `project` print JSON with or without the flag.** They are lists for a program first. A second, prose form would be a second thing to keep right.

## Format and checks

**An allow-list, not a block-list.** Markup the reader does not know is refused, so a new browser feature is closed until someone opens it.

**No contrast check from the file.** A file does not show what is drawn on what. A wrong contrast finding teaches people to ignore findings.

**Some accessibility rules take another level than their criterion's.** `accessibility.flash` is a note, because a file shows how often a value changes and not how large the flash is. `accessibility.motion-reduce` is a problem, because the file shows for sure that a motion has no answer, and one rule fixes it.

**The CSS reader works by braces, not by a tokenizer.** No finding has needed more. Four small patterns still read CSS outside it, for speed. Changes if: one of them gives a wrong finding.

**`</template` is counted in two places,** the walk and the page. One could be derived from the other. Both stay, because each is a control that holds alone.

## Design of the tool

**Bun, and no runtime dependency.** Bun runs TypeScript as written, compiles one binary, and parses YAML. Nothing to audit but Bun itself. Changes if: people report Bun as the reason they cannot use the tool; the way out is one file built for Node.

**The lowest Bun is the one tested.** The floor is 1.5.0, the version every check runs with. A lower floor would be a claim nobody holds.

**`node:http` for the server, not Bun's own.** Bun cleans some paths before a handler sees them, which would change which requests are refused.

**A write is whole, but not forced to the disk.** A full disk or a killed process never leaves half a file. A power cut can still lose the last save. A round is also in the browser until the reviewer clears it.

**The viewer follows Aurora's colours, without its glow, on an untinted artboard.** The viewer took Aurora's light and dark palettes and one accent. A review judges a design's colours, so the surface a design stands on has no hue, and nothing beside it shines. A test holds the artboard to no tint.

**The showcase is apart from the shipped example.** `open-prototype example` writes a small design that teaches the format. `showcase/` is a full commerce platform that shows how far the format goes, and is not in the package.

**The guide and the reference come from the code.** A document that copies a list goes stale. A test fails when a generated part does.

## Repository

**Eight short documents, each with one job.** They replaced three long ones, 60,000 words, that only their authors read. What the code or a test already says is not said again.

**Dependabot leaves `@types/bun` alone.** Its version must match the Bun the checks run with, so a person raises both, by the [procedure](procedures.md#raise-the-version-of-bun).
