// The showcase, `showcase/`: a shop's storefront and its console, in one design system. Each passes the check with no
// finding, a note among them, and builds; and the two tell one story: a lamp has one price, and an order or a return
// the storefront shows is one the console holds, with the same customer's address. The folder is not in the package.
import { describe, expect, test } from "bun:test";
import { cpSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cli, json, REPOSITORY } from "./helpers.ts";
import { tempFolder } from "./temp.ts";

const SHOWCASE = join(REPOSITORY, "showcase");
const FOLDER = tempFolder(join(tmpdir(), "proto-showcase-"));
cpSync(SHOWCASE, FOLDER, { recursive: true });
const DESIGNS = ["storefront", "console"] as const;

/** Every text of one design: its file, the flows it includes, and the blocks of its prefix. */
function source(design: (typeof DESIGNS)[number]): string {
  const main = readFileSync(join(SHOWCASE, `design/${design}.html`), "utf8");
  const flows = [...main.matchAll(/data-proto-flow="([a-z-]+)"/g)].map((found) => `design/flows/${found[1]}.html`);
  const blocks = readdirSync(join(SHOWCASE, "design/blocks")).filter((name) => name.startsWith(design === "storefront" ? "s-" : "c-"));
  return [main, ...[...flows, ...blocks.map((name) => `design/blocks/${name}`)].map((file) => readFileSync(join(SHOWCASE, file), "utf8"))].join("\n");
}
const fixtures = (text: string) => JSON.parse(/data-proto-fixtures>([\s\S]*?)<\/script>/.exec(text)?.[1] ?? "null");
const [STOREFRONT, CONSOLE] = DESIGNS.map(source) as [string, string];

describe("the showcase", () => {
  test.each(DESIGNS)("%s passes the check with no finding, a note among them, and builds", async (design) => {
    const checked = await cli(FOLDER, "check", "--json", `design/${design}.html`);
    expect([checked.code, json<{ findings: unknown[] }>(checked).findings]).toEqual([0, []]);
    expect((await cli(FOLDER, "build", `design/${design}.html`)).code).toBe(0);
  });

  test("a lamp has one price in both designs", () => {
    const shop: { name: string; price: string }[] = fixtures(STOREFRONT).lamps;
    const items: { name: string; price: string }[] = fixtures(CONSOLE).catalog.items;
    expect(shop.length).toBeGreaterThan(5);
    const other = new Map(items.map((item) => [item.name, item.price.replace(/\.00$/, "")]));
    expect(shop.map((lamp) => [lamp.name, other.get(lamp.name)])).toEqual(shop.map((lamp) => [lamp.name, lamp.price]));
  });

  test("each order and return the storefront shows is one the console holds, and the customer lives at one address", () => {
    const ids = new Set(STOREFRONT.match(/\b(?:HL|R)-\d{4,5}\b/g));
    expect(ids.size).toBeGreaterThan(1);
    expect([...ids].filter((id) => !CONSOLE.includes(id))).toEqual([]);
    const customer = fixtures(CONSOLE).customers.items.find((entry: { name: string }) => entry.name === "Ines Okafor");
    expect(fixtures(STOREFRONT).ines.address).toBe(`${customer.address}, ${customer.town} ${customer.postcode}`);
  });

  test("names no real person's address: every email is at a domain kept for examples", () => {
    const emails = `${STOREFRONT}\n${CONSOLE}`.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) ?? [];
    expect(emails.length).toBeGreaterThan(3);
    expect(emails.filter((email) => !/@(?:[\w-]+\.)*example\.(?:com|org|net)$/.test(email))).toEqual([]);
  });
});
