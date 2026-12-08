import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompositionRecordingHlsConfiguration = {
  /**
   * Defines the target duration for recorded segments generated when using composite recording.
   * Default: 2.
   */
  targetSegmentDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositionRecordingHlsConfigurationSchema: Schema<CompositionRecordingHlsConfiguration> =
  s.object<CompositionRecordingHlsConfiguration>(
    {
      targetSegmentDurationSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
