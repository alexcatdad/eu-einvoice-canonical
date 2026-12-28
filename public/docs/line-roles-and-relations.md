# Line roles and relations

Many invoices mix real items with lines that only describe or adjust other lines (a heading, "Utförande enligt anbud 5150", "8% Materialpåslag"). With `convert(bytes, name, undefined, { relations: true })` every invoice gets two extra fields beside `lines`; the lines and totals are never changed:

```
lineRoles: { '1': 'heading', '2': 'description', '3': 'description', '4': 'item', '5': 'surcharge', '6': 'item' }
relations: [
  { from: '5', to: ['4'], type: 'markup', rate: '8', method: 'arithmetic', confidence: 'proven' },
  { from: '1', to: ['4', '5', '6'], type: 'heading', method: 'rule', confidence: 'review' },
]
```

- **Descriptors** have zero amount, quantity and price. The rule treats a run of them as a possible heading for the priced lines after it, until the next run or a change of order reference (`line.national.orderReference`, when a parser sets it). This grouping is inferred and always marked `confidence: 'review'`.
- **Percentage lines**: the rate is read from the text (`10%`, `10 %`, `10,5%`) and the earlier lines of the group are searched, with exact decimals, for the set whose net amounts times the rate equal the line's amount: contiguous runs first, then subsets of up to four of the twelve nearest lines. One match is `proven`. Several matches, or none, add `LINE-RELATION-AMBIGUOUS` or `LINE-RELATION-UNMATCHED` to `source.warnings` and record no relation.
- Also found: line allowances whose base amount is another line (`allowance-base`), notes naming another line (`note-reference`), and shared item ids or order-line references (`same-item`, `same-order-line`, always `review`).
- `method` says how a relation was found (`rule`, `arithmetic` or `model`), not whether it is correct. `confidence` is `proven`, `likely` or `review`; an absent value means unspecified confidence. Deterministic rules can still infer the wrong relationship, so heading relations require review.

The browser converter’s **Lines** tab exports selected canonical JSON for a model and validates pasted annotation responses. Imported annotations stay separate from the invoice and are marked unreviewed; the converter makes no model request. See [canonical line annotations](https://eu-einvoice-canonical.escu.dev/docs/line-annotations/) for the prompt, settings, examples and schema.

The separate [evaluation page](https://eu-einvoice-canonical.escu.dev/eval/) (`site/eval.ts`) retains the original browser-model integration (`site/model.ts`: WebLLM with Qwen3, or Chrome's Gemini Nano). It scores the rules and models on the labelled set in `src/relations/labelled.ts` and records accuracy, time, download size and memory. Its legacy `applyModelLabels(invoice, labeller)` merges output without overriding a rule and marks model relations `method: 'model'`, `confidence: 'review'`.

For a separate, provider-independent consumer example, see [canonical line annotations](https://eu-einvoice-canonical.escu.dev/docs/line-annotations/). It uses HuJSON for human-edited assets, standard JSON for model requests, and strict validation of complete annotation responses. It preserves the source invoice and represents unresolved roles and subjects separately; it does not replace the existing relation rules.



## Related

- [Line labelling evaluation: rules against language models](https://eu-einvoice-canonical.escu.dev/eval/)
- [Try it in the converter](https://eu-einvoice-canonical.escu.dev/)
