import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePublicKeyRequest = {
  /** ARN of the public key to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePublicKeyRequestSchema: Schema<DeletePublicKeyRequest> = s.object<DeletePublicKeyRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
