import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStageRequest = {
  /** ARN of the stage to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStageRequestSchema: Schema<DeleteStageRequest> = s.object<DeleteStageRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
