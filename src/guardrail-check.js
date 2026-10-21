const REQUIRED_FIELDS = [
  ["shopperTask", "The agent names the shopper task it handles"],
  ["groundingSource", "The agent names the product, order, policy, or shipping source it may use"],
  ["citationRule", "The agent defines when an answer must cite or quote a source"],
  ["structuredOutput", "The agent defines the JSON fields it must return"],
  ["toolBoundary", "The agent defines which tools it may call and which actions are forbidden"],
  ["refusalRule", "The agent defines when it must decline or hand off instead of guessing"],
  ["evaluationSet", "The agent defines the good and bad answer test set"],
  ["releaseOwner", "The agent names the person who reviews quality before release"]
];

export function checkShopifyAgent(agent) {
  const checks = REQUIRED_FIELDS.map(([field, label]) => ({
    id: field,
    label,
    passed: typeof agent[field] === "string" && agent[field].trim().length >= 8,
    fix: `Add a specific ${field} entry before shipping this agent.`
  }));

  checks.push({
    id: "measurable-evaluation",
    label: "The evaluation set includes a numeric case count or quality threshold",
    passed: /\d/.test(agent.evaluationSet || ""),
    fix: "Add a numeric evaluation case count or pass threshold."
  });

  const passed = checks.filter((check) => check.passed).length;
  return {
    ready: passed === checks.length,
    score: `${passed}/${checks.length}`,
    checks
  };
}
