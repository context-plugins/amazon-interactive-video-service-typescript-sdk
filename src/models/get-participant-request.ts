import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetParticipantRequest = {
  /** Stage ARN. */
  stageArn: string;
  /** ID of a session within the stage. */
  sessionId: string;
  /**
   * Unique identifier for the participant. This is assigned by IVS and returned by
   * CreateParticipantToken.
   */
  participantId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getParticipantRequestSchema: Schema<GetParticipantRequest> = s.object<GetParticipantRequest>(
  {
    stageArn: s.string(),
    sessionId: s.string(),
    participantId: s.string(),
  },
  { additionalProperties: s.json() },
);
