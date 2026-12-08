import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type Participant = {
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
  /**
   * Application-provided attributes to encode into the token and attach to a stage. Map keys and
   * values can contain UTF-8 encoded text. The maximum length of this field is 1 KB total. This
   * field is exposed to all stage participants and should not be used for personally identifying,
   * confidential, or sensitive information.
   */
  attributes?: Record<string, string>;
  /** Whether the participant ever published to the stage session. */
  published?: boolean;
  /** The participant’s Internet Service Provider. */
  ispName?: string;
  /** The participant’s operating system. */
  osName?: string;
  /** The participant’s operating system version. */
  osVersion?: string;
  /** The participant’s browser. */
  browserName?: string;
  /** The participant’s browser version. */
  browserVersion?: string;
  /** The participant’s SDK version. */
  sdkVersion?: string;
  /**
   * Name of the S3 bucket to where the participant is being recorded, if individual participant
   * recording is enabled, or "" (empty string), if recording is not enabled.
   */
  recordingS3BucketName?: string;
  /**
   * S3 prefix of the S3 bucket where the participant is being recorded, if individual participant
   * recording is enabled, or "" (empty string), if recording is not enabled. If individual
   * participant recording merge is enabled, and if a stage publisher disconnects from a stage and
   * then reconnects, IVS tries to record to the same S3 prefix as the previous session. See Merge
   * Fragmented Individual Participant Recordings.
   */
  recordingS3Prefix?: string;
  /** The participant’s recording state. */
  recordingState?: string;
  /** Type of ingest protocol that the participant employs for broadcasting. */
  protocol?: Protocol;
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

export const participantSchema: Schema<Participant> = s.object<Participant>(
  {
    participantId: s.optional(s.string()),
    userId: s.optional(s.string()),
    state: s.optional(s.string()),
    firstJoinTime: s.optional(s.dateTime()),
    attributes: s.optional(s.record(s.string(), s.string())),
    published: s.optional(s.boolean()),
    ispName: s.optional(s.string()),
    osName: s.optional(s.string()),
    osVersion: s.optional(s.string()),
    browserName: s.optional(s.string()),
    browserVersion: s.optional(s.string()),
    sdkVersion: s.optional(s.string()),
    recordingS3BucketName: s.optional(s.string()),
    recordingS3Prefix: s.optional(s.string()),
    recordingState: s.optional(s.string()),
    protocol: s.optional(s.lazy(() => protocolSchema)),
    replicationType: s.optional(s.string()),
    replicationState: s.optional(s.string()),
    sourceStageArn: s.optional(s.string()),
    sourceSessionId: s.optional(s.string()),
    redundantIngest: s.optional(s.boolean()),
    ingestConfigurationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
