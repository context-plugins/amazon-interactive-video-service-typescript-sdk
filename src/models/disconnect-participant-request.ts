import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisconnectParticipantRequest = {
  /** ARN of the stage to which the participant is attached. */
  stageArn: string;
  /**
   * Identifier of the participant to be disconnected. IVS assigns this; it is returned by
   * CreateParticipantToken (for streams using WebRTC ingest) or CreateIngestConfiguration (for
   * streams using RTMP ingest).
   */
  participantId: string;
  /** Description of why this participant is being disconnected. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disconnectParticipantRequestSchema: Schema<DisconnectParticipantRequest> =
  s.object<DisconnectParticipantRequest>(
    {
      stageArn: s.string(),
      participantId: s.string(),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
