import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";
import { streamKeySchema, type StreamKey } from "./stream-key.js";

export type CreateChannelResponse = {
  channel?: Channel;
  streamKey?: StreamKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChannelResponseSchema: Schema<CreateChannelResponse> = s.object<CreateChannelResponse>(
  {
    channel: s.optional(s.lazy(() => channelSchema)),
    streamKey: s.optional(s.lazy(() => streamKeySchema)),
  },
  { additionalProperties: s.json() },
);
