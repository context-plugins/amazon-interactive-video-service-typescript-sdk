import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStreamKeyRequest = {
  /** ARN of the stream key to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStreamKeyRequestSchema: Schema<DeleteStreamKeyRequest> = s.object<DeleteStreamKeyRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
