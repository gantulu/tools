export type RuntimeErrorCode =
  | "RUNTIME_NOT_READY"
  | "RUNTIME_ALREADY_STARTED"
  | "RUNTIME_INVALID_TRANSITION"
  | "RUNTIME_CONFIG_INVALID"
  | "RUNTIME_CONTEXT_NOT_FOUND"
  | "RUNTIME_CONTEXT_INVALID"
  | "RUNTIME_CONTEXT_ALREADY_EXISTS"
  | "RUNTIME_CONTEXT_CANCELLED"
  | "RUNTIME_INITIALIZATION_FAILED";

export class RuntimeError extends Error {
  readonly code: RuntimeErrorCode;
  readonly details?: Readonly<Record<string, unknown>>;

  constructor(
    code: RuntimeErrorCode,
    message: string,
    details?: Readonly<Record<string, unknown>>,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "RuntimeError";
    this.code = code;
    this.details = details;
  }
}
