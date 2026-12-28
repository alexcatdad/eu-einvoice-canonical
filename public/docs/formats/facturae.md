# Facturae

- Format id: `facturae`
- Countries: Spain (ES)
- Status: in active use
- Parser: `facturae` family, converts to canonical JSON

Spanish format, mandatory for B2G via FACe; one of the formats allowed under the approved B2B decree. XAdES-signed (.xsig). A file can be a batch (Modality L).

## Where you will receive it

- **ES**: `facturae` 3.2.x (`.xsig`), later UBL/CII. B2G via FACe. B2B Royal Decree approved 24 Mar 2026 (Facturae, UBL, CII, EDIFACT); start depends on the ministerial order.

## Mapping notes for the `facturae` parser family

- Phase 2. Covers: Facturae 3.2–3.2.2. Batches (`Modality L`). `TaxesWithheld` → withholdings, recargo → `otherTaxes`. XAdES signature inside.

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a Facturae file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
