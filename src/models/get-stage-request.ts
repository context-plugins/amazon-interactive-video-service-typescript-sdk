import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStageRequest = {
  /** ARN of the stage for which the information is to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStageRequestSchema: Schema<GetStageRequest> = s.object<GetStageRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
