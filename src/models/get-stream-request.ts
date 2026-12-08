import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStreamRequest = {
  /** Channel ARN for stream to be accessed. */
  channelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamRequestSchema: Schema<GetStreamRequest> = s.object<GetStreamRequest>(
  {
    channelArn: s.string(),
  },
  { additionalProperties: s.json() },
);
