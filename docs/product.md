# Product

What open-prototype is for, who uses it, what it leaves out, and how we know it works. What it promises, exactly, is in the [specification](specification.md).

## The problem

A team that builds an interface needs one thing every role can point at before code exists. A picture shows one state on one device. A coded prototype brings its own stack and its own bugs. So a state nobody drew becomes a state the developer invents, and "the button on the second screen" is a comment nobody finds again.

open-prototype answers with a design that is markup and example data only. It checks the design, shows every state in one page, keeps the review as files beside it, and gives the developer the design as data.

## The people

| Person | Does | Needs |
| --- | --- | --- |
| Designer, or an AI agent that designs | writes the design, runs the check, answers comments | messages with a file, a line, and a next step; JSON and exit codes for the agent |
| Reviewer | opens the page, sees every view, comments | a page that opens from a file and counts what is left to see |
| Developer | builds the real interface | the screens, components, and test ids as data, and pictures to match |
| Security or compliance reviewer | decides whether a team may use the tool | one page of data flows, controls, and limits: [trust](trust.md) |

## The jobs

**Start.** Begin from a starter that already passes the check, in the project's own design system when it has a `DESIGN.md`.

**Draw.** Write each screen as a `<section>` and each state as its child. Numbers, names, dates, and list rows come from one block of example data; the interface's own words, such as a button's label, may stand in the markup.

**Compose.** Split a large design as `flow -> screen -> block`, and change a block once for every place that uses it.

**Check.** Find a broken link, an unnamed control, a raw colour, or filler text before a reviewer does.

**Look.** Build one page. Prototype is for clicking through, Board shows every state at once, System shows the tokens and components.

**Capture.** Take a picture of each view a change touches, each with a fixed name.

**Review.** Pin a comment to an element, save the round beside the design, and answer it by its id. No comment is lost between rounds.

**Build against it.** Read the design as data, check Storybook's stories against it, and put a screenshot of the built interface beside the frame.

## The principles

1. **A design holds only the designer's content.** The tool reads it through one prefix, `data-proto-`, adds everything else when it builds, and never writes into a designer's file. So an approved design is never rewritten, and every design gets every fix to the viewer.
2. **A design runs nothing.** No script, no form that submits, no load from the network.
3. **Nothing leaves the machine.**
4. **A person's files are never written over.**
5. **Nothing is cut in silence.** Past a limit the tool says so.
6. **A person decides.** Agents may review and answer. Only a person says a design is done, and the tool records no approval.
7. **Every finding names its next step,** and carries a rule id a script can act on.
8. **The tool states its own facts.** `open-prototype guide` prints the format, and the [reference](reference.md) is written from the code.

## What it leaves out

- **Judging a look.** The checks read a file and draw nothing. Contrast, target size, reflow, and focus need a person or the skill's review.
- **Comparing with the built interface by itself.** Compare shows two pictures; a person compares.
- **Real components.** A design is plain HTML, so it works with any framework.
- **Approvals, accounts, and live comments.** Those live where the team already works.
- **Other kinds of design.** Slides, brand artwork, and video are not interfaces.

## Later

Each waits for a reason to start, so the tool stays small.

| Item | Start it when |
| --- | --- |
| Checks of contrast and target size in a rendered page | a scan of a real design finds what no rule names |
| A picture difference in Compare | the first project that builds from a prototype |
| A project's own device frames, or its own rules | the first project that asks |
| An item of a list that opens its screen in a state of its own | the first real design that needs it |
| A walkthrough of a flow, full screen, with notes | the first person who demos a prototype to a client |
| A Node build on npm | people report Bun as the reason they cannot use the tool |
| Saving a round through `serve` | people report the download as the friction |
| A pass with a real screen reader | before the tool is offered as an accessibility aid |

## How it is judged

A **design** is done when it passes the check, a reviewer has seen every view, every comment of the last round is answered, and a person says yes in their own words.

A **release** is ready when the [test plan](test-plan.md) passes on macOS, Linux, and Windows.

The **tool** earns its place when a team stops inventing states during a build, and a reviewer's comment is found with no guessing. No one has measured that yet. [Status](status.md) says what is known.
