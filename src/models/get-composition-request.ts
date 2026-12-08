import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCompositionRequest = {
  /** ARN of the Composition resource. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCompositionRequestSchema: Schema<GetCompositionRequest> = s.object<GetCompositionRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
