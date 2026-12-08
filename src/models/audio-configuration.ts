import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioConfiguration = {
  /** Codec used for the audio encoding. */
  codec?: string;
  /** The expected ingest bitrate (bits per second). This is configured in the encoder. */
  targetBitrate?: number;
  /** Number of audio samples recorded per second. */
  sampleRate?: number;
  /** Number of audio channels. */
  channels?: number;
  /**
   * Name of the audio track (if the stream has an audio track). If multitrack is not enabled, this
   * is Track0 (the sole track).
   */
  track?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioConfigurationSchema: Schema<AudioConfiguration> = s.object<AudioConfiguration>(
  {
    codec: s.optional(s.string()),
    targetBitrate: s.optional(s.int()),
    sampleRate: s.optional(s.int()),
    channels: s.optional(s.int()),
    track: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
