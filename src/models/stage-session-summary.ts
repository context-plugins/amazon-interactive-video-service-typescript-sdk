import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StageSessionSummary = {
  /** ID of the session within the stage. */
  sessionId?: string;
  /** ISO 8601 timestamp (returned as a string) when this stage session began. */
  startTime?: Date;
  /**
   * ISO 8601 timestamp (returned as a string) when the stage session ended. This is null if the
   * stage is active.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageSessionSummarySchema: Schema<StageSessionSummary> = s.object<StageSessionSummary>(
  {
    sessionId: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
