# Estonian e-invoice (e-arve)

- Format id: `e-arve`
- Countries: Estonia (EE)
- Status: in active use
- Parser: `e-arve` family, converts to canonical JSON

No namespace. One file can hold several invoices. Header/Version is "1.2" even for 1.2.EN.

## Where you will receive it

- **EE**: `e-arve`, `en16931-ubl`, `peppol-bis3`. Since Jul 2025 buyers can require e-invoices. e-arve files can hold several invoices.

## Mapping notes for the `e-arve` parser family

- Phase 2. Covers: National formats in active B2B use. ISDOC symbols → `extensions.cz`; ebInterface varies by version; Finvoice: SOAP + ISO-8859-15; e-arve: several invoices per file; eSLOG uses EDIFACT segment names (`S_BGM`, `G_SG26`...).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a Estonian e-invoice (e-arve) file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
