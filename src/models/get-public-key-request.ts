import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPublicKeyRequest = {
  /** ARN of the public key for which the information is to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPublicKeyRequestSchema: Schema<GetPublicKeyRequest> = s.object<GetPublicKeyRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
