# TEAPPSXML

- Format id: `teappsxml`
- Countries: Finland (FI)
- Status: in active use
- Parser: `teappsxml` family, converts to canonical JSON

Finnish operator format (TietoEVRY).

## Where you will receive it

- **FI**: `finvoice`, `teappsxml`, `peppol-bis3`. Finvoice usually follows a SOAP envelope in the same file and is often ISO-8859-15.

## Mapping notes for the `teappsxml` parser family

- Phase 3. Covers: Legacy and low-volume (`cfdi` is Mexican, see above). Svefaktura follows SFTI's "Mapping of Svefaktura 1.0 onto EN 16931-1" (see `src/parsers/svefaktura.ts`).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a TEAPPSXML file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
