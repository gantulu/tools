import {
  createRuntimeConfig,
  DEFAULT_RUNTIME_CONFIG,
} from "../../src/config/runtime-config.ts";
import { RuntimeError } from "../../src/core/errors.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

Deno.test("secure runtime defaults deny optional capabilities", () => {
  assert(DEFAULT_RUNTIME_CONFIG.filesystem.readOnly, "filesystem must be read-only");
  assert(!DEFAULT_RUNTIME_CONFIG.network.enabled, "network must be disabled");
  assert(!DEFAULT_RUNTIME_CONFIG.environment.enabled, "environment must be disabled");
  assert(!DEFAULT_RUNTIME_CONFIG.subprocess.enabled, "subprocess must be disabled");
  assert(!DEFAULT_RUNTIME_CONFIG.ffi.enabled, "FFI must be disabled");
  assert(!DEFAULT_RUNTIME_CONFIG.persistence.enabled, "persistence must be disabled");
});

Deno.test("explicit configuration is copied and validated", () => {
  const paths = ["/workspace/plugin"];
  const config = createRuntimeConfig({
    filesystem: { allowedPaths: paths },
    network: { enabled: true, allowedHosts: ["api.example.com"] },
    environment: { enabled: true, allowedVariables: ["PLUGIN_TOKEN"] },
  });

  paths.push("/unexpected");
  assert(config.filesystem.allowedPaths.length === 1, "config must not retain mutable input arrays");
  assert(config.network.allowedHosts[0] === "api.example.com", "host allowlist should be retained");
});

Deno.test("network hosts cannot be configured while network is disabled", () => {
  let rejected = false;
  try {
    createRuntimeConfig({ network: { allowedHosts: ["api.example.com"] } });
  } catch (error) {
    rejected = error instanceof RuntimeError && error.code === "RUNTIME_CONFIG_INVALID";
  }
  assert(rejected, "inconsistent network configuration must fail closed");
});

Deno.test("invalid host and environment entries are rejected", () => {
  for (const overrides of [
    { network: { enabled: true, allowedHosts: ["https://example.com"] } },
    { environment: { enabled: true, allowedVariables: ["BAD-NAME"] } },
  ]) {
    let rejected = false;
    try {
      createRuntimeConfig(overrides);
    } catch (error) {
      rejected = error instanceof RuntimeError && error.code === "RUNTIME_CONFIG_INVALID";
    }
    assert(rejected, "invalid allowlist entry must be rejected");
  }
});

Deno.test("shutdown timeout is bounded", () => {
  let rejected = false;
  try {
    createRuntimeConfig({ shutdownTimeoutMs: 0 });
  } catch (error) {
    rejected = error instanceof RuntimeError && error.code === "RUNTIME_CONFIG_INVALID";
  }
  assert(rejected, "invalid shutdown timeout must be rejected");
});
