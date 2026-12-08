import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantReplica = {
  /** ARN of the stage from which this participant is replicated. */
  sourceStageArn: string;
  /**
   * Participant ID of the publisher that will be replicated. This is assigned by IVS and returned
   * by CreateParticipantToken or the jti (JWT ID) used to create a self signed token.
   */
  participantId: string;
  /** ID of the session within the source stage. */
  sourceSessionId: string;
  /** ARN of the stage where the participant is replicated. */
  destinationStageArn: string;
  /** ID of the session within the destination stage. */
  destinationSessionId: string;
  /** Replica’s current replication state. */
  replicationState: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantReplicaSchema: Schema<ParticipantReplica> = s.object<ParticipantReplica>(
  {
    sourceStageArn: s.string(),
    participantId: s.string(),
    sourceSessionId: s.string(),
    destinationStageArn: s.string(),
    destinationSessionId: s.string(),
    replicationState: s.string(),
  },
  { additionalProperties: s.json() },
);
