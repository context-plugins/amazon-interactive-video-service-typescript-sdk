import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsertAdBreakRequest = {
  /** ARN of the channel into which the ad break is inserted. */
  channelArn: string;
  /** Duration of the ad break, in seconds. */
  durationSeconds: number;
  /** Caller-specified unique identifier for the ad break to insert into the playlist. */
  adBreakId?: string;
  /** Target time at which the ad break starts. */
  targetStartAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insertAdBreakRequestSchema: Schema<InsertAdBreakRequest> = s.object<InsertAdBreakRequest>(
  {
    channelArn: s.string(),
    durationSeconds: s.int(),
    adBreakId: s.optional(s.string()),
    targetStartAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
