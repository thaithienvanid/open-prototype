# open-prototype

Design UI prototypes as plain HTML, from a first draft to a reviewed design ready to build. You, or your AI agent, write the design. The `open-prototype` command checks it, shows every screen and state in one page, and keeps each round of review beside it. A person decides when it's ready.

In a terminal, in your project's folder:

```sh
open-prototype new-design design/first.html
open-prototype check design/first.html
open-prototype build design/first.html
```

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/images/hero-mobile-dark.svg">
  <source media="(max-width: 600px)" srcset="docs/images/hero-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/hero-dark.svg">
  <img alt="See every state before you build it. One product page of a lamp shop is drawn in its states: ready, with the lamp lit; loading; in the cart, on a wide screen; sold out, with the lamp dark; and offline. A review comment is pinned on the sold-out state." src="docs/images/hero-light.svg" width="1280">
</picture>

- **A design is plain HTML.** The tool reads only attributes that start with `data-proto-`, and never changes your file.
- **Every problem says where and what to do,** and names its rule.
- **Every state is in one page,** on each platform and theme, and the page counts what you haven't seen.
- **The review stays with the design,** as files in your repository. Nothing leaves your machine.

It's for interfaces: clickable screens, flows, and states, in your design system. It doesn't make brand artwork, slides, videos, or production code.

## See what it can hold

Halden is a made-up shop that sells lamps that can be repaired. [`showcase/`](showcase/README.md) holds its storefront and the console its staff work in: two designs, one design system, every state.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/storefront-dark.png">
  <img alt="The viewer on the storefront of a lamp shop. The home page shows its lamps, a desk scene drawn to scale, and the button See the lamps. The list on the left counts every view as seen or not." src="docs/images/storefront-light.png" width="1440">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/console-dark.png">
  <img alt="The viewer on the console of the same shop. Today shows a payment that is held, six orders to ship by 16:00, and two returns to check." src="docs/images/console-light.png" width="1440">
</picture>

For a smaller design to learn from, run `open-prototype example`.

## Install

You need Bun 1.5.0 or newer, on macOS, Linux, or Windows, and Chrome or Chromium to take pictures.

**With your AI agent.** Run its line once. In Claude Code and OpenCode this adds the skill and the command. In the others it adds the skill, so install the command too.

| Agent | Install |
| --- | --- |
| Claude Code | `/plugin install open-prototype --marketplace thaithienvanid/open-prototype` |
| Antigravity | `agy plugin install https://github.com/thaithienvanid/open-prototype` |
| Codex | `codex plugin marketplace add thaithienvanid/open-prototype && codex plugin add open-prototype@open-prototype` |
| Muse Code | `muse plugins marketplace add open-prototype https://github.com/thaithienvanid/open-prototype && muse plugins install open-prototype@open-prototype` |
| OpenCode 2 or later | `opencode plugin add github:thaithienvanid/open-prototype` |

**Just the command.** Run `bun add -g github:thaithienvanid/open-prototype`. [The install steps](llms-install.md) cover other agents, [a binary with no Bun](llms-install.md#with-no-bun-a-release-binary), and [updating and removing it](llms-install.md#update-and-uninstall).

## Your first design

Run the three commands at the top of this page. `new-design` writes a starter. `check` looks for problems. `build` writes the page and prints its address; add `--open` to open it.

Then edit `design/first.html`, and read `open-prototype guide`, which prints the whole format. In a project that already has screens, start with `open-prototype project`: it shows the `DESIGN.md`, tokens, and stories you already have.

To take a picture of every state, run `open-prototype shots design/first.html --capture`. Without `--capture` it prints the list as JSON.

To see each change as you reload, run `open-prototype serve design/first.html` instead of `build`.

## Review a design

```mermaid
flowchart TD
  design["design.html"] --> check["open-prototype check and build"]
  check -->|a problem| design
  check --> agent["a second agent reviews the screenshots"]
  agent --> answer["the maker answers in changes.json"]
  answer -->|the next round| check
  answer -->|no comment, or three rounds| person(["you look at the page"])
  person -->|you comment| answer
  person --> done{{"you decide the design is done"}}
  class check focus
  class person,done human
  classDef default fill:#7a787433,stroke:#7a7874,stroke-width:1px
  classDef focus fill:#3373ef26,stroke:#3373ef,stroke-width:4px
  classDef human fill:#4d4b47,stroke:#7a7874,stroke-width:2px,color:#fafaf9
```

1. **Look.** Never open a design file you did not write directly in a browser, because the browser would run its scripts. Look at it through `open-prototype build` or `open-prototype serve`. The Screens panel counts the views you've seen, and `N` jumps to the next one you haven't.
2. **Comment.** Press `C`, pick an element, and write what to change. Then download `comments.json`, and move it into your project.
3. **Save it.** `open-prototype save-comments comments.json design/first.html` saves round 1 in `design/rounds/first/1/`.
4. **Answer it.** Whoever changes the design writes `design/rounds/first/2/changes.json`, such as `{"changes": [{"answers": ["r1-1"], "summary": "The error says what did not load."}]}`. The next build shows each comment as Answered or Open.

With the skill, your agent does this with a second agent first, for three rounds at most, and then gives you the page. You say in your own words when the design is done. The tool records no approval.

## Docs

| Use it | Trust it | Change it |
| --- | --- | --- |
| [Reference](docs/reference.md) | [Trust and compliance](docs/trust.md) | [Contributing](CONTRIBUTING.md) |
| [The skill](skills/prototyping/SKILL.md) | [Status: what is tested](docs/status.md) | [Specification](docs/specification.md) |
| [Changelog](CHANGELOG.md) | [Security](SECURITY.md) | [Architecture](docs/architecture.md) |
| [What it is for](docs/product.md) | [Test plan](docs/test-plan.md) | [Decisions](docs/decisions.md), [procedures](docs/procedures.md) |

If the tool helps you, you can support its work at [ko-fi.com/thaithienvanid](https://ko-fi.com/thaithienvanid). Apache-2.0, see [`LICENSE`](LICENSE). Built with Claude Code.
