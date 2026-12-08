import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartParticipantReplicationRequest = {
  /** ARN of the stage where the participant is publishing. */
  sourceStageArn: string;
  /** ARN of the stage to which the participant will be replicated. */
  destinationStageArn: string;
  /**
   * Participant ID of the publisher that will be replicated. This is assigned by IVS and returned
   * by CreateParticipantToken or the jti (JWT ID) used to create a self signed token.
   */
  participantId: string;
  /**
   * If the participant disconnects and then reconnects within the specified interval, replication
   * will continue to be ACTIVE. Default: 0.
   */
  reconnectWindowSeconds?: number;
  /**
   * Application-provided attributes to set on the replicated participant in the destination stage.
   * Map keys and values can contain UTF-8 encoded text. The maximum length of this field is 1 KB
   * total. This field is exposed to all stage participants and should not be used for personally
   * identifying, confidential, or sensitive information. These attributes are merged with any
   * attributes set for this participant when creating the token. If there is overlap in keys, the
   * values in these attributes are replaced.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startParticipantReplicationRequestSchema: Schema<StartParticipantReplicationRequest> =
  s.object<StartParticipantReplicationRequest>(
    {
      sourceStageArn: s.string(),
      destinationStageArn: s.string(),
      participantId: s.string(),
      reconnectWindowSeconds: s.optional(s.int()),
      attributes: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
