import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopCompositionRequest = {
  /** ARN of the Composition. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopCompositionRequestSchema: Schema<StopCompositionRequest> = s.object<StopCompositionRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
