# Security

## Report a vulnerability

Report it privately, through GitHub's private vulnerability reporting: open [a new report](https://github.com/thaithienvanid/open-prototype/security/advisories/new) on the project's Security tab. Never put the fault in a public issue.

Say which version you ran (`open-prototype --version`), on which system, the command, and the smallest design or file that shows the fault. You get an answer in the report's thread.

## What is in scope

The tool treats a design and every file beside it as hostile input, because a design may come from another person or from an agent. The [specification](docs/specification.md#the-threat-model) holds the threat model, and the [test plan](docs/test-plan.md#controls) each control with its test. A report is in scope when it breaks one of these parts:

- **The reader:** markup that passes the allow-list and could run, load, or navigate, or a path that reads or writes outside the project or through a link.
- **The page:** a built page that runs a design's script, loads from the network, or lets a design leave its sandboxed frame or reach the viewer's controls. Each link that leaves its screen points to `about:blank` in the page, with the address the design wrote kept as text in `data-proto-href`, so a press that opens a connection to that address is in scope too.
- **The server:** `open-prototype serve` answering another address, another site, or another method, or sharing a file or writing one. Under `--lan`, a way past the secret token.
- **The capture:** Chrome reached by another program, Chrome's own network use, its sandbox turned off, or its profile left behind on a normal end.

## What is out of scope

The specification lists [what is not defended](docs/specification.md#what-is-not-defended), such as a design file opened directly in a browser, or another program of the same user. Those are known, and out of scope.

## Versions

The newest release is supported. A fix comes as a new version. One person keeps the project, so there is no agreed response time.
