import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRecordingConfigurationRequest = {
  /** ARN of the recording configuration to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRecordingConfigurationRequestSchema: Schema<DeleteRecordingConfigurationRequest> =
  s.object<DeleteRecordingConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
