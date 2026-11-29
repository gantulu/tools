import { CustomPluginRuntime } from "../../src/core/runtime.ts";
import { RuntimeError } from "../../src/core/errors.ts";
import { RuntimeLifecycle } from "../../src/core/lifecycle.ts";
import { isTerminalState } from "../../src/core/runtime-state.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

Deno.test("runtime starts through the required lifecycle states", async () => {
  const runtime = new CustomPluginRuntime({ logSink: () => {} });
  const observed: string[] = [];
  runtime.lifecycle.subscribe((next) => observed.push(next));

  await runtime.start();

  assert(runtime.state === "ready", "runtime should be ready");
  assert(
    observed.join(",") === "initializing,validating,loading,ready",
    "lifecycle order must be deterministic",
  );
});

Deno.test("runtime rejects task context creation before ready", () => {
  const runtime = new CustomPluginRuntime({ logSink: () => {} });
  let rejected = false;
  try {
    runtime.createTaskContext("early-task");
  } catch (error) {
    rejected = error instanceof RuntimeError && error.code === "RUNTIME_NOT_READY";
  }
  assert(rejected, "task creation before ready must be rejected");
});

Deno.test("runtime rejects a second start", async () => {
  const runtime = new CustomPluginRuntime({ logSink: () => {} });
  await runtime.start();
  let rejected = false;
  try {
    await runtime.start();
  } catch (error) {
    rejected = error instanceof RuntimeError && error.code === "RUNTIME_ALREADY_STARTED";
  }
  assert(rejected, "second start must be rejected");
});

Deno.test("terminal runtime states are immutable", () => {
  assert(isTerminalState("stopped"), "stopped must be terminal");
  assert(isTerminalState("failed"), "failed must be terminal");
  const lifecycle = new RuntimeLifecycle();
  lifecycle.transition("initializing");
  lifecycle.transition("validating");
  lifecycle.transition("loading");
  lifecycle.transition("ready");
  lifecycle.transition("shutting_down");
  lifecycle.transition("stopped");

  let rejected = false;
  try {
    lifecycle.transition("ready");
  } catch {
    rejected = true;
  }
  assert(rejected, "transition out of stopped must be rejected");
});

Deno.test("runtime shutdown cancels contexts and reaches stopped", async () => {
  const runtime = new CustomPluginRuntime({ logSink: () => {} });
  await runtime.start();
  const context = runtime.createTaskContext("shutdown-task");
  await runtime.shutdown();

  assert(runtime.state === "stopped", "runtime should stop");
  assert(context.signal.aborted, "shutdown should cancel active contexts");
});
