# Contributing

Thank you for helping. This page says how to run the checks and what a pull request holds. [`AGENTS.md`](AGENTS.md) holds the full rules, for a person and for an agent, the [specification](docs/specification.md) says what the tool promises, and the [architecture](docs/architecture.md) how it is built.

## Set up

You need Bun 1.5.0 or newer, and Chrome or Chromium for the browser tests. In a clone, `bun install` installs the three development tools: TypeScript, Bun's types, and Biome.

## Run the checks

- `bun test` runs every test but the ones that start Chrome, in a few seconds. Run it between steps.
- `bun run check` runs Biome's lint and format check, both type checks, the viewer's drift check, every test with the browser tests on, and the compiled binary: its help, and, from a folder outside the repository, the example written and built, a design document started, and the reference compared with `docs/reference.md`. It must pass before a change lands.
- `sh tools/check-linux.sh` runs `bun run check` on Linux, in a container, with Podman or Docker. Run it after a change to the viewer's layout, the capture, or a path.
- Run one full check at a time, because two side by side can see each other's browser.

## The rules, in short

- Read the specification and the architecture before a change. The document that owns a fact changes in the same commit; `AGENTS.md` says which owns what.
- A file imports only from the rows above it in `src/modules.ts`. Only `src/cli.ts` prints or exits. No code decides by a finding's words.
- Add no runtime dependency.
- Never weaken a control of the allow-list, the policy, the sandbox, the `</template` count, or the path rule to pass a test.
- Never edit a generated file by hand. `AGENTS.md` lists each one and the command that writes it again.
- A recorded result changes only on purpose, and the commit says so.

## Recipes

Each ends the same way: run `bun run check`, and prove a new control by taking it out once.

### Add a rule

1. Add its row to `RULE_ROWS` in `src/finding.ts`, as `<family>.<rule>`: its level, what it means in one line, and its WCAG criteria if it has any. Think twice before it stops the page: no project can then turn it off.
2. Give its finding where one pass can see it: the walk, or a module of `src/checks/`. Say what is wrong and what to do.
3. Add a row to `tests/checks.test.ts`: a design that passes and one that fails, by rule id, file, and line.
4. Write the reference again, and raise the count of rules in `CHANGELOG.md`. If a recorded case changes, record it, and list the change in the commit.
5. Once a format after 1 exists, set the rule's `since` in `SINCE` of `src/checks/rules.ts`. A new family needs its line in `FAMILIES` of `src/finding.ts`.

### Add a command or a flag

1. Add it to `COMMANDS` in `src/cli/arguments.ts`, with its help.
2. Write its function in `src/cli.ts` and add it to `DISPATCH`. It returns its exit code, its JSON, and its lines. It never prints.
3. Add its keys to `schemas/output.schema.json`, and its rows to `tests/commands.test.ts`.
4. Write the reference again, and run `bun tools/generated.ts`.

### Add a name of the format

Decide first whether an old design stays valid. If not, it is a new format: raise `FORMAT`, and give each new rule its `since`.

1. Add the name to `VOCABULARY`, `MEANING`, and `ATTR` in `src/format.ts`, and its example to `NAME_EXAMPLES` in `src/guide.ts`.
2. Read it in the walk, `src/design/read.ts`, and say on which element it may stand.
3. If the viewer reads or sets it, add it to `viewer/names.ts` and to "What the viewer reads and sets" in the specification.
4. Write the reference again.

### Add a device frame

1. Add it to `assets/devices.json`: a real device's size, with the public source and the day it was read. Add its id to `shots` for a full pass to take it.
2. Run `bun tools/generated.ts`. If a shot list changed, record the cases and `tests/golden/` again.

### Add a view to the viewer

1. Write `viewer/views/<name>.ts`, add one row to `viewer/views/table.ts`, and put its words in `viewer/words.ts`.
2. Run `bun run build:viewer` and commit both built files.
3. Add its steps to the walk, and record the walk again on purpose.

### Change the page contract

Change `schemas/page-config.schema.json`, `PageConfig` in `src/contract.ts`, `pageConfig` in `src/page.ts`, the reader in `viewer/design.ts`, and "The page" in the specification in one commit. A retyped key still compiles, and the viewer then falls back to its default in silence, so open a built page and look. A renamed, removed, or retyped key raises `OUTPUT_VERSION`.

## Diagrams

A Mermaid diagram in these pages takes its classes from this one block, so one `classDef` reads on GitHub's white page and on its dark one. A test holds every diagram to these lines.

```text
classDef default fill:#7a787433,stroke:#7a7874,stroke-width:1px
classDef group fill:#7a787414,stroke:#7a7874
classDef boundary fill:#7a787414,stroke:#7a7874,stroke-dasharray:6 4
classDef focus fill:#3373ef26,stroke:#3373ef,stroke-width:4px
classDef human fill:#4d4b47,stroke:#7a7874,stroke-width:2px,color:#fafaf9
classDef added fill:#27895b26,stroke:#27895b,stroke-width:2px
classDef changed fill:#7f7d7833,stroke:#7f7d78,stroke-width:3px
classDef removed fill:#d23e5826,stroke:#d23e58,stroke-width:2px,stroke-dasharray:6 4
```

- Each class is a tint, not a fill, and sets no text colour. `human` is the one opaque class.
- Copy `default` and each class you use, unchanged.
- Give `focus` to the one or two parts the diagram is about.
- Give `human` to a person, or a point where a person decides, drawn as a stadium or a hexagon.
- Give `group` or `boundary` to a subgraph, `boundary` when it is a trust, ownership, or runtime boundary.
- Lines, edge labels, and subgraph titles keep the theme's own colours.

## A pull request

- Make one change in each pull request.
- A fix comes with a test that fails when the fix is reverted. Revert the fix once, watch the test fail, and say so in the pull request.
- Say what the change does for a person who uses the tool, and paste the end of `bun run check`.

## Report a bug or an idea

Open an issue with the bug or the idea form. Report a vulnerability privately, as [`SECURITY.md`](SECURITY.md) says.
