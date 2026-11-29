import { RuntimeContextManager } from "../../src/core/context.ts";
import { RuntimeError } from "../../src/core/errors.ts";
import { RuntimeLogger } from "../../src/observability/logger.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

Deno.test("task contexts are isolated and independently cancellable", () => {
  const manager = new RuntimeContextManager();
  const first = manager.create("task-a", { purpose: "first" });
  const second = manager.create("task-b", { purpose: "second" });

  manager.cancel("task-a");

  assert(first.signal.aborted, "first context should be cancelled");
  assert(!second.signal.aborted, "second context should remain active");
  assert(manager.get("task-b").metadata.purpose === "second", "metadata should remain task-local");
});

Deno.test("duplicate task context IDs are rejected", () => {
  const manager = new RuntimeContextManager();
  manager.create("duplicate");
  let rejected = false;
  try {
    manager.create("duplicate");
  } catch (error) {
    rejected = error instanceof RuntimeError && error.code === "RUNTIME_CONTEXT_ALREADY_EXISTS";
  }
  assert(rejected, "duplicate context must be rejected");
});

Deno.test("missing context lookup fails with a typed error", () => {
  const manager = new RuntimeContextManager();
  let rejected = false;
  try {
    manager.get("missing");
  } catch (error) {
    rejected = error instanceof RuntimeError && error.code === "RUNTIME_CONTEXT_NOT_FOUND";
  }
  assert(rejected, "missing context must return a typed error");
});

Deno.test("logger redacts sensitive attribute keys recursively", () => {
  const records: Array<{ attributes: Readonly<Record<string, unknown>> }> = [];
  const logger = new RuntimeLogger((record) => records.push(record), () => new Date("2026-11-29T00:00:00.000Z"));
  logger.info("test.event", {
    accessToken: "do-not-log",
    nested: { api_key: "also-secret", safe: "visible" },
  });

  const attributes = records[0]?.attributes;
  assert(attributes?.accessToken === "[REDACTED]", "top-level token should be redacted");
  const nested = attributes?.nested as Record<string, unknown>;
  assert(nested.api_key === "[REDACTED]", "nested API key should be redacted");
  assert(nested.safe === "visible", "non-sensitive values should remain");
});

Deno.test("task metadata is cloned and deeply frozen", () => {
  const manager = new RuntimeContextManager();
  const source = { nested: { label: "before" } };
  const context = manager.create("metadata-task", source);

  source.nested.label = "after";
  const nested = context.metadata.nested as { label: string };

  assert(nested.label === "before", "context metadata must not share caller-owned objects");
  let mutationRejected = false;
  try {
    nested.label = "mutated";
  } catch {
    mutationRejected = true;
  }
  assert(mutationRejected || nested.label === "before", "nested metadata must remain immutable");
});
