# Svefaktura 1.0

- Format id: `svefaktura-1`
- Countries: Sweden (SE)
- Status: legacy: superseded but still sent
- Parser: `svefaktura` family, converts to canonical JSON

Withdrawn by SFTI in 2021 but still used B2B via operators.

## Where you will receive it

- **SE**: `peppol-bis3`, legacy `svefaktura-1`

## Mapping notes for the `svefaktura` parser family

- Phase 3. Covers: Legacy and low-volume (`cfdi` is Mexican, see above). Svefaktura follows SFTI's "Mapping of Svefaktura 1.0 onto EN 16931-1" (see `src/parsers/svefaktura.ts`).

The same parser family handles the formats listed in [Build order and mapping notes](https://eu-einvoice-canonical.escu.dev/docs/build-order/).

## Check it

- Drop a Svefaktura 1.0 file into the [browser converter](https://eu-einvoice-canonical.escu.dev/) to get canonical JSON; nothing is uploaded.
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/): fixtures, real samples, mapping source and validation for this format.
- Output shape: [canonical-invoice.v1.schema.json](https://eu-einvoice-canonical.escu.dev/schemas/canonical-invoice.v1.schema.json).

## Related

- [All supported formats](https://eu-einvoice-canonical.escu.dev/docs/formats/)
- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
