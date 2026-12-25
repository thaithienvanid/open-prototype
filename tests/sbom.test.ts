// The bill of materials of a release, and the notices beside it: each names what a binary holds, and one Bun.
import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { bill } from "../tools/sbom.ts";

const ROOT = join(import.meta.dir, "..");
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

test("the bill names the tool, the Bun it embeds, and the data it carries, and a new runtime dependency stops it", () => {
  const found = bill(pkg) as { metadata: { component: { version: string } }; components: { name: string; version?: string }[] };
  expect(found.metadata.component.version).toBe(pkg.version);
  expect(found.components.map((one) => one.name)).toEqual(["bun", "HTML named character references"]);
  expect(() => bill({ ...pkg, dependencies: { leftpad: "1.0.0" } })).toThrow("leftpad");
});

test("one Bun is named everywhere: the floor, its types, both workflows, the Linux image, the bill, and the notices", () => {
  const bun = pkg.engines.bun.replace(">=", "");
  const workflows = [".github/workflows/check.yml", ".github/workflows/release.yml"].flatMap((path) =>
    [...read(path).matchAll(/bun-version: (\S+)/g)].map((found) => found[1]),
  );
  const image = /oven\/bun:([\d.]+)-/.exec(read("tools/check-linux.sh"))?.[1];
  const notices = [...read("THIRD-PARTY-NOTICES.md").matchAll(/Bun (\d+\.\d+\.\d+)|bun-v(\d+\.\d+\.\d+)/g)].map((found) => found[1] ?? found[2]);
  const billed = (bill(pkg) as { components: { version?: string }[] }).components[0]?.version;
  expect(new Set([bun, pkg.devDependencies["@types/bun"], ...workflows, image, billed, ...notices])).toEqual(new Set([bun]));
  expect([workflows.length, notices.length]).toEqual([3, 2]);
});
