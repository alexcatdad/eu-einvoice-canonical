# NLCIUS (CII)

- Format id: `nlcius-cii`
- Countries: Netherlands (NL)
- Status: in active use
- Parser: `cii` family, converts to canonical JSON

Dutch CIUS in CII syntax.

## Where you will receive it

- **NL**: `nlcius-ubl`, `nlcius-cii`, `peppol-bis3`, legacy `peppol-bis2` (SI-UBL 1.x)

## Mapping notes for the `cii` parser family

- Phase 1. Covers: Factur-X/ZUGFeRD 2.x all profiles, XRechnung CII, NLCIUS CII, France CII. D16B and D22B share the root namespace. MINIMUM/BASIC WL have no lines.

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a NLCIUS (CII) file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
