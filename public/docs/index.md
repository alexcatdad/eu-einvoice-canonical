# eu-einvoice-canonical documentation

[Contributing](https://github.com/alexcatdad/eu-einvoice-canonical/blob/main/CONTRIBUTING.md) | [Code of Conduct](https://github.com/alexcatdad/eu-einvoice-canonical/blob/main/CODE_OF_CONDUCT.md) | [Security](https://github.com/alexcatdad/eu-einvoice-canonical/blob/main/SECURITY.md) | [Changelog](https://github.com/alexcatdad/eu-einvoice-canonical/blob/main/CHANGELOG.md) | [Migrating to v2](https://eu-einvoice-canonical.escu.dev/docs/migration-v2/)

One TypeScript model for every XML e-invoice you can receive from the 27 EU member states, plus the layer that gets you from a received file to "this is format X, version Y": unwrapping (PDF/A-3, `.p7m`, ZIP, SBDH, SOAP, legacy encodings), detection, and parsing into canonical JSON.

**Try it in the browser:** [eu-einvoice-canonical.escu.dev](https://eu-einvoice-canonical.escu.dev/). Drop an invoice and get the JSON. The page runs the same code as the library, entirely client-side; files are never uploaded.

**Status:**
- Every parser family is implemented: UBL (Peppol BIS 3 and self-billing, PINT, XRechnung, NLCIUS, CIUS-RO, CIUS-PT, HR-CIUS, OIOUBL, plain EN 16931), CII (Factur-X/ZUGFeRD 2 in every profile, XRechnung CII), Svefaktura 1.0, FatturaPA, KSeF FA(2)/FA(3)/FA_RR, Facturae, ISDOC, ebInterface, Finvoice, e-arve, eSLOG 2.0, ZUGFeRD 1.0, TEAPPSXML and myDATA.
- Also built: CAdES/XAdES signature verification, opt-in XSD and Schematron source validation, field-level provenance, the `einvoice` CLI, a coverage gate, and a per-format conformance checklist (the [conformance page](https://eu-einvoice-canonical.escu.dev/conformance/) on the site).
- How well each format is covered (fixtures, real samples, mapping source, validation) is in the generated conformance checklist, not in this README, so it cannot drift.

```
received file ──► unwrap() ──► XML payload(s) ──► detectXml() ──► parser family ──► CanonicalInvoice[]
  .xml .pdf .p7m      PDF/A-3 attachment             format id, version,     ubl, cii, fatturapa,
  .zip .isdocx        CMS/PKCS#7, base64, ZIP,       profile, or "not an     ksef, facturae, ...
  .xsig               SBDH, SOAP, encoding           invoice"
```

## Layout



| File | What it is |
|---|---|
| `src/canonical.ts` | The canonical type. EN 16931 core + EU-wide additions + per-country extensions. |
| `src/codes.ts` | Code lists as open string unions (UNCL 1001/5305/4461/5189/7161, ISO 4217/3166, ICD/EAS). |
| `src/formats.ts` | Registry of 37 formats with detection rules, parser family, countries, status and build phase. |
| `src/probe.ts` | Streaming header read (root, namespaces, CustomizationID, guideline ID, KSeF form code...). |
| `src/envelope.ts` | Unwrapping: PDF attachments, CMS signed data, base64, ZIP, SBDH, SOAP, encoding. Rejects DOCTYPEs and enforces size/count limits. |
| `src/server.ts` | The reference HTTP server for `openapi/openapi.yaml` (`Bun.serve`, nothing else); `src/problems.ts` is the error catalogue. |
| `src/detect.ts` | `detectXml()`: invoice format, known non-invoice, or unknown. |
| `src/parsers/` | `ubl.ts`, `cii.ts`, `svefaktura.ts`, the shared DOM reader (`context.ts`) and the family registry with stubs for the rest. |
| `src/writers/` | `ubl.ts` and `cii.ts`: canonical invoice back to Peppol BIS 3 UBL 2.1 and EN 16931 CII D16B (`toUbl`, `toCii`); `shared.ts` is the XML builder, escaping and specification choice. |
| `src/values.ts` | `toDecimal()` / `toIsoDate()` constructors and exact BigInt arithmetic. No value passes through a JS `number`. |
| `src/checks.ts` | EN 16931 calculation rules BR-CO-10/13/14/15/16, run after every parse. Mismatches become warnings; values are never rewritten. |
| `src/index.ts` | `inspect(bytes)` (unwrap + detect) and `convert(bytes)` (unwrap + detect + parse). Both return everything that was skipped, with the reason. |
| `test/` | Detection, parser, hostile-input and value tests (about 160), plus `fixtures/expected.json` for the known-answer sweep. |
| `scripts/sweep.ts` | Runs detection over a directory tree. Without `--expect` it counts formats; with `--expect answers.json` it checks each file against a known answer and exits 1 on a mismatch. |
| `schemas/` | Generated JSON Schemas (draft 2020-12) for `CanonicalInvoice` and `ConvertResult`. `bun run build:schemas` regenerates them from `src/canonical.ts`; CI fails when they are stale. |
| `site/` | The static site, an Astro project with its own `package.json`: Starlight docs generated from this README (`site/docs.ts`), the browser converter as a React island, and the conformance, real-world results and API reference pages. `bun run build:site` builds it into `dist/`. |

## All documentation pages

### Start

- [Getting started](https://eu-einvoice-canonical.escu.dev/docs/getting-started/): Install and use eu-einvoice-canonical: convert(bytes) in TypeScript, opt-in field provenance, and how a parser reads the source XML.
- [Site languages](https://eu-einvoice-canonical.escu.dev/docs/languages/): The browser converter speaks English, German, French, Italian, Spanish, Dutch, Polish and Romanian. How the language is chosen and how to correct a translation.

### Use it

- [Command line](https://eu-einvoice-canonical.escu.dev/docs/cli/): The einvoice command line: detect, inspect, convert, render, write, sweep and serve e-invoices, with exit codes for scripts.
- [PDF text extraction](https://eu-einvoice-canonical.escu.dev/docs/pdf-extraction/): Opt-in, deterministic reading of invoices from PDFs without embedded XML: outcomes, drafts, payment QR codes, rule layers, Swedish mapping and runtimes.
- [PDF invoice conversion skill](https://eu-einvoice-canonical.escu.dev/docs/pdf-invoice-skill/): Convert born-digital invoice PDFs into UBL or CII with a Codex skill, source-fidelity checks, validation and canonical round-trip verification.
- [MCP server for AI agents](https://eu-einvoice-canonical.escu.dev/docs/mcp/): Run einvoice mcp, a Model Context Protocol server that lets an AI agent detect, convert and validate e-invoices without network access.
- [Conversion API (HTTP)](https://eu-einvoice-canonical.escu.dev/docs/http-api/): The einvoice serve HTTP API (OpenAPI 3.1): convert, inspect, detect, list formats and fetch schemas, with RFC 9457 errors and a Docker image.
- [EU trusted lists](https://eu-einvoice-canonical.escu.dev/docs/trusted-lists/): Check e-invoice signers against the EU List of Trusted Lists with signed snapshots, from the library, the CLI and the browser.
- [Human-readable rendering](https://eu-einvoice-canonical.escu.dev/docs/rendering/): renderHtml and renderPdf turn a canonical e-invoice into a self-contained HTML page or an A4 PDF that a person can read, print or archive.
- [Writing UBL and CII](https://eu-einvoice-canonical.escu.dev/docs/writers/): Write a canonical invoice back to Peppol BIS 3 UBL 2.1 or EN 16931 CII D16B with toUbl and toCii: deterministic, escaped and round-trip tested.

### Model and contracts

- [The canonical model](https://eu-einvoice-canonical.escu.dev/docs/canonical-model/): The canonical invoice model: the EN 16931 core, EU-wide additions, clearance data, country extensions and where every value came from.
- [Line roles and relations](https://eu-einvoice-canonical.escu.dev/docs/line-roles-and-relations/): Deterministic invoice line roles and relations, with canonical input export and separate validation of imported annotations.
- [JSON Schema](https://eu-einvoice-canonical.escu.dev/docs/json-schema/): The published JSON Schemas (draft 2020-12) for the canonical invoice, the convert result and the inspect result, and how they are versioned.
- [Deliverables and versioning](https://eu-einvoice-canonical.escu.dev/docs/deliverables-and-versioning/): What the project publishes (library, JSON Schemas, OpenAPI spec, CLI binaries, browser converter) and the compatibility promise between v1 and v2.

### Formats

- [EU coverage](https://eu-einvoice-canonical.escu.dev/docs/eu-coverage/): Which e-invoice formats you will receive from each of the 27 EU member states, with mandate dates and notes.
- [Beyond the EU](https://eu-einvoice-canonical.escu.dev/docs/beyond-the-eu/): Peppol PINT (Singapore, Australia, New Zealand, Japan, Malaysia, UAE) and Saudi ZATCA invoices, mapped on top of the UBL parser.
- [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/): The parser families in the order they were built, with the mapping notes for each national e-invoice format.
- [Mexico: CFDI](https://eu-einvoice-canonical.escu.dev/docs/mexico-cfdi/): How a Mexican CFDI 3.3 or 4.0 invoice maps to the canonical model: taxes, withholdings, payments, the SAT stamp, and what the model cannot say.
- [Supported e-invoice formats](https://eu-einvoice-canonical.escu.dev/docs/formats/): The 44 e-invoice formats eu-einvoice-canonical detects and converts: Peppol BIS 3, XRechnung, Factur-X, FatturaPA, KSeF, Facturae and more, by country.

### Project

- [What was tested](https://eu-einvoice-canonical.escu.dev/docs/what-was-tested/): The test suite behind the converter: detection, parsers, hostile input, decimal values, the known-answer sweep and the real-sample runs.
- [Security](https://eu-einvoice-canonical.escu.dev/docs/security/): How the converter treats inbound e-invoices as hostile: DOCTYPE rejection, size and nesting limits, bounded ZIP and PDF decompression.
- [Design decisions](https://eu-einvoice-canonical.escu.dev/docs/decisions/): Why VAT stays EN-shaped, why kind is only the accounting direction, which fields are required and how extensions are typed.
- [Known gaps](https://eu-einvoice-canonical.escu.dev/docs/known-gaps/): What the converter does not do yet: unverified detection rules, EN 16931-1:2026, signature trust, national validation, PINT and ZATCA rules.
- [License](https://eu-einvoice-canonical.escu.dev/docs/license/): eu-einvoice-canonical is released under the 0BSD licence; third-party sample files keep their own licences.
- [Canonical line annotations](https://eu-einvoice-canonical.escu.dev/docs/line-annotations/): This example interprets invoice lines using a selected view of the library's canonical JSON. Names, descriptions, notes, identifiers and financial context…
- [Supply chain](https://eu-einvoice-canonical.escu.dev/docs/supply-chain/): What protects releases and CI, how to verify a download, and the repository settings the owner should apply . Nothing is published to npm.
- [Validation acquisition and qualification gaps](https://eu-einvoice-canonical.escu.dev/docs/validation-gaps/): Local implementation status, 2026-10-18. Missing native checks remain required and produce incomplete full-source validation. Schema-only acceptance is a…
- [Source validation](https://eu-einvoice-canonical.escu.dev/docs/source-validation/): Source validation checks the received XML against pinned schemas and rule suites. Conversion, source conformance, canonical arithmetic, signature…
- [TypeScript / Node.js integration](https://eu-einvoice-canonical.escu.dev/docs/integration/): This guide verifies a standalone Node.js consumer. Integration with Jouncetech/asource-workflow-engine-ts has not been exercised; its dependency graph,…
- [Migrating to v2](https://eu-einvoice-canonical.escu.dev/docs/migration-v2/): Version 2.0.0 focuses the core library on invoice ingestion, detection, canonical conversion, source validation, signature verification, provenance and…
