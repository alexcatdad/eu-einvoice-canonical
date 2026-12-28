# FatturaPA

- Format id: `fatturapa`
- Countries: Italy (IT)
- Status: in active use
- Parser: `fatturapa` family, converts to canonical JSON

All Italian domestic B2B/B2G invoices go through SdI. Often a CAdES .p7m; one file can hold several invoices (lotto). IdentificativoSdI comes from the SdI metadata file, not the invoice. Child elements are unqualified (no namespace), so match them by local name.

## Where you will receive it

- **IT**: `fatturapa` (FPR12/FPA12), `fatturapa-semplificata`. All domestic invoices via SdI, often CAdES `.p7m`, sometimes lots. `peppol-bis3` with AGID extension for public-sector ordering.

## Mapping notes for the `fatturapa` parser family

- Phase 2. Covers: FatturaPA, semplificata. Child elements are unqualified (no namespace). Several `FatturaElettronicaBody` per file. Natura → VAT category, RT0x → withholdings, cassa previdenziale → charge + `extensions.it`. SdI ID from the separate metadata file. Done: see `src/parsers/fatturapa.ts` (FPR12/FPA12 and FSM10; TD04/TD08 are credit notes; split payment → `totals.splitPaymentVat`; bollo → `otherTaxes` + `extensions.it.stampDuty`).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a FatturaPA file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
