# Test plan

What proves each promise, how to run it, and what no test proves. Results and dates are in [status](status.md).

## Run it

| Command | Runs | Takes |
| --- | --- | --- |
| `bun test` | everything but the tests that start Chrome | a few seconds |
| `PROTOTYPE_BROWSER_TESTS=1 bun test tests/viewer` | the viewer in Chrome | about a minute |
| `bun run check` | lint, types, the viewer's drift, every test with Chrome, and the compiled binary | a few minutes |
| `sh tools/check-linux.sh` | the same check in a Linux container | longer; needs Podman or Docker |

`bun run check` needs `bun install` first and fails when it finds no Chrome. GitHub runs it on macOS, Linux, and Windows for every pull request and every push to main, and again on a release's tag before anything is built.

`PROTOTYPE_BROWSER_TESTS=1 bun test --shard=1/4` runs a quarter of the files, so four machines or processes can share a run. Give each its own copy of the repository.

## The rules

1. **A control is proved by taking it out.** Remove it, see its test fail, put it back, and say so in the commit.
2. **A recorded result changes only on purpose,** and the commit lists each one. The records are `tests/recorded.json`, `tests/golden/`, and `tests/viewer/walk.recorded.json`.
3. **No test is skipped, loosened, or deleted to turn a run green.**
4. **A browser test waits for a condition, not for a time.** Three wait a fixed time, because they watch for something that must not happen.
5. **A test of cost holds a ceiling, not a time.** It runs in a process of its own that is stopped at the ceiling. The viewer's hold a ratio.
6. **A test names the fact, not the sentence,** so words can improve.

## Controls

| Control | Where | Test |
| --- | --- | --- |
| An allow-list by place, over a tokenizer and open elements that read as a browser does | `src/design/allow.ts`, `src/design/read.ts`, `src/html/tokenizer.ts` | `tests/attacks.test.ts`, `tests/checks.test.ts` |
| A block's argument is text, never markup; blocks are limited in number and size, and a cycle stops | `src/design/blocks.ts` | `tests/controls.test.ts`, `tests/stages.test.ts` |
| A tokens file is in the project, within its limit, and holds nothing that ends its style block | `src/design/files.ts`, `src/design/load.ts` | `tests/controls.test.ts` |
| An image or a font is in the project, through no link, within its limit, and of a known type | `src/checks/images.ts`, `src/checks/fonts.ts` | `tests/controls.test.ts`, `tests/fonts.test.ts` |
| No value of `DESIGN.md` reaches the page as written; its YAML walk has a limit | `src/design/designmd.ts`, `src/design/system.ts` | `tests/controls.test.ts`, `tests/system.test.ts` |
| The cost of a read grows with the text | `src/html/tokenizer.ts`, `src/css/sheet.ts`, `src/text.ts` | `tests/reader.test.ts`, `tests/commands.test.ts` |
| A finding that stops the page removes the old page, is never cut, and cannot be turned off | `src/finding.ts`, `src/checks/rules.ts` | `tests/stages.test.ts`, `tests/product.test.ts` |
| The page's policy names one script and each style block by hash, and loads nothing | `viewer/viewer.html`, `src/page.ts` | `tests/page.test.ts`, `tests/browser.test.ts` |
| Every frame is sandboxed with no script | `viewer/views/` | `tests/viewer/layers.test.ts`, `tests/browser.test.ts` |
| A design never leaves the page's template | `src/page.ts`, `src/design/read.ts` | `tests/attacks.test.ts`, `tests/browser.test.ts` |
| Example data never reaches the HTML parser, and a title is escaped | `src/page.ts` | `tests/page.test.ts` |
| A page holds no live address to another machine, and a link never navigates | `src/page.ts`, `viewer/views/prototype.ts` | `tests/attacks.test.ts`, `tests/browser.test.ts`, `tests/viewer/review.test.ts` |
| What the viewer does not show is not in the frame, and no live copy of a design is outside one | `viewer/frame.ts`, `viewer/design.ts` | `tests/viewer/boundary.test.ts`, `tests/viewer/plumbing.test.ts` |
| No module of the viewer writes markup | `viewer/dom.ts` | `tests/viewer/layers.test.ts` |
| One path rule for every read, write, and removal: below the root, through no link | `src/fs.ts` | `tests/paths.test.ts`, `tests/commands.test.ts` |
| A write lands whole, on a full disk too, and never over a design, a design document, or a round | `src/fs.ts`, `src/save.ts`, `src/scaffold.ts` | `tests/errors.test.ts`, `tests/rounds.test.ts`, `tests/product.test.ts` |
| JSON is read strictly, and a key such as `__proto__` is data | `src/json.ts` | `tests/reader.test.ts` |
| The save and the build check a round by the same rules | `src/checks/rounds.ts`, `src/save.ts` | `tests/rounds.test.ts` |
| A printed value holds no control character and no direction mark | `src/text.ts`, `src/finding.ts` | `tests/reader.test.ts`, `tests/errors.test.ts` |
| The server answers its own address, one path, two methods, and no other site | `src/server.ts` | `tests/server.test.ts` |
| The capture's Chrome is on a private pipe, in its sandbox, and is stopped, with its profile removed, at the end or on a signal | `src/capture.ts` | `tests/product.test.ts` |
| A fault of the tool never reads as a design problem | `src/cli.ts` | `tests/errors.test.ts` |
| The pure stages read no file, clock, chance, or environment | `src/modules.ts` | `tests/layers.test.ts` |

`AGENTS.md` names the controls no change may weaken. Two things have no revert proof: the flags that turn off Chrome's own network use, since taking them out would send real traffic, and the call that removes stale profiles at a capture's start.

## What each file holds

| File | Holds |
| --- | --- |
| `tests/attacks.test.ts` | each hostile form gets no page and each ordinary form gets one; nesting against Chrome's own |
| `tests/browser.test.ts` | a page forced past the reader runs nothing and loads nothing |
| `tests/cases.test.ts` | every recorded case, against `tests/recorded.json` |
| `tests/checks.test.ts` | most rules, on a design that passes and one that fails; and that every rule is given by some test or recorded case |
| `tests/cli.test.ts` | the command line as an agent uses it, and the shipped example |
| `tests/commands.test.ts` | each command's output against its schema and `tests/golden/` |
| `tests/controls.test.ts` | controls whose removal no other test noticed |
| `tests/docs.test.ts` | these documents and the skill, held to the code |
| `tests/errors.test.ts` | a system that says no is exit 2; a fault is exit 3 |
| `tests/examples.test.ts` | every example the guide, the README, and the reference print works |
| `tests/fonts.test.ts` | font files, carried in the page or refused |
| `tests/layers.test.ts` | the module rows and the five rules |
| `tests/opencode.test.ts` | the OpenCode plugin |
| `tests/page.test.ts` | the page's policy, frames, and order |
| `tests/paths.test.ts` | the one path rule |
| `tests/plugin.test.ts` | the plugin manifests and `bin/open-prototype` |
| `tests/product.test.ts` | starts, rules turned off, large designs, and the capture |
| `tests/projects.test.ts` | the three projects of `tests/projects/`, started as an agent starts them |
| `tests/reader.test.ts` | the tokenizer, the JSON reader, and the cost of a read |
| `tests/rounds.test.ts` | a round trip with nothing cut, and the rules of a round file |
| `tests/sbom.test.ts` | the bill of materials, and one version of Bun everywhere |
| `tests/server.test.ts` | every route, header, and refusal of `serve` |
| `tests/showcase.test.ts` | the two designs of `showcase/`: no finding, and one set of facts |
| `tests/stages.test.ts` | the stages through the public entry, and the reference's drift |
| `tests/system.test.ts` | the design document and the rules over it |
| `tests/viewer/boundary.test.ts` | what is not shown is not in the frame |
| `tests/viewer/build.test.ts` | the shipped viewer is what its sources build |
| `tests/viewer/design-pass.test.ts` | the viewer's look and behaviour, narrow and wide, as numbers |
| `tests/viewer/examples.test.ts` | every screen of the shipped designs, in each theme, narrow and wide; the example's layout |
| `tests/viewer/fill.test.ts` | the filling of a frame, with no browser |
| `tests/viewer/fixes.test.ts` | each visual and interaction rule that once broke |
| `tests/viewer/layers.test.ts` | the modules by kind; one home for words, names, and the sandbox |
| `tests/viewer/modules.test.ts` | the pure modules |
| `tests/viewer/plumbing.test.ts` | a design with nothing of the viewer in it shows as written |
| `tests/viewer/review.test.ts` | a whole review round, as the README gives it |
| `tests/viewer/rings.test.ts` | no focus ring is cut or crosses a neighbour |
| `tests/viewer/system.test.ts` | the System view |
| `tests/viewer/text-size.test.ts` | text at 200% |
| `tests/viewer/toast.test.ts` | the toast, and a full storage that loses no comment |
| `tests/viewer/tokens.test.ts` | contrast in both themes; no colour or size outside the tokens; an untinted artboard |
| `tests/viewer/views.test.ts` | a view is its own file and one row of a table |
| `tests/viewer/walk.test.ts` | a person's steps, by key and by pointer, against a record; the ceilings |

`tests/helpers.ts`, `tests/temp.ts`, and `tests/setup.ts` give each test its own folder and remove it after the last file. `tests/viewer/style-snapshot.ts` is a tool to run by hand: it writes every element's painted style, so two versions can be compared line by line.

## Ceilings

A design of 2,000 screens is the large case.

- It checks and builds within 10 seconds each.
- A key press redraws it in no more than 30 times the time of one of 200, the middle of seven presses.
- Its Board is ready in no more than 10 times the time of one of 200.

Hostile inputs have ceilings too: a line of 6 MB, 80,000 open elements, 200,000 spaces, an alias bomb, and 400 rounds of 200 comments. Each was once slow, or would be with the plain way of writing it.

## What a person must check

No test covers these. Do them before a claim that depends on one.

- The viewer with a screen reader, in Firefox, in Safari, and by touch on a real phone.
- `open-prototype serve --lan` from a second device.
- `--open` on Windows and on a Linux desktop.
- The words of the guide, on someone who has never seen the tool.
- The skill, on a fresh agent: `skills/prototyping/evals/` has the runs.
