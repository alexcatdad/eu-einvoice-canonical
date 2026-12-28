# Peppol PINT Australia and New Zealand

- Format id: `pint-aunz`
- Countries: Australia (AU), New Zealand (NZ)
- Status: in active use
- Parser: `ubl` family, converts to canonical JSON

One specification for both countries; billing and self-billing. ABN (EAS 0151) or NZBN (EAS 0088) as party identifier, GST as a VAT-like scheme. The older Peppol BIS Billing International A-NZ identifier is detected as peppol-pint.

## What is mapped

- Identifier `urn:peppol:pint:{billing,selfbilling}-1@aunz-1`: ABN or NZBN, GST: `extensions.au` or `extensions.nz` by country; self-billing sets `selfBilled`

See [Beyond the EU](https://eu-einvoice-canonical.escu.dev/docs/beyond-the-eu/) for ZATCA and the validation limits of PINT.

## Mapping notes for the `ubl` parser family

- Phase 1. Covers: Peppol BIS 3 + self-billing, XRechnung UBL, NLCIUS, CIUS-RO, CIUS-PT, HR-CIUS, OIOUBL 3, UBL.BE, PINT, BIS 2 (best-effort), OIOUBL 2. One parser, profile-specific rules on top. Invoice vs CreditNote element names differ (`InvoicedQuantity`/`CreditedQuantity`). UBL 2.1 CreditNote has no root `cbc:DueDate`: read `cac:PaymentMeans/cbc:PaymentDueDate`, and accept a root `cbc:DueDate` only as a fallback with a warning (it appears in some XRechnung test files).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a Peppol PINT Australia and New Zealand file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
