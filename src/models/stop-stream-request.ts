import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopStreamRequest = {
  /** ARN of the channel for which the stream is to be stopped. */
  channelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopStreamRequestSchema: Schema<StopStreamRequest> = s.object<StopStreamRequest>(
  {
    channelArn: s.string(),
  },
  { additionalProperties: s.json() },
);
