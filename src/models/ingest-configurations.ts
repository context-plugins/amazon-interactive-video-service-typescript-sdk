import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioConfigurationSchema, type AudioConfiguration } from "./audio-configuration.js";
import { videoConfigurationSchema, type VideoConfiguration } from "./video-configuration.js";

export type IngestConfigurations = {
  /** Encoder settings for video */
  videoConfigurations: VideoConfiguration[];
  /** Encoder settings for audio. */
  audioConfigurations: AudioConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestConfigurationsSchema: Schema<IngestConfigurations> = s.object<IngestConfigurations>(
  {
    videoConfigurations: s.array(s.lazy(() => videoConfigurationSchema)),
    audioConfigurations: s.array(s.lazy(() => audioConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
