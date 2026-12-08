import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type GetChannelResponse = {
  channel?: Channel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getChannelResponseSchema: Schema<GetChannelResponse> = s.object<GetChannelResponse>(
  {
    channel: s.optional(s.lazy(() => channelSchema)),
  },
  { additionalProperties: s.json() },
);
