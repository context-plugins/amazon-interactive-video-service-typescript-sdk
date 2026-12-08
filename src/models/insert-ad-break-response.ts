import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsertAdBreakResponse = {
  /** Unique identifier for the ad break that was inserted into the playlist. */
  adBreakId?: string;
  /** Target start time for the inserted ad break. */
  targetStartAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insertAdBreakResponseSchema: Schema<InsertAdBreakResponse> = s.object<InsertAdBreakResponse>(
  {
    adBreakId: s.optional(s.string()),
    targetStartAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
