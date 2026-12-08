import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type GetStageResponse = {
  stage?: Stage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStageResponseSchema: Schema<GetStageResponse> = s.object<GetStageResponse>(
  {
    stage: s.optional(s.lazy(() => stageSchema)),
  },
  { additionalProperties: s.json() },
);
