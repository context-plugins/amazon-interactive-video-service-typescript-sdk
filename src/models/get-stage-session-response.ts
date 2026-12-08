import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSessionSchema, type StageSession } from "./stage-session.js";

export type GetStageSessionResponse = {
  stageSession?: StageSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStageSessionResponseSchema: Schema<GetStageSessionResponse> =
  s.object<GetStageSessionResponse>(
    {
      stageSession: s.optional(s.lazy(() => stageSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
