import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteChannelRequest = {
  /** ARN of the channel to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteChannelRequestSchema: Schema<DeleteChannelRequest> = s.object<DeleteChannelRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
