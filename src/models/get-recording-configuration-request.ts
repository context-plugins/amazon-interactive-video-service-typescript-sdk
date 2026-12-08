import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRecordingConfigurationRequest = {
  /** ARN of the recording configuration to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecordingConfigurationRequestSchema: Schema<GetRecordingConfigurationRequest> =
  s.object<GetRecordingConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
