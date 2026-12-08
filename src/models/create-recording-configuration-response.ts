import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordingConfigurationSchema, type RecordingConfiguration } from "./recording-configuration.js";

export type CreateRecordingConfigurationResponse = {
  recordingConfiguration?: RecordingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRecordingConfigurationResponseSchema: Schema<CreateRecordingConfigurationResponse> =
  s.object<CreateRecordingConfigurationResponse>(
    {
      recordingConfiguration: s.optional(s.lazy(() => recordingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
