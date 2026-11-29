import { RuntimeError } from "../core/errors.ts";

export interface RuntimeConfig {
  readonly filesystem: {
    readonly readOnly: boolean;
    readonly allowedPaths: readonly string[];
  };
  readonly network: {
    readonly enabled: boolean;
    readonly allowedHosts: readonly string[];
  };
  readonly environment: {
    readonly enabled: boolean;
    readonly allowedVariables: readonly string[];
  };
  readonly subprocess: {
    readonly enabled: boolean;
  };
  readonly ffi: {
    readonly enabled: boolean;
  };
  readonly persistence: {
    readonly enabled: boolean;
  };
  readonly shutdownTimeoutMs: number;
}

export type RuntimeConfigOverrides = {
  filesystem?: Partial<RuntimeConfig["filesystem"]>;
  network?: Partial<RuntimeConfig["network"]>;
  environment?: Partial<RuntimeConfig["environment"]>;
  subprocess?: Partial<RuntimeConfig["subprocess"]>;
  ffi?: Partial<RuntimeConfig["ffi"]>;
  persistence?: Partial<RuntimeConfig["persistence"]>;
  shutdownTimeoutMs?: number;
};

export const DEFAULT_RUNTIME_CONFIG: RuntimeConfig = Object.freeze({
  filesystem: Object.freeze({ readOnly: true, allowedPaths: Object.freeze([]) }),
  network: Object.freeze({ enabled: false, allowedHosts: Object.freeze([]) }),
  environment: Object.freeze({ enabled: false, allowedVariables: Object.freeze([]) }),
  subprocess: Object.freeze({ enabled: false }),
  ffi: Object.freeze({ enabled: false }),
  persistence: Object.freeze({ enabled: false }),
  shutdownTimeoutMs: 5_000,
});

const HOST_PATTERN = /^(?=.{1,253}$)[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?$/;
const ENV_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

function assertUniqueStrings(
  values: readonly string[],
  label: string,
  pattern?: RegExp,
): void {
  if (!Array.isArray(values)) {
    throw new RuntimeError("RUNTIME_CONFIG_INVALID", `${label} must be an array.`);
  }

  const seen = new Set<string>();
  for (const value of values) {
    if (typeof value !== "string" || value.trim() !== value || value.length === 0) {
      throw new RuntimeError("RUNTIME_CONFIG_INVALID", `${label} contains an invalid value.`);
    }
    if (pattern && !pattern.test(value)) {
      throw new RuntimeError("RUNTIME_CONFIG_INVALID", `${label} contains an invalid entry: ${value}`);
    }
    if (seen.has(value)) {
      throw new RuntimeError("RUNTIME_CONFIG_INVALID", `${label} contains a duplicate entry: ${value}`);
    }
    seen.add(value);
  }
}

export function createRuntimeConfig(
  overrides: RuntimeConfigOverrides = {},
): RuntimeConfig {
  const config: RuntimeConfig = {
    filesystem: {
      readOnly: overrides.filesystem?.readOnly ?? DEFAULT_RUNTIME_CONFIG.filesystem.readOnly,
      allowedPaths: [...(overrides.filesystem?.allowedPaths ?? DEFAULT_RUNTIME_CONFIG.filesystem.allowedPaths)],
    },
    network: {
      enabled: overrides.network?.enabled ?? DEFAULT_RUNTIME_CONFIG.network.enabled,
      allowedHosts: [...(overrides.network?.allowedHosts ?? DEFAULT_RUNTIME_CONFIG.network.allowedHosts)],
    },
    environment: {
      enabled: overrides.environment?.enabled ?? DEFAULT_RUNTIME_CONFIG.environment.enabled,
      allowedVariables: [
        ...(overrides.environment?.allowedVariables ?? DEFAULT_RUNTIME_CONFIG.environment.allowedVariables),
      ],
    },
    subprocess: {
      enabled: overrides.subprocess?.enabled ?? DEFAULT_RUNTIME_CONFIG.subprocess.enabled,
    },
    ffi: {
      enabled: overrides.ffi?.enabled ?? DEFAULT_RUNTIME_CONFIG.ffi.enabled,
    },
    persistence: {
      enabled: overrides.persistence?.enabled ?? DEFAULT_RUNTIME_CONFIG.persistence.enabled,
    },
    shutdownTimeoutMs: overrides.shutdownTimeoutMs ?? DEFAULT_RUNTIME_CONFIG.shutdownTimeoutMs,
  };

  validateRuntimeConfig(config);
  return Object.freeze({
    ...config,
    filesystem: Object.freeze({ ...config.filesystem, allowedPaths: Object.freeze([...config.filesystem.allowedPaths]) }),
    network: Object.freeze({ ...config.network, allowedHosts: Object.freeze([...config.network.allowedHosts]) }),
    environment: Object.freeze({
      ...config.environment,
      allowedVariables: Object.freeze([...config.environment.allowedVariables]),
    }),
    subprocess: Object.freeze({ ...config.subprocess }),
    ffi: Object.freeze({ ...config.ffi }),
    persistence: Object.freeze({ ...config.persistence }),
  });
}

export function validateRuntimeConfig(config: RuntimeConfig): void {
  if (typeof config.filesystem.readOnly !== "boolean" ||
    typeof config.network.enabled !== "boolean" ||
    typeof config.environment.enabled !== "boolean" ||
    typeof config.subprocess.enabled !== "boolean" ||
    typeof config.ffi.enabled !== "boolean" ||
    typeof config.persistence.enabled !== "boolean") {
    throw new RuntimeError("RUNTIME_CONFIG_INVALID", "Permission profile flags must be booleans.");
  }

  if (!Number.isSafeInteger(config.shutdownTimeoutMs) ||
    config.shutdownTimeoutMs < 1 ||
    config.shutdownTimeoutMs > 120_000) {
    throw new RuntimeError(
      "RUNTIME_CONFIG_INVALID",
      "shutdownTimeoutMs must be an integer between 1 and 120000.",
    );
  }

  assertUniqueStrings(config.filesystem.allowedPaths, "filesystem.allowedPaths");
  assertUniqueStrings(config.network.allowedHosts, "network.allowedHosts", HOST_PATTERN);
  assertUniqueStrings(config.environment.allowedVariables, "environment.allowedVariables", ENV_PATTERN);

  if (!config.network.enabled && config.network.allowedHosts.length > 0) {
    throw new RuntimeError(
      "RUNTIME_CONFIG_INVALID",
      "network.allowedHosts cannot be set while network access is disabled.",
    );
  }
  if (!config.environment.enabled && config.environment.allowedVariables.length > 0) {
    throw new RuntimeError(
      "RUNTIME_CONFIG_INVALID",
      "environment.allowedVariables cannot be set while environment access is disabled.",
    );
  }
}
