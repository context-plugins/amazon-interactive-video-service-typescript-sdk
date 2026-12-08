import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantTokenSchema, type ParticipantToken } from "./participant-token.js";
import { stageSchema, type Stage } from "./stage.js";

export type CreateStageResponse = {
  stage?: Stage;
  /**
   * Participant tokens attached to the stage. These correspond to the participants in the request.
   */
  participantTokens?: ParticipantToken[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStageResponseSchema: Schema<CreateStageResponse> = s.object<CreateStageResponse>(
  {
    stage: s.optional(s.lazy(() => stageSchema)),
    participantTokens: s.optional(s.array(s.lazy(() => participantTokenSchema))),
  },
  { additionalProperties: s.json() },
);
