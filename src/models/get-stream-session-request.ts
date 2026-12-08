import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStreamSessionRequest = {
  /** ARN of the channel resource */
  channelArn: string;
  /**
   * Unique identifier for a live or previously live stream in the specified channel. If no streamId
   * is provided, this returns the most recent stream session for the channel, if it exists.
   */
  streamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamSessionRequestSchema: Schema<GetStreamSessionRequest> =
  s.object<GetStreamSessionRequest>(
    {
      channelArn: s.string(),
      streamId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
