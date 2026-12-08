import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamSessionSummary = {
  /** Unique identifier for a live or previously live stream in the specified channel. */
  streamId?: string;
  /**
   * Time when the channel went live. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  startTime?: Date;
  /**
   * Time when the channel went offline. This is an ISO 8601 timestamp; note that this is returned
   * as a string. For live streams, this is NULL.
   */
  endTime?: Date;
  /** If true, this stream encountered a quota breach or failure. */
  hasErrorEvent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSessionSummarySchema: Schema<StreamSessionSummary> = s.object<StreamSessionSummary>(
  {
    streamId: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    hasErrorEvent: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
