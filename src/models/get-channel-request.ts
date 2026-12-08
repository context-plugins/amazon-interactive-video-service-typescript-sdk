import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetChannelRequest = {
  /** ARN of the channel for which the configuration is to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getChannelRequestSchema: Schema<GetChannelRequest> = s.object<GetChannelRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
