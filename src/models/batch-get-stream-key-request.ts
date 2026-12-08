import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetStreamKeyRequest = {
  /** Array of ARNs, one per stream key. */
  arns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetStreamKeyRequestSchema: Schema<BatchGetStreamKeyRequest> =
  s.object<BatchGetStreamKeyRequest>(
    {
      arns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
