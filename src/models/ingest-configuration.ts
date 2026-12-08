import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioConfigurationSchema, type AudioConfiguration } from "./audio-configuration.js";
import { videoConfigurationSchema, type VideoConfiguration } from "./video-configuration.js";

export type IngestConfiguration = {
  video?: VideoConfiguration;
  audio?: AudioConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestConfigurationSchema: Schema<IngestConfiguration> = s.object<IngestConfiguration>(
  {
    video: s.optional(s.lazy(() => videoConfigurationSchema)),
    audio: s.optional(s.lazy(() => audioConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
