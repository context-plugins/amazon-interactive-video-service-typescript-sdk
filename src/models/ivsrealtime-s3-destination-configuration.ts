import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compositionThumbnailConfigurationSchema,
  type CompositionThumbnailConfiguration,
} from "./composition-thumbnail-configuration.js";
import {
  ivsrealtimeRecordingConfigurationSchema,
  type IvsrealtimeRecordingConfiguration,
} from "./ivsrealtime-recording-configuration.js";

export type IvsrealtimeS3DestinationConfiguration = {
  /** ARN of the StorageConfiguration where recorded videos will be stored. */
  storageConfigurationArn: string;
  /**
   * ARNs of the EncoderConfiguration resource. The encoder configuration and stage resources must
   * be in the same AWS account and region.
   */
  encoderConfigurationArns: string[];
  recordingConfiguration?: IvsrealtimeRecordingConfiguration;
  /**
   * A complex type that allows you to enable/disable the recording of thumbnails for a Composition
   * and modify the interval at which thumbnails are generated for the live session.
   */
  thumbnailConfigurations?: CompositionThumbnailConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivsrealtimeS3DestinationConfigurationSchema: Schema<IvsrealtimeS3DestinationConfiguration> =
  s.object<IvsrealtimeS3DestinationConfiguration>(
    {
      storageConfigurationArn: s.string(),
      encoderConfigurationArns: s.array(s.string()),
      recordingConfiguration: s.optional(s.lazy(() => ivsrealtimeRecordingConfigurationSchema)),
      thumbnailConfigurations: s.optional(s.array(s.lazy(() => compositionThumbnailConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
