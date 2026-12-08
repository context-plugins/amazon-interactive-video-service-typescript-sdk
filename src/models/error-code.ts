import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the event is an error event, the error code is provided to give insight into the specific
 * error that occurred. If the event is not an error event, this field is null. B_FRAME_PRESENT —
 * The participant's stream includes B-frames. For details, see IVS RTMP Publishing.
 * BITRATE_EXCEEDED — The participant exceeded the maximum supported bitrate. For details, see
 * Service Quotas. INSUFFICIENT_CAPABILITIES — The participant tried to take an action that the
 * participant’s token is not allowed to do. For details on participant capabilities, see the
 * capabilities field in CreateParticipantToken. INTERNAL
 */
export const ErrorCode = {
  InsufficientCapabilities: "INSUFFICIENT_CAPABILITIES",
  QuotaExceeded: "QUOTA_EXCEEDED",
  PublisherNotFound: "PUBLISHER_NOT_FOUND",
  BitrateExceeded: "BITRATE_EXCEEDED",
  ResolutionExceeded: "RESOLUTION_EXCEEDED",
  StreamDurationExceeded: "STREAM_DURATION_EXCEEDED",
  InvalidAudioCodec: "INVALID_AUDIO_CODEC",
  InvalidVideoCodec: "INVALID_VIDEO_CODEC",
  InvalidProtocol: "INVALID_PROTOCOL",
  InvalidStreamKey: "INVALID_STREAM_KEY",
  ReuseOfStreamKey: "REUSE_OF_STREAM_KEY",
  BFramePresent: "B_FRAME_PRESENT",
  InvalidInput: "INVALID_INPUT",
  InternalServerException: "INTERNAL_SERVER_EXCEPTION",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
