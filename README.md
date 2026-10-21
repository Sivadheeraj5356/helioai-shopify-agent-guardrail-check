# HelioAI Shopify Agent Guardrail Check

A dependency-free Node.js checker for safe, controllable Shopify AI concierge work.

HelioAI's internship scope includes RAG, grounded answers with citations, structured outputs, tool calling, hallucination reduction, and guardrails for product, order, policy, shipping, and refund answers. This project makes an agent ready before release: shopper task, grounding source, citation rule, structured output, tool boundary, refusal rule, evaluation set, and release owner.

## Run

```bash
npm test
npm run check
```

The order-support example uses synthetic storefront data and contains no customer data.

## Output

The CLI prints `PASS` or `FAIL` for each guardrail. A failed item identifies the missing control; it does not invent product, order, or policy answers.
