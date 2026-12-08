import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStreamKeyRequest = {
  /** ARN for the stream key to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamKeyRequestSchema: Schema<GetStreamKeyRequest> = s.object<GetStreamKeyRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
