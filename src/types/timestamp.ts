/* ─── Unified Timestamp Model ─── */

export type TimestampConfidence = "high" | "medium" | "low";

export type TimestampSource =
  | "provider_timestamp"
  | "system_received"
  | "user_input"
  | "estimated";

export type EntrySource =
  | "manual"
  | "mpesa"
  | "bank"
  | "receipt"
  | "statement"
  | "other";

/** Metadata attached to every financial event */
export interface TimestampMeta {
  /** ISO 8601 timezone-aware datetime */
  occurred_at: string;
  /** IANA timezone identifier, e.g. "Africa/Nairobi" */
  timezone: string;
  occurred_at_confidence: TimestampConfidence;
  timestamp_source: TimestampSource;
  source: EntrySource;
}

/** Import metadata (parse-only — no raw artifacts stored) */
export interface ImportMeta {
  import_id: string;
  parsed_at: string;
  extraction_confidence: TimestampConfidence;
  parser_version: string;
}

/* ─── Helper: build a TimestampMeta for manual entry ─── */

/**
 * Creates a TimestampMeta for a manual entry.
 * - Date is required, time is optional.
 * - If date is today and no time given → uses current time.
 * - Otherwise defaults to 12:00.
 */
export function buildManualTimestamp(
  date: string,
  timezone: string,
  time?: string
): TimestampMeta {
  const today = new Date().toISOString().slice(0, 10);
  const isToday = date === today;

  let hours = 12;
  let minutes = 0;

  if (time) {
    const [h, m] = time.split(":").map(Number);
    hours = h;
    minutes = m;
  } else if (isToday) {
    const now = new Date();
    hours = now.getHours();
    minutes = now.getMinutes();
  }

  // Build a timezone-aware ISO string
  const dt = new Date(`${date}T${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`);
  const occurred_at = dt.toISOString();

  return {
    occurred_at,
    timezone,
    occurred_at_confidence: "low",
    timestamp_source: time ? "user_input" : "estimated",
    source: "manual",
  };
}
