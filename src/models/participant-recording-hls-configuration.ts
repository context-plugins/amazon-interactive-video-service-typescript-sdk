import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantRecordingHlsConfiguration = {
  /**
   * Defines the target duration for recorded segments generated when recording a stage participant.
   * Segments may have durations longer than the specified value when needed to ensure each segment
   * begins with a keyframe. Default: 6.
   */
  targetSegmentDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantRecordingHlsConfigurationSchema: Schema<ParticipantRecordingHlsConfiguration> =
  s.object<ParticipantRecordingHlsConfiguration>(
    {
      targetSegmentDurationSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
