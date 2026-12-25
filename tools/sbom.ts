// `bun tools/sbom.ts`: print the software bill of materials of a release binary, as CycloneDX 1.6 JSON. The release
// workflow attaches it. A binary holds three things: this tool, the Bun it was built with, and the table of HTML's named
// characters. The tool has no runtime dependency, and this script stops when `package.json` gains one, so the bill can
// never leave one out. It names no time and no machine, so one commit always gives one bill.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");

type Package = { name: string; version: string; description: string; homepage: string; engines: { bun: string }; dependencies?: Record<string, string> };

/** The bill for one package file: what a binary built from it holds. */
export function bill(pkg: Package): Record<string, unknown> {
  const extra = Object.keys(pkg.dependencies ?? {});
  if (extra.length) throw new Error(`package.json has runtime dependencies this bill does not name (${extra.join(", ")}): add each one here first`);
  const bun = pkg.engines.bun.replace(/^>=/, "");
  const self = `pkg:github/thaithienvanid/open-prototype@v${pkg.version}`;
  const runtime = `pkg:github/oven-sh/bun@bun-v${bun}`;
  return {
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    version: 1,
    metadata: {
      component: {
        type: "application",
        "bom-ref": self,
        name: pkg.name,
        version: pkg.version,
        description: pkg.description,
        licenses: [{ license: { id: "Apache-2.0" } }],
        purl: self,
        externalReferences: [{ type: "website", url: pkg.homepage }],
      },
    },
    components: [
      {
        type: "platform",
        "bom-ref": runtime,
        name: "bun",
        version: bun,
        description: "The JavaScript runtime each release binary embeds. It links JavaScriptCore and other libraries, which its own licence file lists.",
        licenses: [
          { license: { id: "MIT" } },
          {
            license: {
              name: "Those of the libraries it links, LGPL-2 and LGPL-2.1 among them",
              url: `https://github.com/oven-sh/bun/blob/bun-v${bun}/LICENSE.md`,
            },
          },
        ],
        purl: runtime,
        externalReferences: [{ type: "license", url: `https://github.com/oven-sh/bun/blob/bun-v${bun}/LICENSE.md` }],
      },
      {
        type: "data",
        "bom-ref": "whatwg-html-entities",
        name: "HTML named character references",
        description: "src/html/entities.json, from the WHATWG HTML Living Standard.",
        licenses: [{ license: { id: "BSD-3-Clause" } }],
        externalReferences: [{ type: "website", url: "https://html.spec.whatwg.org/entities.json" }],
      },
    ],
    dependencies: [
      { ref: self, dependsOn: [runtime, "whatwg-html-entities"] },
      { ref: runtime, dependsOn: [] },
      { ref: "whatwg-html-entities", dependsOn: [] },
    ],
  };
}

if (import.meta.main) console.log(JSON.stringify(bill(JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as Package), null, 2));
