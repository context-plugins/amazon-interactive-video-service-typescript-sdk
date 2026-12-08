import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListParticipantEventsRequest = {
  /** Stage ARN. */
  stageArn: string;
  /** ID of a session within the stage. */
  sessionId: string;
  /**
   * Unique identifier for this participant. This is assigned by IVS and returned by
   * CreateParticipantToken.
   */
  participantId: string;
  /**
   * The first participant event to retrieve. This is used for pagination; see the nextToken
   * response field.
   */
  nextToken?: string;
  /** Maximum number of results to return. Default: 50. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listParticipantEventsRequestSchema: Schema<ListParticipantEventsRequest> =
  s.object<ListParticipantEventsRequest>(
    {
      stageArn: s.string(),
      sessionId: s.string(),
      participantId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
