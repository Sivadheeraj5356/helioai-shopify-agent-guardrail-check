#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { checkShopifyAgent } from "./guardrail-check.js";

const [agentPath] = process.argv.slice(2);
if (!agentPath) {
  console.error("Usage: npm run check -- <shopify-agent.json>");
  process.exit(1);
}

const agent = JSON.parse(await readFile(agentPath, "utf8"));
const report = checkShopifyAgent(agent);
console.log(`Shopify agent guardrail readiness: ${report.score} (${report.ready ? "ready" : "needs work"})`);
for (const check of report.checks) {
  console.log(`${check.passed ? "PASS" : "FAIL"} ${check.id}: ${check.label}`);
  if (!check.passed) console.log(`  Next: ${check.fix}`);
}
