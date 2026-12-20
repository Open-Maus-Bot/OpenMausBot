const GATED_ACTIONS = new Set(["send-email", "shell-write", "git-push", "web-search"]);

export function requiresApproval(actionName) {
  return GATED_ACTIONS.has(actionName);
}
