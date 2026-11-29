export const RUNTIME_STATES = [
  "created",
  "initializing",
  "validating",
  "loading",
  "ready",
  "degraded",
  "shutting_down",
  "stopped",
  "failed",
] as const;

export type RuntimeState = (typeof RUNTIME_STATES)[number];

const TERMINAL_STATES = new Set<RuntimeState>(["stopped", "failed"]);

const ALLOWED_TRANSITIONS: Readonly<Record<RuntimeState, readonly RuntimeState[]>> = {
  created: ["initializing"],
  initializing: ["validating", "failed"],
  validating: ["loading", "failed"],
  loading: ["ready", "degraded", "failed"],
  ready: ["shutting_down"],
  degraded: ["shutting_down"],
  shutting_down: ["stopped", "failed"],
  stopped: [],
  failed: [],
};

export function canTransition(from: RuntimeState, to: RuntimeState): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function isTerminalState(state: RuntimeState): boolean {
  return TERMINAL_STATES.has(state);
}

export function assertValidTransition(from: RuntimeState, to: RuntimeState): void {
  if (!canTransition(from, to)) {
    throw new Error(`Invalid runtime state transition: ${from} -> ${to}`);
  }
}
