import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationSummary = {
  /** Unique identifier for this destination, assigned by IVS. */
  id: string;
  /** State of the Composition Destination. */
  state: string;
  /**
   * UTC time of the destination start. This is an ISO 8601 timestamp; note that this is returned as
   * a string.
   */
  startTime?: Date;
  /**
   * UTC time of the destination end. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSummarySchema: Schema<DestinationSummary> = s.object<DestinationSummary>(
  {
    id: s.string(),
    state: s.string(),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
