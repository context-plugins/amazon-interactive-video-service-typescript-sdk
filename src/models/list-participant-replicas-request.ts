import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListParticipantReplicasRequest = {
  /** ARN of the stage where the participant is publishing. */
  sourceStageArn: string;
  /**
   * Participant ID of the publisher that has been replicated. This is assigned by IVS and returned
   * by CreateParticipantToken or the jti (JWT ID) used to create a self signed token.
   */
  participantId: string;
  /**
   * The first participant to retrieve. This is used for pagination; see the nextToken response
   * field.
   */
  nextToken?: string;
  /** Maximum number of results to return. Default: 50. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listParticipantReplicasRequestSchema: Schema<ListParticipantReplicasRequest> =
  s.object<ListParticipantReplicasRequest>(
    {
      sourceStageArn: s.string(),
      participantId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
