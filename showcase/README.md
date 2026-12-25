# Showcase: Halden

Halden is a made-up shop that sells lamps that can be repaired. This folder holds two designs for it, in one design system, to show how far the format goes. It is not part of the package: `open-prototype example` writes a smaller design to learn from.

| Design | For | Flows |
| --- | --- | --- |
| [`design/storefront.html`](design/storefront.html) | people who buy a lamp or repair one | shop, checkout, account |
| [`design/console.html`](design/console.html) | the staff who sell, ship, and take returns | orders, catalog, customers, reports, settings |

The two share one set of facts: the same lamps and prices, and the same order and return seen from both sides. `tests/showcase.test.ts` holds both to no finding, and their facts to each other.

## Look at it

With the command installed, in this folder:

```sh
open-prototype serve design/storefront.html
```

Or, from a clone with only Bun, `bun ../src/cli.ts serve design/storefront.html`.

## What is where

- [`DESIGN.md`](DESIGN.md) is the design system: the tokens both designs read, and the reasons.
- `design/flows/` and `design/blocks/` hold the screens and the shared parts. A block that starts with `s-` is the storefront's, and one with `c-` the console's.
- `design/products/` holds the drawings, made for this repository, under its licence.
- `fonts/` holds Hanken Grotesk and Familjen Grotesk, under the SIL Open Font License beside them.

The shop, its people, and its orders are invented.
