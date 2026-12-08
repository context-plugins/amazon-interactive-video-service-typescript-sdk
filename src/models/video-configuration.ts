import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VideoConfiguration = {
  /**
   * (Deprecated) Indicates to the decoder the requirements for decoding the stream. For definitions
   * of the valid values, see the H.264 specification. This is populated only when
   * VideoConfiguration is part of the deprecated IngestConfiguration; otherwise, this is an empty
   * string.
   */
  avcProfile?: string;
  /**
   * (Deprecated) Indicates the degree of required decoder performance for a profile. Normally this
   * is set automatically by the encoder. For details, see the H.264 specification. This is
   * populated only when VideoConfiguration is part of the deprecated IngestConfiguration;
   * otherwise, this is an empty string.
   */
  avcLevel?: string;
  /** Codec used for the video encoding. */
  codec?: string;
  /** Software or hardware used to encode the video. */
  encoder?: string;
  /** The expected ingest bitrate (bits per second). This is configured in the encoder. */
  targetBitrate?: number;
  /** The expected ingest framerate. This is configured in the encoder. */
  targetFramerate?: number;
  /** Video-resolution height in pixels. */
  videoHeight?: number;
  /** Video-resolution width in pixels. */
  videoWidth?: number;
  /**
   * Indicates the degree of required decoder performance for a profile. Normally this is set
   * automatically by the encoder. When an AVC codec is used, this field has the same value as
   * avcLevel.
   */
  level?: string;
  /** Name of the video track. If multitrack is not enabled, this is Track0 (the sole track). */
  track?: string;
  /**
   * Indicates to the decoder the requirements for decoding the stream. When an AVC codec is used,
   * this field has the same value as avcProfile.
   */
  profile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoConfigurationSchema: Schema<VideoConfiguration> = s.object<VideoConfiguration>(
  {
    avcProfile: s.optional(s.string()),
    avcLevel: s.optional(s.string()),
    codec: s.optional(s.string()),
    encoder: s.optional(s.string()),
    targetBitrate: s.optional(s.int()),
    targetFramerate: s.optional(s.int()),
    videoHeight: s.optional(s.int()),
    videoWidth: s.optional(s.int()),
    level: s.optional(s.string()),
    track: s.optional(s.string()),
    profile: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
