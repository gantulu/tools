import { createRuntimeConfig, type RuntimeConfig, type RuntimeConfigOverrides } from "../config/runtime-config.ts";
import { RuntimeLogger, type LogSink } from "../observability/logger.ts";
import { RuntimeError } from "./errors.ts";
import { RuntimeContextManager } from "./context.ts";
import { RuntimeLifecycle } from "./lifecycle.ts";
import type { RuntimeState } from "./runtime-state.ts";

export interface RuntimeOptions {
  readonly config?: RuntimeConfigOverrides;
  readonly logSink?: LogSink;
  readonly clock?: () => Date;
}

export class CustomPluginRuntime {
  readonly config: RuntimeConfig;
  readonly lifecycle = new RuntimeLifecycle();
  readonly contexts = new RuntimeContextManager();
  readonly logger: RuntimeLogger;

  constructor(options: RuntimeOptions = {}) {
    this.config = createRuntimeConfig(options.config);
    this.logger = new RuntimeLogger(options.logSink, options.clock);
  }

  get state(): RuntimeState {
    return this.lifecycle.state;
  }

  async start(): Promise<void> {
    if (this.state !== "created") {
      throw new RuntimeError(
        "RUNTIME_ALREADY_STARTED",
        `Runtime cannot start from state ${this.state}.`,
        { state: this.state },
      );
    }

    try {
      this.lifecycle.transition("initializing");
      this.logger.info("runtime.initializing");
      this.lifecycle.transition("validating");
      this.lifecycle.transition("loading");
      this.lifecycle.transition("ready");
      this.logger.info("runtime.ready", { state: this.state });
    } catch (cause) {
      if (this.state !== "failed" && this.state !== "stopped") {
        this.lifecycle.transition("failed");
      }
      this.logger.error("runtime.initialization_failed", {
        error: cause instanceof Error ? cause.message : "Unknown error",
      });
      throw new RuntimeError(
        "RUNTIME_INITIALIZATION_FAILED",
        "Runtime initialization failed.",
        undefined,
        { cause },
      );
    }
  }

  createTaskContext(
    taskId: string,
    metadata: Readonly<Record<string, unknown>> = {},
  ) {
    if (this.state !== "ready") {
      throw new RuntimeError(
        "RUNTIME_NOT_READY",
        "Task contexts can only be created while the runtime is ready.",
        { state: this.state },
      );
    }
    return this.contexts.create(taskId, metadata);
  }

  async shutdown(): Promise<void> {
    if (this.state !== "ready" && this.state !== "degraded") {
      if (this.state === "stopped") return;
      throw new RuntimeError(
        "RUNTIME_INVALID_TRANSITION",
        `Runtime cannot shut down from state ${this.state}.`,
        { state: this.state },
      );
    }

    this.lifecycle.transition("shutting_down");
    this.logger.info("runtime.shutting_down", { activeContexts: this.contexts.size });
    this.contexts.cancelAll();
    this.lifecycle.transition("stopped");
    this.logger.info("runtime.stopped");
  }
}
