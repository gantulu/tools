import { RuntimeError } from "./errors.ts";

export interface RuntimeTaskContext {
  readonly taskId: string;
  readonly createdAt: number;
  readonly signal: AbortSignal;
  readonly metadata: Readonly<Record<string, unknown>>;
}

interface ManagedTaskContext {
  readonly context: RuntimeTaskContext;
  readonly controller: AbortController;
}

export class RuntimeContextManager {
  readonly #contexts = new Map<string, ManagedTaskContext>();

  create(
    taskId: string,
    metadata: Readonly<Record<string, unknown>> = {},
  ): RuntimeTaskContext {
    if (!taskId.trim()) {
      throw new RuntimeError("RUNTIME_CONTEXT_NOT_FOUND", "taskId must be a non-empty string.");
    }
    if (this.#contexts.has(taskId)) {
      throw new RuntimeError(
        "RUNTIME_CONTEXT_ALREADY_EXISTS",
        `A context already exists for task ${taskId}.`,
        { taskId },
      );
    }

    const controller = new AbortController();
    const context: RuntimeTaskContext = Object.freeze({
      taskId,
      createdAt: Date.now(),
      signal: controller.signal,
      metadata: Object.freeze({ ...metadata }),
    });
    this.#contexts.set(taskId, { context, controller });
    return context;
  }

  get(taskId: string): RuntimeTaskContext {
    const managed = this.#contexts.get(taskId);
    if (!managed) {
      throw new RuntimeError(
        "RUNTIME_CONTEXT_NOT_FOUND",
        `No context exists for task ${taskId}.`,
        { taskId },
      );
    }
    return managed.context;
  }

  cancel(taskId: string, reason: string = "Task cancelled."): void {
    const managed = this.#contexts.get(taskId);
    if (!managed) {
      throw new RuntimeError(
        "RUNTIME_CONTEXT_NOT_FOUND",
        `No context exists for task ${taskId}.`,
        { taskId },
      );
    }
    if (!managed.controller.signal.aborted) {
      managed.controller.abort(new DOMException(reason, "AbortError"));
    }
  }

  cancelAll(reason: string = "Runtime shutting down."): void {
    for (const managed of this.#contexts.values()) {
      if (!managed.controller.signal.aborted) {
        managed.controller.abort(new DOMException(reason, "AbortError"));
      }
    }
  }

  delete(taskId: string): boolean {
    return this.#contexts.delete(taskId);
  }

  get size(): number {
    return this.#contexts.size;
  }
}
