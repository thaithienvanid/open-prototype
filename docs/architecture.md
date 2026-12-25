# Architecture

How the tool is built, for a person or an agent who changes it. What it must keep is in the [specification](specification.md). The steps for common changes are in [CONTRIBUTING](../CONTRIBUTING.md#recipes).

## The shape

```mermaid
flowchart LR
  person([Designer or agent]) --> files[Design, flows, blocks, DESIGN.md, rounds]
  files --> read[Read the disk]
  subgraph pure [Pure: same input, same output]
    load[load] --> check[check]
    load --> page[page]
  end
  read --> load
  check --> cli[Command line]
  page --> cli
  cli --> built[One HTML page]
  built --> reviewer([Reviewer])
  reviewer --> files
  classDef default fill:#7a787433,stroke:#7a7874,stroke-width:1px
  classDef focus fill:#3373ef26,stroke:#3373ef,stroke-width:4px
  classDef human fill:#4d4b47,stroke:#7a7874,stroke-width:2px,color:#fafaf9
  classDef group fill:#7a787414,stroke:#7a7874
  class load,check,page focus
  class person,reviewer human
  class pure group
```

Two programs share one contract. The **tool**, `src/`, runs on Bun and builds a page. The **viewer**, `viewer/`, runs in the browser and shows it. They meet in `src/contract.ts` and `src/format.ts`, which the viewer imports through `viewer/names.ts` alone.

## The stages

| Stage | Where | Does |
| --- | --- | --- |
| `loadProject` | `src/project.ts` | reads the settings and the device table |
| `readFiles` | `src/design/files.ts` | the one stage that reads the disk for a design |
| `projectFacts` | `src/project-facts.ts` | reads what a project holds, with no design |
| `readStoryIndex` | `src/story-index.ts` | reads Storybook's index |
| `load` | `src/design/load.ts` | places flows and blocks, walks the document once, keeps each line's file |
| `check` | `src/checks/rules.ts` | runs every rule |
| `screensOf`, `componentContract`, `shotList` | `src/manifest.ts`, `src/shots.ts` | give the design as data |
| `page` | `src/page.ts` | builds the page's text |
| `writePage`, `saveRound`, `writeExample` | `src/output.ts`, `src/save.ts`, `src/scaffold.ts` | write, each whole or not at all |
| `captureShots`, `serve` | `src/capture.ts`, `src/server.ts` | start Chrome; listen |

The rows run from the disk, through the pure stages from `load` to `page`, to the ones that act on the world. No stage prints or exits. `src/cli.ts` composes them.

`src/index.ts` exports them all, so a script can run any stage. A project that installs the tool imports it as `open-prototype`. It exports:

<!-- generated:entry, by tools/generated.ts: never edit by hand -->
`DEFAULT_PORT`, `EXAMPLE`, `EXAMPLE_FILE`, `EXIT`, `FORMAT`, `OUTPUT_VERSION`, `PROGRAM`, `READ_LIMITS`, `ROUND_LIMITS`, `ROUND_VERSION`, `RULES`, `Refusal`, `SYSTEM_NAMES`, `Unreadable`, `buildCommand`, `captureShots`, `check`, `componentContract`, `countsOf`, `exampleFolder`, `family`, `findingData`, `findingLine`, `guideData`, `guideText`, `levelOf`, `listen`, `load`, `loadProject`, `missingStories`, `newDesign`, `newDesignMd`, `outputFolder`, `page`, `pageConfig`, `pageStops`, `problemsOf`, `projectFacts`, `readFiles`, `readRounds`, `readSource`, `readStoryIndex`, `removePage`, `rulesOff`, `saveRound`, `screensOf`, `serve`, `settingsFor`, `shippedDevices`, `shotFrames`, `shotList`, `storiesOf`, `viewerAssets`, `writeExample`, `writePage`.
<!-- /generated:entry -->

## The layers

Each file of `src/` sits in one row of `src/modules.ts`, which [the reference prints](reference.md#modules), and imports only from above. `tests/layers.test.ts` holds five rules with the TypeScript compiler:

1. A file imports only from rows above it, or from files before it in its own row, by any form of import.
2. A pure stage, and all it runs, names no file, clock, environment, or chance.
3. Only `src/cli.ts` prints or exits.
4. `src/cli.ts` reaches the tool through `src/index.ts`, and helpers through `src/cli/internal.ts`.
5. No code decides by a finding's words. It decides by the rule's id.

## The reader

`walk` in `src/design/read.ts` reads the joined document once and gives every fact the later stages use, each with its line. The parts under it:

- **The tokenizer,** `src/html/tokenizer.ts`, follows the HTML standard for tags, comments, and raw text, and knows SVG and MathML. It builds no tree.
- **The open elements,** in the same file, close as a browser closes them. Where a browser would build another tree, the walk says so as `structure.nesting`. Random texts are compared with Chrome's own tree in `tests/attacks.test.ts`.
- **The allow-list,** `src/design/allow.ts`, decides by place.
- **The CSS reader,** `src/css/sheet.ts`, reads rules, keyframes, and declarations by their braces, outside comments and strings.
- **The design document,** `src/design/designmd.ts` and `src/design/system.ts`. Each value is held to a form before the tool writes it, so none can carry CSS of its own.

Two kinds of error are thrown on purpose: `Refusal`, a request the tool will not do, and `Unreadable`, a file it cannot read. Anything else is a fault of the tool, exit 3.

## The rules

`RULE_ROWS` in `src/finding.ts` is the one table. `RuleId` is derived from it, so a finding whose rule has no row does not compile. Rules that one reading finds together share a pass, in `src/checks/rules.ts`, and each pass runs once.

## The viewer

TypeScript and CSS, no framework. `bun run build:viewer` bundles it into `assets/viewer.html` and `assets/viewer.css`, both committed and not minified, so a person can read what ships.

`viewer/main.ts` holds the one state and one function, `apply`, that draws from it. A module never imports it back: it is handed the context. `tests/viewer/layers.test.ts` holds each module to its kind, every word to `viewer/words.ts`, every format name to `viewer/names.ts`, and every frame to its sandbox.

| Module | Kind | Holds |
| --- | --- | --- |
| `viewer/comments.ts` | pure | a round's comments as data, and the texts a round is exported as |
| `viewer/fill.ts` | pure | a frame filled from the example data |
| `viewer/geometry.ts` | pure | sizes and positions |
| `viewer/keys.ts` | pure | the key table |
| `viewer/link.ts` | pure | the deep link |
| `viewer/names.ts` | pure | every name the viewer reads or sets, and its one door to the tool |
| `viewer/rounds.ts` | pure | which comments of the earlier rounds are still open |
| `viewer/seen.ts` | pure | the places a review looks, and the next view not seen |
| `viewer/tokens.ts` | pure | a design's tokens for the System view, and the value a sample paints in each theme |
| `viewer/words.ts` | pure | every text a person reads, each written once |
| `viewer/context.ts` | page | the state's types, and the actions the page modules may call |
| `viewer/design.ts` | page | the design as the page holds it, in a document with no window |
| `viewer/dom.ts` | page | the viewer's own elements, found by id and typed |
| `viewer/frame.ts` | page | a frame's document: built, filled, and set to one screen in one state |
| `viewer/plumbing.ts` | page | the title slot, found by the format's own name |
| `viewer/store.ts` | page | the browser's storage |
| `viewer/panels/bars.ts` | page | the top bar, the display bar, the dock, the shortcut sheet, the banner, the toast, what is announced |
| `viewer/panels/comments.ts` | page | pick an element, write a comment, export the round |
| `viewer/panels/earlier-rounds.ts` | page | the earlier rounds' comments, each open or answered, below this round's |
| `viewer/panels/inspector.ts` | page | the side panel's two tabs, and Build details |
| `viewer/panels/pins.ts` | page | which element a comment names, and its numbered pin |
| `viewer/panels/rail.ts` | page | the Screens panel, and the views seen |
| `viewer/views/board.ts` | page | the Board: a row for each screen, its states in drawn order |
| `viewer/views/compare.ts` | page | Compare: a screenshot of the built interface beside the frame |
| `viewer/views/prototype.ts` | page | the Prototype: one frame a person clicks through |
| `viewer/views/system.ts` | page | the System view: tokens, and a specimen of each variant |
| `viewer/views/table.ts` | page | the table of views |
| `viewer/main.ts` | main | the state, the one redraw, the keys, and the wiring |

The colours, sizes, and layers are tokens in `viewer/styles/tokens.css`, and `tests/viewer/tokens.test.ts` holds each contrast pair in both themes.

## What ships

`package.json`'s `files` names what a package holds: the folders `src`, `assets`, `schemas`, `skills`, `bin`, and `opencode`, and the notices, `THIRD-PARTY-NOTICES.md`. `src/assets.ts` imports each shipped asset, so a compiled binary carries it. A release builds five binaries, one for each system it names.

One skill, `skills/prototyping/`, serves every harness. Claude Code and Codex read `.claude-plugin/`, Muse Code reads the same, Antigravity reads `.antigravity-plugin/`, and OpenCode loads `opencode/server.ts`. [The install steps](../llms-install.md) give each one's lines.

## The repository's own tools

| Tool | Does |
| --- | --- |
| `tools/check.ts` | `bun run check`: every check, in order |
| `tools/check-linux.sh` | the same check in a Linux container |
| `tools/build-viewer.ts` | `bun run build:viewer`: the viewer's sources into its two shipped files |
| `tools/generated.ts` | the parts of these documents the code owns |
| `tools/sbom.ts` | the bill of materials of a release |

## Known weak points

| Where | What | Fix it when |
| --- | --- | --- |
| `src/css/` | four small patterns read CSS outside the one reader | one gives a wrong finding |
| `src/design/flows.ts` | a finding's column can be off by a few characters on a line that holds both a flow's link and a block | someone reports it |
| `src/checks/accessibility.ts` | reduced motion is matched by the selector's text | a false alarm in use |
| `src/design/read.ts` | content after `</body>` is not held to Chrome's reading | a design does it |
| The Board | its pictures are small on a wide web frame; Fit stops at 75% | reviewers say they cannot read it |
