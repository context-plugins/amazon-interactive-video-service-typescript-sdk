import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopParticipantReplicationRequest = {
  /** ARN of the stage where the participant is publishing. */
  sourceStageArn: string;
  /** ARN of the stage where the participant has been replicated. */
  destinationStageArn: string;
  /**
   * Participant ID of the publisher that has been replicated. This is assigned by IVS and returned
   * by CreateParticipantToken or the jti (JWT ID) used to create a self signed token.
   */
  participantId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopParticipantReplicationRequestSchema: Schema<StopParticipantReplicationRequest> =
  s.object<StopParticipantReplicationRequest>(
    {
      sourceStageArn: s.string(),
      destinationStageArn: s.string(),
      participantId: s.string(),
    },
    { additionalProperties: s.json() },
  );
