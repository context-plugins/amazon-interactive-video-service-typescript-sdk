import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import {
  exchangedParticipantTokenSchema,
  type ExchangedParticipantToken,
} from "./exchanged-participant-token.js";

export type Event = {
  /** The name of the event. */
  name?: string;
  /** Unique identifier for the participant who triggered the event. This is assigned by IVS. */
  participantId?: string;
  /** ISO 8601 timestamp (returned as a string) for when the event occurred. */
  eventTime?: Date;
  /**
   * Unique identifier for the remote participant. For a subscribe event, this is the publisher. For
   * a publish or join event, this is null. This is assigned by IVS.
   */
  remoteParticipantId?: string;
  /**
   * If the event is an error event, the error code is provided to give insight into the specific
   * error that occurred. If the event is not an error event, this field is null. B_FRAME_PRESENT —
   * The participant's stream includes B-frames. For details, see IVS RTMP Publishing.
   * BITRATE_EXCEEDED — The participant exceeded the maximum supported bitrate. For details, see
   * Service Quotas. INSUFFICIENT_CAPABILITIES — The participant tried to take an action that the
   * participant’s token is not allowed to do. For details on participant capabilities, see the
   * capabilities field in CreateParticipantToken. INTERNAL
   */
  errorCode?: ErrorCode;
  /**
   * ARN of the stage where the participant is replicated. Applicable only if the event name is
   * REPLICATION_STARTED or REPLICATION_STOPPED.
   */
  destinationStageArn?: string;
  /**
   * ID of the session within the destination stage. Applicable only if the event name is
   * REPLICATION_STARTED or REPLICATION_STOPPED.
   */
  destinationSessionId?: string;
  /**
   * If true, this indicates the participantId is a replicated participant. If this is a subscribe
   * event, then this flag refers to remoteParticipantId. Default: false.
   */
  replica?: boolean;
  previousToken?: ExchangedParticipantToken;
  newToken?: ExchangedParticipantToken;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    name: s.optional(s.string()),
    participantId: s.optional(s.string()),
    eventTime: s.optional(s.dateTime()),
    remoteParticipantId: s.optional(s.string()),
    errorCode: s.optional(s.lazy(() => errorCodeSchema)),
    destinationStageArn: s.optional(s.string()),
    destinationSessionId: s.optional(s.string()),
    replica: s.optional(s.boolean()),
    previousToken: s.optional(s.lazy(() => exchangedParticipantTokenSchema)),
    newToken: s.optional(s.lazy(() => exchangedParticipantTokenSchema)),
  },
  { additionalProperties: s.json() },
);
