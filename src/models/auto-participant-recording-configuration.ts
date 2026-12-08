import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaTypeSchema, type MediaType } from "./media-type.js";
import {
  participantRecordingHlsConfigurationSchema,
  type ParticipantRecordingHlsConfiguration,
} from "./participant-recording-hls-configuration.js";
import {
  participantThumbnailConfigurationSchema,
  type ParticipantThumbnailConfiguration,
} from "./participant-thumbnail-configuration.js";

export type AutoParticipantRecordingConfiguration = {
  /**
   * ARN of the StorageConfiguration resource to use for individual participant recording. Default:
   * "" (empty string, no storage configuration is specified). Individual participant recording
   * cannot be started unless a storage configuration is specified, when a Stage is created or
   * updated. To disable individual participant recording, set this to ""; other fields in this
   * object will get reset to their defaults when sending "".
   */
  storageConfigurationArn: string;
  /** Types of media to be recorded. Default: AUDIO_VIDEO. */
  mediaTypes?: MediaType[];
  thumbnailConfiguration?: ParticipantThumbnailConfiguration;
  /**
   * If a stage publisher disconnects and then reconnects within the specified interval, the
   * multiple recordings will be considered a single recording and merged together. The default
   * value is 0, which disables merging.
   */
  recordingReconnectWindowSeconds?: number;
  hlsConfiguration?: ParticipantRecordingHlsConfiguration;
  /**
   * Optional field to disable replica participant recording. If this is set to false when a
   * participant is a replica, replica participants are not recorded. Default: true.
   */
  recordParticipantReplicas?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoParticipantRecordingConfigurationSchema: Schema<AutoParticipantRecordingConfiguration> =
  s.object<AutoParticipantRecordingConfiguration>(
    {
      storageConfigurationArn: s.string(),
      mediaTypes: s.optional(s.array(s.lazy(() => mediaTypeSchema))),
      thumbnailConfiguration: s.optional(s.lazy(() => participantThumbnailConfigurationSchema)),
      recordingReconnectWindowSeconds: s.optional(s.int()),
      hlsConfiguration: s.optional(s.lazy(() => participantRecordingHlsConfigurationSchema)),
      recordParticipantReplicas: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
