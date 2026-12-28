# Peppol PINT Japan

- Format id: `pint-jp`
- Countries: Japan (JP)
- Status: in active use
- Parser: `ubl` family, converts to canonical JSON

Japanese qualified invoice (Peppol e-invoice, from Oct 2023). The seller T-number registration is the tax identifier (scheme VAT). The variant for businesses not registered for the qualified invoice system (nontaxinvoice-1@jp-1) is detected as profile non-tax-registered.

## What is mapped

- Identifier `urn:peppol:pint:{billing,selfbilling,nontaxinvoice}-1@jp-1`: Qualified invoice issuer number (`T` + 13 digits) in `extensions.jp`; the non-tax-registered variant has none

See [Beyond the EU](https://eu-einvoice-canonical.escu.dev/docs/beyond-the-eu/) for ZATCA and the validation limits of PINT.

## Mapping notes for the `ubl` parser family

- Phase 1. Covers: Peppol BIS 3 + self-billing, XRechnung UBL, NLCIUS, CIUS-RO, CIUS-PT, HR-CIUS, OIOUBL 3, UBL.BE, PINT, BIS 2 (best-effort), OIOUBL 2. One parser, profile-specific rules on top. Invoice vs CreditNote element names differ (`InvoicedQuantity`/`CreditedQuantity`). UBL 2.1 CreditNote has no root `cbc:DueDate`: read `cac:PaymentMeans/cbc:PaymentDueDate`, and accept a root `cbc:DueDate` only as a fallback with a warning (it appears in some XRechnung test files).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a Peppol PINT Japan file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
