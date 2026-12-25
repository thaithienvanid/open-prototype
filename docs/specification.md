# Specification

What open-prototype promises, exactly. Each promise names the test that fails when it breaks. Why it exists is in [product](product.md), how it is built in [architecture](architecture.md).

The code owns its own lists: the vocabulary, the rules, the commands and flags, the settings, and the exit codes. They are in the [reference](reference.md), which the code writes. The parts of this page between `generated` marks are written by `bun tools/generated.ts`. Never edit one by hand.

## The promises

| # | Promise | Held by |
| --- | --- | --- |
| 1 | **A design cannot act.** Markup that could run, load, or navigate gets no page. | `tests/attacks.test.ts` |
| 2 | **A built page is sealed.** Its policy names one script by its hash and loads nothing; each frame runs no script; a design cannot reach the viewer. | `tests/page.test.ts`, `tests/browser.test.ts` |
| 3 | **The page shows what it names.** What the viewer does not show is not in the frame, and no style of a design can show it. | `tests/viewer/boundary.test.ts` |
| 4 | **A design file is never changed.** No command writes into one, or into a flow or a block of it. | `tests/product.test.ts` |
| 5 | **A write lands whole or not at all,** and never over a design, a design document, or a saved round of yours. `.prototype/` is the tool's own: `open-prototype example` writes its sample there again, over your edits of it. | `tests/errors.test.ts`, `tests/rounds.test.ts` |
| 6 | **The tool stays inside the project.** Every path is below its root, through no link, but for the comments file you hand to `save-comments` and the capture's throwaway profile. | `tests/paths.test.ts` |
| 7 | **Nothing leaves the machine.** Only `serve` listens, and only when you run it. The page and the capture's Chrome are watched in tests; that `build` and `check` open no connection is held by reading the code. | `tests/server.test.ts`, `tests/browser.test.ts`, `tests/product.test.ts` |
| 8 | **A comment is kept whole or refused with a reason.** Nothing is cut in silence. | `tests/rounds.test.ts` |
| 9 | **Every finding has a rule id and a next step,** and names its file and its line when it has them, and a fault of the tool never reads as a fault of the design. | `tests/stages.test.ts`, `tests/errors.test.ts` |
| 10 | **The same input gives the same output.** Reading, checking, and building name no clock, chance, or environment. | `tests/layers.test.ts` |
| 11 | **Every command that ends takes `--json`** and prints one object in one shape, with an exit code that says what to do next. | `tests/commands.test.ts` |
| 12 | **The cost of a read grows with the text, not with its square,** and every file from outside has a limit. | `tests/reader.test.ts` |

## Words

| Word | Meaning |
| --- | --- |
| Design | what a designer writes: one HTML file, with the flows and blocks it includes |
| Screen | one place of the design a person can be |
| State | one condition of a screen; a direct child of it |
| View | one state on one platform in one theme; the one thing a review counts |
| Flow | a group of screens in its own file |
| Block | a piece of markup in its own file, used by name |
| Design document | the project's `DESIGN.md`: tokens in YAML, then prose |
| Finding | one thing a check found: a problem, or a note |
| Page | the one HTML file the tool builds: the viewer with a design filled in |
| Round | one pass of review: a file of comments, and later a file of the changes that answer them |

## The format

A design is one HTML document. Every name the tool gives a meaning to starts with `data-proto-`; [the reference](reference.md#the-vocabulary) lists them all, and `open-prototype guide` prints each with an example. Nothing else decides what a design is. An unknown `data-proto-` name is `structure.vocabulary`, with the nearest real name.

### A small complete example

Two screens, three states, a list that opens a detail screen, a title, and a back control.

```html
<!doctype html>
<html lang="en" data-proto-format="1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="platforms" content="web ios">
<meta name="themes" content="light dark">
<title>Library loans</title>
<style data-proto-tokens>
:root { color-scheme: light dark; --space: 1rem; --target: 2.75rem; --surface: light-dark(#fafafb, #111317); --text: light-dark(#1c1e21, #dfe2e6); --edge: light-dark(#858b94, #6b717a); }
</style>
<style>
body { margin: 0; padding: var(--space); font: 1rem/1.5 system-ui, sans-serif; background: var(--surface); color: var(--text); }
button { font: inherit; min-height: var(--target); padding: 0 var(--space); border: 1px solid var(--edge); background: transparent; color: inherit; }
[hidden] { display: none !important; }
</style>
</head>
<body>
<button type="button" data-proto-back data-testid="app-back" hidden><span data-proto-slot="back-label" data-proto-text="back"></span></button>
<main><h1 data-proto-slot="title"></h1>
<section data-proto-screen="loans" data-proto-title="Your loans" data-proto-initial="ready">
  <div data-proto-state="ready" data-testid="loans-ready">
    <ul data-proto-list="loans"><template data-proto-item><li><button type="button" data-proto-go="loan" data-testid="loans-open" data-proto-field="title"></button></li></template></ul>
  </div>
  <div data-proto-state="empty" data-testid="loans-empty">
    <p data-proto-text="empty"></p>
  </div>
</section>
<section data-proto-screen="loan" data-proto-title="Loan" data-proto-parent="loans" data-proto-source="loans">
  <div data-proto-state="ready" data-testid="loan-ready">
    <h2 data-proto-field="title"></h2>
    <p data-proto-field="due"></p>
  </div>
</section></main>
<script type="application/json" data-proto-fixtures>
{ "product": "Library loans", "back": "Back", "empty": "You have no book on loan.",
  "loans": [{ "title": "The Dispossessed", "due": "Due back on 4 December" }, { "title": "Solaris", "due": "Due back on 11 December" }] }
</script>
</body>
</html>
```

Saved as `design/loans.html`, `open-prototype check design/loans.html` prints `ok: 2 screens, 3 states, 5 test ids`, and `open-prototype build design/loans.html` writes `.prototype/views/design/loans.html`.

### What a document may hold

The reader is an allow-list by place. [The reference](reference.md#the-allow-list) has the elements and attributes. Anything else is `unsafe.markup`, and the design gets no page.

- **Head:** `<title>`, `<style>`, and `<meta>`: `charset`, five names, or a policy of the designer's own, which the tool ignores.
- **Body:** ordinary flow elements, SVG drawing, and `<style>` directly in `<body>`. No `<form>`, no script, no event handler.
- **One script:** the example data, `<script type="application/json" data-proto-fixtures>`.
- **One template:** a list's item.
- **Links:** `#name`, or `https://` on `<a>`. A link to another view is `data-proto-go`, never `#screen/state`, which is `structure.view-link`.
- **Images:** a `data:image` URI, or a file named in the example data through `data-proto-image`.
- **Fonts:** a file in the project, named by an `@font-face`. A font from the network is `integrity.load`.

Markup a browser would nest otherwise than it reads, such as text directly in a `<table>`, is `structure.nesting`.

### Screens, states, and views

- A screen is a `<section>` with `data-proto-screen`; its id is unique, even with case ignored. A state is its direct child with `data-proto-state`.
- A screen opens in the state `data-proto-initial` names, else in its first.
- What stands in a screen but in no state shows with every state. What stands in no screen shows with every screen.
- A dialog or a sheet is a state, so it can be linked, captured, and commented on. `data-proto-panel` is for a small disclosure that needs no view.
- Every screen is reached from the first by `data-proto-go`, or it is `integrity.unreached`.
- A design declares its platforms and themes in two `<meta>` lines. With neither, it is `web` and `light`.

### Example data

A design holds one JSON object of example data, read strictly: a key written twice, `NaN`, or `Infinity` is refused at its own line.

- `data-proto-text` names a key from the top of the data, wherever it stands.
- `data-proto-field` names a key of the current entry: the one a list's item draws, or the one a screen with `data-proto-source` shows.
- A key the data lacks, or one that holds a list, an object, or null, is `integrity.fixture-key`.

### Composition

There are five words, the five ways to compose. The guide prints each form.

| Word | Does |
| --- | --- |
| `flow` | `<div data-proto-flow="shop">` takes the screens of `flows/shop.html`. Its screen `cart` becomes `shop:cart`. A link the flow does not hold is looked up in the main file. |
| `use` | `data-proto-use="card"` puts `blocks/card.html` in place. The block has one root element. `{{name}}` takes the text of `data-proto-arg-name`, never markup. |
| `slot` | `title` takes the shown screen's title and the focus of a new screen; `back-label` takes the words of the back control. At most one of each shows at once, or it is `structure.slot`. |
| `list` | `data-proto-list` draws its one `<template data-proto-item>` for each entry. `data-proto-limit` takes a whole number from 1. A list inside an item is `structure.list`. |
| `tokens` | `<style data-proto-tokens>` is the one place a raw colour or shadow may stand. Elsewhere it is `paint.raw-color` or `paint.depth`. |

A fault in a block names the block's own file and line, and where it is used. A missing block, an unfilled `{{name}}`, or a cycle stops the page. An argument no block reads is the note `compose.unused-arg`.

**The design document comes first.** Each token of `DESIGN.md` becomes a custom property, such as `--color-surface`, and a colour given for light and dark becomes one role that follows the theme. Then come the project's token files, then the design's own tokens. Setting a document's token to another value is `system.override`.

**The navigation marks itself.** In each `<nav>`, the link to the shown screen takes `aria-current="page"`, and a link to a screen above it takes `data-proto-section`, so one style rule shows where a person is.

### The versions

| Constant | Versions | Rises when |
| --- | --- | --- |
| `FORMAT` | what a designer writes | a design must change to stay valid |
| `OUTPUT_VERSION` | the JSON the tool prints, and the page's settings block | a key is renamed, removed, or retyped |
| `ROUND_VERSION` | the round files a project keeps | a stored round must change to stay valid |

All three are 1, in `src/format.ts`. A file of a newer version is refused with "update the tool".

## The checks

A rule has an id, `<family>.<rule>`; a level, `problem` or `note`; whether it stops the page; one line of what it means; and the WCAG criteria it answers to. [The reference lists the rules](reference.md#rules).

- A problem makes the exit code 1. A note never does.
- Only a finding whose rule says so stops the page. `build` then removes the page an earlier build wrote.
- `check` prints every finding that stops the page. Up to 200 in all, it adds problems, then notes. The last line says how many it cut.
- A project turns a rule off with `"rules": {"<id>": "off"}` in `prototype.config.json`. A rule that stops the page cannot be turned off.
- The checks read files and draw nothing. They do not see contrast, target size, reflow, or focus.

## The page

A built page is one HTML file that opens from the disk. The tool fills the viewer in a fixed order: the text slots, the data blocks, the policy, and last the design, inside a `<template>`, so a design can never move the page's own parts.

The tool and the viewer meet only here. `schemas/page-config.schema.json` is the exact shape, `src/contract.ts` its type in both programs, and `tests/stages.test.ts` holds a built page to it.

### The slots

| Slot | Filled with |
| --- | --- |
| `{{title}}` | The page's title: the design's `<title>`. HTML-escaped. |
| `{{subtitle}}` | The design's path. HTML-escaped. |
| `{{written_by}}` | One line inside an HTML comment that names the command that wrote the page. `--` is written `- -`. |
| `{{system}}` | `assets/viewer.css`. It may hold no `</style`. |
| `<meta http-equiv="Content-Security-Policy">` | The page's policy: the hash of the viewer's one script, and the hash of each style block of the viewer and of the design. |
| `<template id="product">` | The design: its tokens first, then its styles and its body, with every flow, block, image, and font in place. |

### The data blocks

Each is `<script type="application/json" id="...">`, with `<`, `>`, and `&` escaped, so no value can close it.

| Block | Holds |
| --- | --- |
| `fixtures` | the example data, with each image read in as a `data:image` URI |
| `page-config` | the one settings block, below |

| Field | Value |
| --- | --- |
| `schema_version` | `"1"`, the version of this block's shape. |
| `design_id` | 16 to 64 hex characters: a hash of the project folder's name and the design's path. The viewer keeps comments under `prototype-comments:<design_id>:round-<N>`. |
| `design` | The design's path inside the project, such as `design/app.html`. |
| `product` | The product's name for the header: one line of 1 to 60 characters. |
| `work_item` | The work item the design names, or `""`: 1 to 64 characters, no space, no control character. |
| `platforms` | The platforms the design declares, in its order, from `web`, `ios`, `android`, `desktop`. Default: `["web"]`. |
| `themes` | The product themes the design declares, in its order, from `light`, `dark`. Default: `["light"]`. |
| `html` | The design's own `<html>` attributes, `lang` and `dir` among them, less every `data-proto-` name: a frame's root takes them. |
| `body` | The design's own `<body>` attributes, less every `data-proto-` name: a frame's body takes them. |
| `tokens` | The tokens the build placed, each `{file, css}`, for the System view: the design document's generated block first, when the project has one, then each token file. |
| `design_md` | The design document, or `null`: `{file, version, tokens, components, sections}`. Each token is `{path, name, line, light, dark}`, with every reference followed. |
| `frames` | The device frames, each `{id, name, platform, width, height, safe_area: {top, bottom}}`, in menu order. The first frame of each platform is that platform's default. |
| `flows` | The design's flows, each `{id, title}`, in included order; `[]` when the design includes no flow. |
| `rounds` | The earlier rounds, oldest first, each `{round, items}`. An item is `{id, screen, state, testid, index, comment, type, by, done, shown_theme}`, and `answered_by: {round, summary}` once a later change answers it. `index` counts the visible elements that share the test id, from 0. |
| `next_round` | The round a review opens in: one more than the highest that has a `comments.json`, readable or not, or 1. |
| `rounds_path` | The folder of this design's rounds. |
| `findings` | Each `{rule, level, file, line, message}`. `file` and `line` are null when the finding has no place. |
| `limits` | `{comment_characters: 2000, comments_in_a_round: 200, rounds_shown: 20, characters_in_all_rounds: 200000}`. The viewer counts against the first two and disables Save over them; nothing is cut in silence. |

### What the viewer reads and sets

It reads, each behind the prefix: `screen`, `title`, `parent`, `initial`, `state`, `source`, `text`, `image`, `list`, `item`, `field`, `limit`, `go`, `back`, `toggle`, `panel`, `component`, `variant`, `slot`, and `data-testid`.

It sets, inside a frame only: `platform`, `theme`, `pick`, `highlight`, `comment`, `commenting`, and `section`, and the ordinary `hidden` on a panel and the back control, `aria-current`, `aria-expanded`, the back control's `aria-label`, and two custom properties for a phone's system bars. A design never writes a name the tool sets: that is `structure.tool-name`.

The build turns the address of each link that leaves the page into `about:blank` and keeps the original as text in `data-proto-href`, which the viewer says aloud.

A view's link is `#<screen>/<state>?theme=dark&frame=ios`. `viewLink` in `src/contract.ts` writes every one. The page says it is ready with `data-ready="true"`, which the capture waits for.

### Where a page goes

A page is written at its design's own path: `design/a.html` becomes `.prototype/views/design/a.html`. The example's page is under `views/.example/`, where no page of yours can be. An output folder the tool makes gets an ignore file, so Git skips it. A folder of your own gets none.

## Review rounds

```text
<design folder>/rounds/<design name>/<N>/comments.json    a round's comments
<design folder>/rounds/<design name>/<N>/changes.json     what round N changed, and the comments it answers
```

`N` is a whole number from 1 to 9999. The shapes are `schemas/round-comments.schema.json` and `schemas/round-changes.schema.json`, each with an example.

1. A reviewer pins a comment to an element. The page keeps it in the browser.
2. The viewer exports the round. Each comment's id is `r<round>-<n>`.
3. `open-prototype save-comments` saves it as the next round, whole, or refuses and says why.
4. The designer changes the design and writes the next round's `changes.json`, which names the comments each change answers.
5. The next build shows each earlier comment as Answered, with that summary, or Open.

A saved round is closed. The page opens in the round after the last one saved. The save and the build check a round by the same rules, in `src/checks/rounds.ts`. An open comment that names a screen the design no longer has is the note `rounds.view`.

Comments not yet saved live in the browser's storage, under the design's id: a hash of the project folder's name and the design's path. Two projects whose folders and designs share both names share that record. A stored comment that does not read whole is left out, and the page says how many.

## The limits

<!-- generated:limits, by tools/generated.ts: never edit by hand -->
| Limit | Value | Bounds | Owner |
| --- | --- | --- | --- |
| `depth` | 400 | levels of nested elements; a deeper design is not read | `READ_LIMITS` in `src/format.ts` |
| `uses` | 5,000 | blocks one flow, or one design, may place | `READ_LIMITS` in `src/format.ts` |
| `expansion` | 2,000,000 | characters the blocks may add to a whole design | `READ_LIMITS` in `src/format.ts` |
| `followed_value` | 65,536 | characters a custom property's value may reach with each `var()` in it followed; a longer one is a `read.var-limit` finding | `READ_LIMITS` in `src/format.ts` |
| `findings` | 200 | findings `check` prints before it says how many more; a finding that stops the page is never cut, and problems fill it before notes | `READ_LIMITS` in `src/format.ts` |
| `image` | 2,000,000 | bytes of one image a fixtures key names | `READ_LIMITS` in `src/format.ts` |
| `images` | 20,000,000 | bytes of all the images of one page | `READ_LIMITS` in `src/format.ts` |
| `font` | 2,000,000 | bytes of one font file an `@font-face` names; a larger one is an `integrity.font` finding, and the page carries none of it | `READ_LIMITS` in `src/format.ts` |
| `fonts` | 10,000,000 | bytes of all the font files of one page | `READ_LIMITS` in `src/format.ts` |
| `round_file` | 1,000,000 | bytes of a round file, or of the comments the save reads | `READ_LIMITS` in `src/format.ts` |
| `tokens_file` | 1,000,000 | bytes of a tokens file | `READ_LIMITS` in `src/format.ts` |
| `design_md` | 1,000,000 | bytes of the project's design document; a larger one is not read | `READ_LIMITS` in `src/format.ts` |
| `design_file` | 10,000,000 | bytes of one file of a design: the design, a flow, or a block; a larger one is not read | `READ_LIMITS` in `src/format.ts` |
| `story_index` | 20,000,000 | bytes of Storybook's index; a larger one is a refused request | `READ_LIMITS` in `src/format.ts` |
| `picture_height` | 16,384 | pixels a captured picture runs below its frame's top; a taller view is pictured to here, with a `device.picture-height` note | `READ_LIMITS` in `src/format.ts` |
| `comment_characters` | 2,000 | characters of one comment, counted in code points | `limits` in `schemas/round-comments.schema.json` |
| `comments_in_a_round` | 200 | comments in one round | `limits` in `schemas/round-comments.schema.json` |
| `rounds_shown` | 20 | earlier rounds a page shows, newest first | `limits` in `schemas/round-comments.schema.json` |
| `characters_in_all_rounds` | 200,000 | characters of all the rounds a page shows; the newest round shows whole, past it | `limits` in `schemas/round-comments.schema.json` |
| `changes_in_a_round` | 500 | changes in one round's changes file | `maxItems` of `changes` in `schemas/round-changes.schema.json` |
<!-- /generated:limits -->

## The commands

<!-- generated:commands, by tools/generated.ts: never edit by hand -->
| Command | Usage | Its own keys with `--json` |
| --- | --- | --- |
| `check` | `open-prototype check <file> [--json]` | `counts` |
| `build` | `open-prototype build <file> [--open] [--json]` | `page` |
| `screens` | `open-prototype screens <file> [--json]` | `screens` |
| `components` | `open-prototype components <file> [--json]` | `components` |
| `shots` | `open-prototype shots <file> [--capture] [--changed-component NAME]... [--changed-screen ID]... [--frames IDS]... [--out DIR] [--json]` | `shots`, `captured` |
| `stories` | `open-prototype stories <index.json> <file> [--json]` | `stories`, `missing` |
| `serve` | `open-prototype serve <file> [--lan] [--port PORT]` | prints no JSON |
| `project` | `open-prototype project [--json]` | `design_md`, `design_md_elsewhere`, `tokens`, `story_index` |
| `new-design` | `open-prototype new-design <file> [--title TITLE] [--json]` | `written` |
| `new-design-md` | `open-prototype new-design-md [--name NAME] [--json]` | `written` |
| `save-comments` | `open-prototype save-comments <source> <file> [--round N] [--json]` | `saved` |
| `example` | `open-prototype example [--open] [--json]` | `written`, `page` |
| `guide` | `open-prototype guide [--reference] [--json]` | `format`, `prefix`, `vocabulary`, `slots`, `head`, `platforms`, `themes`, `suggested_states`, `blocks_folder`, `flows_folder`, `token_names`, `reference` |
<!-- /generated:commands -->

A flag may stand anywhere on the line and is never shortened. [The reference](reference.md#commands) says what each one means, and [lists the settings](reference.md#settings).

**Output.** A finding is one line: `<level>: <file>:<line>: <message> [<rule id>]`. With `--json`, a command prints one envelope: `schema_version`, `ok`, `target`, `findings`, then its own keys, which are null when a finding stopped it. `schemas/output.schema.json` holds every shape. `open-prototype serve` runs until it is stopped, so it takes no `--json`.

**[Exit codes](reference.md#exit-codes).** 0 done, 1 the design has a problem, 2 the request was refused, 3 the tool failed. A refusal is one line that names the path from the project's top and the next step, never the machine's full path.

## The server

`open-prototype serve` shows one design's page until a signal stops it.

- It listens on `127.0.0.1`. With `--lan` it listens on every interface, and every path starts with a random token.
- It answers only `/`, only `GET` and `HEAD`, and only a request whose `Host` is its own address. A request from another site gets 403. It shares no file and writes nothing.
- With no `--port` it takes the first free port from 8765 to 8784, so a design keeps its address, and the browser its comments, from run to run.
- A page that cannot be built is a 500 with one short line. The reason goes to the terminal only.

## The capture

`open-prototype shots` lists the views to picture. With `--capture` it takes them with headless Chrome or Chromium.

- **What.** For a whole design or `--changed-screen`: every state, at each frame, in each theme, then text at 200% at the narrowest frame, and right to left. For `--changed-component`: each screen it shows on, then each variant.
- **Names.** `<screen>.<state>.<frame>.<theme>.png`, with `.text-200`, `.rtl`, or `.<component>.<variant>` before the end. A flow's `items:list` is written `items+list`. No two views share a name.
- **Size.** A view is pictured whole, up to 16,384 px; a taller one is cut there with a `device.picture-height` note.
- **Chrome.** It runs over a private pipe with no port open, in its own sandbox, so never as root, with its own network use turned off. Its profile is removed at the end, and on a stop signal. After a forced kill, the next capture removes it.

### The frames

<!-- generated:frames, by tools/generated.ts: never edit by hand -->
| Id | Name | Platform | Size, CSS px | System bars, CSS px |
| --- | --- | --- | --- | --- |
| `ios` | iPhone | ios | 390 by 844 | 47 top, 34 bottom |
| `android` | Android | android | 412 by 915 | 52 top, 24 bottom |
| `320` | Web | web | 320 by 568 | none |
| `768` | Web | web | 768 by 1024 | none |
| `1024` | Web | web | 1024 by 768 | none |
| `1440` | Web | web | 1440 by 900 | none |
| `desktop` | Desktop app | desktop | 1280 by 800 | none |
| `desktop-1440` | Desktop app | desktop | 1440 by 900 | none |

Frames a full pass of shots takes, for each declared platform: web: `320`, `1024`; ios: `ios`; android: `android`; desktop: `desktop`.
<!-- /generated:frames -->

## Safety

### The threat model

**Protected:** the person's machine, their files, their privacy, and the truth of a review.

**Hostile:** a design and everything beside it, such as its flows, blocks, tokens, example data, images, and fonts; `DESIGN.md`; a round file; Storybook's index; every path; every request the server gets; and any other program that could reach a browser the tool starts.

**Trusted:** the person who runs it, the project's settings file, Bun, and Chrome.

Three layers guard a page, and each holds alone. The **reader** refuses what could act. The **policy** starts from `default-src 'none'` and names each script and style block by its hash. The **sandbox** gives each frame `allow-same-origin` and no `allow-scripts`. Beside them, the page refuses any design whose markup could end its `<template>`. Each control and its test are in the [test plan](test-plan.md#controls).

### What is not defended

1. **A design file opened directly in a browser.** It has no policy of its own, so its scripts run. Never open a design file you did not write. Build it.
2. **What a design draws in its own frame.** It can draw a false message there. It cannot reach the viewer's controls.
3. **A font file's tables.** The tool checks a font's type and size. Chrome's own sanitizer reads the rest.
4. **A page forced past the reader.** Chrome connects to the address of a frame its policy blocks. The host learns that the page is open. No design the reader accepts holds a frame.
5. **Comments in a page opened as a file.** Any other local page can read that browser storage. Use `open-prototype serve` for a private review.
6. **The network under `serve --lan`.** It is plain HTTP. Anyone who can watch it reads the page and the token.
7. **A capture killed by force** leaves its profile, private to the user, until the next capture removes it.
8. **Other programs of the same user** can read the project, and can win a race between a file's check and its read.
9. **The settings file.** It is trusted, and it can turn off any rule that does not stop the page.
10. **A power cut** can lose the last save. A full disk cannot leave half a file.
11. **A lie in real words.** No rule tells a true sentence from a false one. A reviewer does.
12. **An attack no one has listed.** The attack table proves that each listed form is refused, and no more.
