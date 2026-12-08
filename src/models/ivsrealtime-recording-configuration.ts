import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compositionRecordingHlsConfigurationSchema,
  type CompositionRecordingHlsConfiguration,
} from "./composition-recording-hls-configuration.js";

export type IvsrealtimeRecordingConfiguration = {
  hlsConfiguration?: CompositionRecordingHlsConfiguration;
  /** The recording format for storing a recording in Amazon S3. */
  format?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivsrealtimeRecordingConfigurationSchema: Schema<IvsrealtimeRecordingConfiguration> =
  s.object<IvsrealtimeRecordingConfiguration>(
    {
      hlsConfiguration: s.optional(s.lazy(() => compositionRecordingHlsConfigurationSchema)),
      format: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
