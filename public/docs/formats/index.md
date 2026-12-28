# Supported e-invoice formats

Every format in the registry, with the countries that send it. Each page says how the format is detected and what the converter maps; the conformance checklist shows how well each one is tested.

| Format | Id | Countries | Status |
|---|---|---|---|
| [XRechnung (UBL)](https://eu-einvoice-canonical.escu.dev/docs/formats/xrechnung-ubl/) | `xrechnung-ubl` | DE | current |
| [NLCIUS (UBL)](https://eu-einvoice-canonical.escu.dev/docs/formats/nlcius-ubl/) | `nlcius-ubl` | NL | current |
| [RO e-Factura (CIUS-RO)](https://eu-einvoice-canonical.escu.dev/docs/formats/cius-ro/) | `cius-ro` | RO | current |
| [CIUS-PT](https://eu-einvoice-canonical.escu.dev/docs/formats/cius-pt/) | `cius-pt` | PT | current |
| [HR-CIUS (Fiskalizacija 2.0)](https://eu-einvoice-canonical.escu.dev/docs/formats/hr-cius/) | `hr-cius` | HR | current |
| [France CTC (UBL)](https://eu-einvoice-canonical.escu.dev/docs/formats/fr-ctc-ubl/) | `fr-ctc-ubl` | FR | current |
| [OIOUBL 3.0](https://eu-einvoice-canonical.escu.dev/docs/formats/oioubl-3/) | `oioubl-3` | DK | current |
| [Poland PEF (Peppol BIS 3 + PL extension)](https://eu-einvoice-canonical.escu.dev/docs/formats/pl-pef/) | `pl-pef` | PL | current |
| [Peppol BIS Billing 3.0](https://eu-einvoice-canonical.escu.dev/docs/formats/peppol-bis3/) | `peppol-bis3` | EU | current |
| [Peppol BIS Self-Billing 3.0](https://eu-einvoice-canonical.escu.dev/docs/formats/peppol-bis3-selfbilling/) | `peppol-bis3-selfbilling` | EU | current |
| [Peppol PINT Singapore (InvoiceNow)](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-sg/) | `pint-sg` | SG | current |
| [Peppol PINT Australia and New Zealand](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-aunz/) | `pint-aunz` | AU, NZ | current |
| [Peppol PINT Japan](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-jp/) | `pint-jp` | JP | current |
| [Peppol PINT Malaysia (MyInvois)](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-my/) | `pint-my` | MY | current |
| [Peppol PINT United Arab Emirates](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-ae/) | `pint-ae` | AE | current |
| [Peppol PINT Oman](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-om/) | `pint-om` | OM | current |
| [Peppol PINT EU](https://eu-einvoice-canonical.escu.dev/docs/formats/pint-eu/) | `pint-eu` | EU | current |
| [Peppol PINT (base and other jurisdictions)](https://eu-einvoice-canonical.escu.dev/docs/formats/peppol-pint/) | `peppol-pint` | EU | current |
| [Saudi ZATCA e-invoice (UBL, KSA profile)](https://eu-einvoice-canonical.escu.dev/docs/formats/zatca-ubl/) | `zatca-ubl` | SA | current |
| [UBL.BE](https://eu-einvoice-canonical.escu.dev/docs/formats/ubl-be/) | `ubl-be` | BE | legacy |
| [EN 16931 (UBL), no CIUS](https://eu-einvoice-canonical.escu.dev/docs/formats/en16931-ubl/) | `en16931-ubl` | EU | current |
| [Peppol BIS 2 / CEN BII (incl. Svefaktura BIS 5A, EHF 2)](https://eu-einvoice-canonical.escu.dev/docs/formats/peppol-bis2/) | `peppol-bis2` | EU | legacy |
| [OIOUBL 2.x](https://eu-einvoice-canonical.escu.dev/docs/formats/oioubl-2/) | `oioubl-2` | DK | legacy |
| [XRechnung (CII)](https://eu-einvoice-canonical.escu.dev/docs/formats/xrechnung-cii/) | `xrechnung-cii` | DE | current |
| [NLCIUS (CII)](https://eu-einvoice-canonical.escu.dev/docs/formats/nlcius-cii/) | `nlcius-cii` | NL | current |
| [France CTC (CII / Factur-X EXTENDED-CTC-FR)](https://eu-einvoice-canonical.escu.dev/docs/formats/fr-ctc-cii/) | `fr-ctc-cii` | FR | current |
| [Factur-X / ZUGFeRD 2.x](https://eu-einvoice-canonical.escu.dev/docs/formats/facturx/) | `facturx` | DE, FR | current |
| [EN 16931 (CII), no CIUS](https://eu-einvoice-canonical.escu.dev/docs/formats/en16931-cii/) | `en16931-cii` | EU | current |
| [ZUGFeRD 1.0](https://eu-einvoice-canonical.escu.dev/docs/formats/zugferd-1/) | `zugferd-1` | DE | legacy |
| [FatturaPA](https://eu-einvoice-canonical.escu.dev/docs/formats/fatturapa/) | `fatturapa` | IT | current |
| [FatturaPA semplificata](https://eu-einvoice-canonical.escu.dev/docs/formats/fatturapa-semplificata/) | `fatturapa-semplificata` | IT | current |
| [KSeF FA(2)/FA(3)/FA_RR](https://eu-einvoice-canonical.escu.dev/docs/formats/ksef/) | `ksef` | PL | current |
| [Facturae](https://eu-einvoice-canonical.escu.dev/docs/formats/facturae/) | `facturae` | ES | current |
| [ISDOC](https://eu-einvoice-canonical.escu.dev/docs/formats/isdoc/) | `isdoc` | CZ | current |
| [ebInterface](https://eu-einvoice-canonical.escu.dev/docs/formats/ebinterface/) | `ebinterface` | AT | current |
| [ebInterface 2.x](https://eu-einvoice-canonical.escu.dev/docs/formats/ebinterface-2/) | `ebinterface-2` | AT | legacy |
| [Finvoice](https://eu-einvoice-canonical.escu.dev/docs/formats/finvoice/) | `finvoice` | FI | current |
| [TEAPPSXML](https://eu-einvoice-canonical.escu.dev/docs/formats/teappsxml/) | `teappsxml` | FI | current |
| [Estonian e-invoice (e-arve)](https://eu-einvoice-canonical.escu.dev/docs/formats/e-arve/) | `e-arve` | EE | current |
| [eSLOG 2.0](https://eu-einvoice-canonical.escu.dev/docs/formats/eslog-2/) | `eslog-2` | SI | current |
| [eSLOG 1.6](https://eu-einvoice-canonical.escu.dev/docs/formats/eslog-1/) | `eslog-1` | SI | current |
| [Svefaktura 1.0](https://eu-einvoice-canonical.escu.dev/docs/formats/svefaktura-1/) | `svefaktura-1` | SE | legacy |
| [Greece myDATA invoice XML](https://eu-einvoice-canonical.escu.dev/docs/formats/gr-mydata/) | `gr-mydata` | GR | current |
| [Mexico CFDI 3.3 / 4.0](https://eu-einvoice-canonical.escu.dev/docs/formats/mx-cfdi/) | `mx-cfdi` | MX | current |

## Related

- [Conformance checklist](https://eu-einvoice-canonical.escu.dev/conformance/)
