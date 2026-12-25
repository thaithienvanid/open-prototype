# Changelog

What changed for a person who uses the tool. How each part behaves is in the [specification](docs/specification.md).

## Unreleased

The first release. The tool, its viewer, and its skill are under Apache-2.0.

### What it does

- **The format.** A design is one ordinary HTML file, format 1, read through attributes that start with `data-proto-`. It composes with five words: `flow`, `use`, `slot`, `list`, and `tokens`. It carries its fonts and images from files of the project, and takes its values from the project's `DESIGN.md`.
- **The checks.** The tool has 79 rules in 13 families, and 9 outcomes of a command. Each finding says what to do, with its rule, and its file and line when it has them. A design that could run, load, or navigate gets no page.
- **The page.** `open-prototype build` writes one file with the viewer and the design. Prototype, Board, and System show it in eight device frames, in light and dark, at 200% text, and right to left. Compare puts a picture of the built interface beside it. The page counts the views a person has seen.
- **Reviews.** A comment is pinned to an element and saved as a file beside the design. The next round names the comments each change answers. Nothing is cut in silence, and a saved round is never written over.
- **Pictures.** `open-prototype shots` lists the views a change needs and can take them with Chrome.
- **Thirteen commands.** Every one but `serve` can print JSON in one shape, and the exit code says what to do next.
- **The skill.** One skill for Claude Code, Antigravity, Codex, Muse Code, and OpenCode. A second agent reviews first, and a person decides.
- **The showcase.** `showcase/` holds a storefront and a console for one made-up shop, in one design system.
- **Where it runs.** Bun 1.5.0 or newer, on macOS, Linux, and Windows, or a release's single file with no Bun.
- **For a review of the tool itself.** Each release carries a bill of materials, the notices, checksums, and signed build provenance. [Trust and compliance](docs/trust.md) is one page of data flows and controls.

### Known limits

- The checks draw nothing, so contrast, target size, reflow, and focus need a look.
- The viewer is tested in Chrome only, and no person has used it with a screen reader.
- The binaries are not signed by Apple or Microsoft.
- [Status](docs/status.md) lists everything no one has verified, and the specification [what is not defended](docs/specification.md#what-is-not-defended).
