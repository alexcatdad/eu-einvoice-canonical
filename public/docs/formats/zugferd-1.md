# ZUGFeRD 1.0

- Format id: `zugferd-1`
- Countries: Germany (DE)
- Status: legacy: superseded but still sent
- Parser: `zugferd1` family, converts to canonical JSON

CII D13B-era CrossIndustryDocument, usually inside a PDF (ZUGFeRD-invoice.xml).

## Where you will receive it

- **DE**: `xrechnung-ubl`, `xrechnung-cii`, `facturx`, legacy `zugferd-1`. Receiving obligation since Jan 2025, sending from Jan 2027. MINIMUM/BASIC WL are not valid e-invoices.

## Mapping notes for the `zugferd1` parser family

- Phase 3. Covers: Legacy and low-volume (`cfdi` is Mexican, see above). Svefaktura follows SFTI's "Mapping of Svefaktura 1.0 onto EN 16931-1" (see `src/parsers/svefaktura.ts`).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a ZUGFeRD 1.0 file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
