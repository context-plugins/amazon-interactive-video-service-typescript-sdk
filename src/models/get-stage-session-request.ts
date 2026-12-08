import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStageSessionRequest = {
  /** ARN of the stage for which the information is to be retrieved. */
  stageArn: string;
  /** ID of a session within the stage. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStageSessionRequestSchema: Schema<GetStageSessionRequest> = s.object<GetStageSessionRequest>(
  {
    stageArn: s.string(),
    sessionId: s.string(),
  },
  { additionalProperties: s.json() },
);
