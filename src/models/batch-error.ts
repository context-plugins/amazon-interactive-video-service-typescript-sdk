import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchError = {
  /** ARN of an IVS resource; e.g., channel. */
  arn?: string;
  /** Error code. */
  code?: string;
  /** Error message, determined by the application. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchErrorSchema: Schema<BatchError> = s.object<BatchError>(
  {
    arn: s.optional(s.string()),
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
