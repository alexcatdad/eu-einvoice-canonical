# HR-CIUS (Fiskalizacija 2.0)

- Format id: `hr-cius`
- Countries: Croatia (HR)
- Status: in active use
- Parser: `ubl` family, converts to canonical JSON

Croatian CIUS + HR extensions, mandatory B2B and B2G since 1 Jan 2026. OIB uses EAS 9934. The official spec spells the identifier inconsistently, so the rule only looks for urn:mfin.gov.

## Where you will receive it

- **HR**: `hr-cius`, `peppol-bis3`. Fiskalizacija 2.0: B2B and B2G since 1 Jan 2026. OIB = EAS 9934.

## Mapping notes for the `ubl` parser family

- Phase 1. Covers: Peppol BIS 3 + self-billing, XRechnung UBL, NLCIUS, CIUS-RO, CIUS-PT, HR-CIUS, OIOUBL 3, UBL.BE, PINT, BIS 2 (best-effort), OIOUBL 2. One parser, profile-specific rules on top. Invoice vs CreditNote element names differ (`InvoicedQuantity`/`CreditedQuantity`). UBL 2.1 CreditNote has no root `cbc:DueDate`: read `cac:PaymentMeans/cbc:PaymentDueDate`, and accept a root `cbc:DueDate` only as a fallback with a warning (it appears in some XRechnung test files).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a HR-CIUS (Fiskalizacija 2.0) file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
