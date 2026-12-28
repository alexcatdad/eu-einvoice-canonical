# ebInterface 2.x

- Format id: `ebinterface-2`
- Countries: Austria (AT)
- Status: legacy: superseded but still sent
- Parser: `ebinterface` family, identified only; this format is not mapped yet

ebInterface 2.0-2.2 (namespaced). Detected and reported as unsupported: no public sample beyond schema-generated instances. 1.0 has no namespace, and a bare Invoice root is not claimed.

## Where you will receive it

- **AT**: `ebinterface` 3.0–6.1, `peppol-bis3`, legacy `ebinterface-2` (detected, not mapped). The portal accepts 4.3–6.1; ebInterface 7.0 announced for Q4 2026.

## Mapping notes for the `ebinterface` parser family

- Phase 2. Covers: National formats in active B2B use. ISDOC symbols → `extensions.cz`; ebInterface varies by version; Finvoice: SOAP + ISO-8859-15; e-arve: several invoices per file; eSLOG uses EDIFACT segment names (`S_BGM`, `G_SG26`...).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a ebInterface 2.x file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
