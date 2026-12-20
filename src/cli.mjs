import { requiresApproval } from "./approvals.mjs";
import { DEFAULT_BOTS } from "./bots.mjs";
import { MODEL_CATALOG } from "./models.mjs";

const cmd = process.argv[2] || "roster";
if (cmd === "check") {
  const action = process.argv[3] || "web-search";
  console.log(JSON.stringify({ action, requiresApproval: requiresApproval(action) }, null, 2));
} else {
  console.log(JSON.stringify({ release: "v0.1.212", bots: DEFAULT_BOTS, models: MODEL_CATALOG }, null, 2));
}
