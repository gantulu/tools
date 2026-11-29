export type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogRecord {
  readonly timestamp: string;
  readonly level: LogLevel;
  readonly event: string;
  readonly attributes: Readonly<Record<string, unknown>>;
}

export type LogSink = (record: LogRecord) => void;

const SENSITIVE_KEY = /authorization|token|secret|password|api[_-]?key|credential|cookie/i;

function redact(value: unknown, seen: WeakSet<object>): unknown {
  if (value === null || typeof value !== "object") {
    if (typeof value === "bigint") return value.toString();
    return value;
  }
  if (seen.has(value)) return "[Circular]";
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((entry) => redact(entry, seen));
  }

  const output: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    output[key] = SENSITIVE_KEY.test(key) ? "[REDACTED]" : redact(entry, seen);
  }
  return output;
}

export class RuntimeLogger {
  constructor(
    private readonly sink: LogSink = (record) => console.log(JSON.stringify(record)),
    private readonly clock: () => Date = () => new Date(),
  ) {}

  log(
    level: LogLevel,
    event: string,
    attributes: Readonly<Record<string, unknown>> = {},
  ): void {
    const safeAttributes = redact(attributes, new WeakSet<object>()) as Record<string, unknown>;
    const record = Object.freeze({
      timestamp: this.clock().toISOString(),
      level,
      event,
      attributes: Object.freeze(safeAttributes),
    });
    try {
      this.sink(record);
    } catch {
      // Observability failures must not change runtime control flow.
    }
  }

  debug(event: string, attributes?: Readonly<Record<string, unknown>>): void {
    this.log("debug", event, attributes);
  }

  info(event: string, attributes?: Readonly<Record<string, unknown>>): void {
    this.log("info", event, attributes);
  }

  warn(event: string, attributes?: Readonly<Record<string, unknown>>): void {
    this.log("warn", event, attributes);
  }

  error(event: string, attributes?: Readonly<Record<string, unknown>>): void {
    this.log("error", event, attributes);
  }
}
