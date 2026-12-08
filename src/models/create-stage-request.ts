import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoParticipantRecordingConfigurationSchema,
  type AutoParticipantRecordingConfiguration,
} from "./auto-participant-recording-configuration.js";
import {
  participantTokenConfigurationSchema,
  type ParticipantTokenConfiguration,
} from "./participant-token-configuration.js";

export type CreateStageRequest = {
  /** Optional name that can be specified for the stage being created. */
  name?: string;
  /** Array of participant token configuration objects to attach to the new stage. */
  participantTokenConfigurations?: ParticipantTokenConfiguration[];
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  autoParticipantRecordingConfiguration?: AutoParticipantRecordingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStageRequestSchema: Schema<CreateStageRequest> = s.object<CreateStageRequest>(
  {
    name: s.optional(s.string()),
    participantTokenConfigurations: s.optional(s.array(s.lazy(() => participantTokenConfigurationSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    autoParticipantRecordingConfiguration: s.optional(
      s.lazy(() => autoParticipantRecordingConfigurationSchema),
    ),
  },
  { additionalProperties: s.json() },
);
