import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoParticipantRecordingConfigurationSchema,
  type AutoParticipantRecordingConfiguration,
} from "./auto-participant-recording-configuration.js";

export type UpdateStageRequest = {
  /** ARN of the stage to be updated. */
  arn: string;
  /** Name of the stage to be updated. */
  name?: string;
  autoParticipantRecordingConfiguration?: AutoParticipantRecordingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateStageRequestSchema: Schema<UpdateStageRequest> = s.object<UpdateStageRequest>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    autoParticipantRecordingConfiguration: s.optional(
      s.lazy(() => autoParticipantRecordingConfigurationSchema),
    ),
  },
  { additionalProperties: s.json() },
);
