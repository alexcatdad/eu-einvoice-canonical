# ISDOC

- Format id: `isdoc`
- Countries: Czechia (CZ)
- Status: in active use
- Parser: `isdoc` family, converts to canonical JSON

Czech format. .isdoc is XML; .isdocx is a ZIP with the XML and attachments.

## Where you will receive it

- **CZ**: `isdoc` (`.isdoc`, `.isdocx`), `peppol-bis3`. No B2B mandate.

## Mapping notes for the `isdoc` parser family

- Phase 2. Covers: National formats in active B2B use. ISDOC symbols → `extensions.cz`; ebInterface varies by version; Finvoice: SOAP + ISO-8859-15; e-arve: several invoices per file; eSLOG uses EDIFACT segment names (`S_BGM`, `G_SG26`...).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a ISDOC file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
