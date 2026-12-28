# Command line

`src/cli.ts` is exposed as the `einvoice` bin (`bun src/cli.ts ...` in a checkout; tagged releases attach standalone binaries for linux-x64, darwin-arm64 and windows-x64). A file argument of `-` reads stdin.

```
einvoice detect  <file...>                 format id, version and profile per document (tab separated)
einvoice inspect <file...>                 the unwrap and detect result as JSON
einvoice convert <file...> [--out <dir>] [--extract-pdf]   canonical JSON array on stdout, or one <invoice-id>.json per invoice in <dir>
einvoice render  --as html|pdf <file...> [--lang en|de|fr|it|es|nl|pl|ro] [--out <file|dir>]   human-readable invoice
einvoice write   <file...> --to ubl|cii [--profile peppol-bis3|xrechnung|en16931] [--out <dir>]   write canonical JSON (or any invoice file) as UBL 2.1 or CII D16B
einvoice sweep   <dir...> [--expect answers.json]   detection coverage / known-answer check
einvoice serve   [--port 8080] [--host 127.0.0.1] [--cors[=<origin>]] [--eu-trust[=<snapshot.json>]]   the conversion API, see below
```

`convert --eu-trust[=<snapshot.json>]` checks signers against a trusted-list snapshot (see [EU trusted lists](https://eu-einvoice-canonical.escu.dev/docs/trusted-lists/)).

Flags: `--pretty` indents JSON; `--quiet` silences notes and warnings (errors are still printed); `--limits '{"maxEntries":10}'` overrides `UnwrapLimits`; `--extract-pdf` on `convert` reads invoices from PDFs without embedded XML (see [PDF text extraction](https://eu-einvoice-canonical.escu.dev/docs/pdf-extraction/)); `--validate` on `convert` runs the pinned source XSD and applicable Schematron suites. Exit 0 requires every required source layer to finish and pass; failed rules return 4, and missing or skipped required checks return 6. Canonical JSON remains available for inspection. `--quiet` does not disable validation.

JSON goes to stdout only; every error is one line on stderr.

| Exit | Meaning |
| ---- | ------- |
| 0 | all converted |
| 1 | usage error (and, for `sweep`, any mismatch or unanswered file) |
| 2 | unsafe or malformed input (DOCTYPE, limits, not XML) |
| 3 | unsupported format or profile (including well-formed non-invoice XML) |
| 4 | validation failed |
| 5 | partially converted (some documents failed) |
| 6 | requested validation incomplete or unavailable |
| 7 | internal error (including unreadable files) |

With several failures and no success the code of the first failure is used; with at least one success it is 5.
