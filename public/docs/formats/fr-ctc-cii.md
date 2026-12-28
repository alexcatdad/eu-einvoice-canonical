# France CTC (CII / Factur-X EXTENDED-CTC-FR)

- Format id: `fr-ctc-cii`
- Countries: France (FR)
- Status: in active use
- Parser: `cii` family, converts to canonical JSON

French reform uses CII D22B. Guideline ID is urn.cpro.gouv.fr:1p0:extended-ctc-fr.

## Where you will receive it

- **FR**: `facturx`, `fr-ctc-ubl`, `fr-ctc-cii`, `en16931-ubl` / `-cii`. All businesses must receive from 1 Sep 2026. Factur-X BASIC WL accepted until Sep 2027. CII D22B.

## Mapping notes for the `cii` parser family

- Phase 1. Covers: Factur-X/ZUGFeRD 2.x all profiles, XRechnung CII, NLCIUS CII, France CII. D16B and D22B share the root namespace. MINIMUM/BASIC WL have no lines.

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a France CTC (CII / Factur-X EXTENDED-CTC-FR) file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
