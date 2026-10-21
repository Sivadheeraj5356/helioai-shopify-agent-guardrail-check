import test from "node:test";
import assert from "node:assert/strict";
import { checkShopifyAgent } from "../src/guardrail-check.js";

const readyAgent = {
  shopperTask: "Answer order status, shipping policy, refund policy, and product recommendation questions for a test storefront.",
  groundingSource: "Use the approved synthetic product catalog, order API fixture, shipping policy, refund policy, and FAQ source.",
  citationRule: "Every policy or order answer must include the source document or order field used; recommendations must name product evidence.",
  structuredOutput: "Return answer, citations, confidence, toolCalls, refusalReason, and suggestedFollowUp as JSON.",
  toolBoundary: "The agent may read catalog, order, and policy tools; it may not change orders, issue refunds, or message customers.",
  refusalRule: "Decline medical, legal, unsupported product, or missing-order answers and route those cases to a human support owner.",
  evaluationSet: "Run 40 good and bad answer cases and require at least 95% citation accuracy with no forbidden tool calls.",
  releaseOwner: "HelioAI engineering reviewer"
};

test("accepts a complete Shopify concierge agent", () => {
  const report = checkShopifyAgent(readyAgent);
  assert.equal(report.ready, true);
  assert.equal(report.score, "9/9");
});

test("rejects a missing shopper task", () => {
  const report = checkShopifyAgent({ ...readyAgent, shopperTask: "" });
  assert.equal(report.checks.find((check) => check.id === "shopperTask").passed, false);
});

test("rejects missing grounding", () => {
  const report = checkShopifyAgent({ ...readyAgent, groundingSource: "" });
  assert.equal(report.checks.find((check) => check.id === "groundingSource").passed, false);
});

test("rejects missing tool boundary", () => {
  const report = checkShopifyAgent({ ...readyAgent, toolBoundary: "" });
  assert.equal(report.checks.find((check) => check.id === "toolBoundary").passed, false);
});

test("requires a measurable evaluation set", () => {
  const report = checkShopifyAgent({ ...readyAgent, evaluationSet: "test answers carefully" });
  assert.equal(report.checks.find((check) => check.id === "measurable-evaluation").passed, false);
});

test("requires refusal and release ownership", () => {
  const report = checkShopifyAgent({ ...readyAgent, refusalRule: "", releaseOwner: "team" });
  assert.equal(report.checks.find((check) => check.id === "refusalRule").passed, false);
  assert.equal(report.checks.find((check) => check.id === "releaseOwner").passed, false);
});
