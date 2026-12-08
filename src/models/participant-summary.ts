import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantSummary = {
  /** Unique identifier for this participant, assigned by IVS. */
  participantId?: string;
  /**
   * Customer-assigned name to help identify the token; this can be used to link a participant to a
   * user in the customer’s own systems. This can be any UTF-8 encoded text. This field is exposed
   * to all stage participants and should not be used for personally identifying, confidential, or
   * sensitive information.
   */
  userId?: string;
  /** Whether the participant is connected to or disconnected from the stage. */
  state?: string;
  /**
   * ISO 8601 timestamp (returned as a string) when the participant first joined the stage session.
   */
  firstJoinTime?: Date;
  /** Whether the participant ever published to the stage session. */
  published?: boolean;
  /** The participant’s recording state. */
  recordingState?: string;
  /**
   * Indicates if the participant has been replicated to another stage or is a replica from another
   * stage. Default: NONE.
   */
  replicationType?: string;
  /** The participant's replication state. */
  replicationState?: string;
  /** Source stage ARN from which this participant is replicated, if replicationType is REPLICA. */
  sourceStageArn?: string;
  /** ID of the session within the source stage, if replicationType is REPLICA. */
  sourceSessionId?: string;
  /** Indicates whether redundant ingest is enabled for the participant. */
  redundantIngest?: boolean;
  /** The participant’s ingest configuration. */
  ingestConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantSummarySchema: Schema<ParticipantSummary> = s.object<ParticipantSummary>(
  {
    participantId: s.optional(s.string()),
    userId: s.optional(s.string()),
    state: s.optional(s.string()),
    firstJoinTime: s.optional(s.dateTime()),
    published: s.optional(s.boolean()),
    recordingState: s.optional(s.string()),
    replicationType: s.optional(s.string()),
    replicationState: s.optional(s.string()),
    sourceStageArn: s.optional(s.string()),
    sourceSessionId: s.optional(s.string()),
    redundantIngest: s.optional(s.boolean()),
    ingestConfigurationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
