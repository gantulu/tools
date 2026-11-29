import { RuntimeError } from "./errors.ts";
import {
  assertValidTransition,
  type RuntimeState,
} from "./runtime-state.ts";

export type RuntimeStateListener = (
  next: RuntimeState,
  previous: RuntimeState,
) => void;

export class RuntimeLifecycle {
  #state: RuntimeState = "created";
  readonly #listeners = new Set<RuntimeStateListener>();

  get state(): RuntimeState {
    return this.#state;
  }

  subscribe(listener: RuntimeStateListener): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  transition(next: RuntimeState): void {
    try {
      assertValidTransition(this.#state, next);
    } catch (cause) {
      throw new RuntimeError(
        "RUNTIME_INVALID_TRANSITION",
        cause instanceof Error ? cause.message : "Invalid runtime state transition.",
        { from: this.#state, to: next },
        { cause },
      );
    }

    const previous = this.#state;
    this.#state = next;
    for (const listener of this.#listeners) {
      listener(next, previous);
    }
  }
}
