# eSLOG 2.0

- Format id: `eslog-2`
- Countries: Slovenia (SI)
- Status: in active use
- Parser: `eslog` family, converts to canonical JSON

Slovenian EN 16931-aligned format with EDIFACT-style segment names. B2B mandatory from 1 Jan 2028.

## Where you will receive it

- **SI**: `eslog-2`, `peppol-bis3`, legacy `eslog-1`. B2B mandatory from 1 Jan 2028.

## Mapping notes for the `eslog` parser family

- Phase 2. Covers: National formats in active B2B use. ISDOC symbols → `extensions.cz`; ebInterface varies by version; Finvoice: SOAP + ISO-8859-15; e-arve: several invoices per file; eSLOG uses EDIFACT segment names (`S_BGM`, `G_SG26`...).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a eSLOG 2.0 file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
