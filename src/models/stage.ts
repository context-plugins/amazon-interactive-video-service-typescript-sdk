import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoParticipantRecordingConfigurationSchema,
  type AutoParticipantRecordingConfiguration,
} from "./auto-participant-recording-configuration.js";
import { stageEndpointsSchema, type StageEndpoints } from "./stage-endpoints.js";

export type Stage = {
  /** Stage ARN. */
  arn: string;
  /** Stage name. */
  name?: string;
  /** ID of the active session within the stage. */
  activeSessionId?: string;
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  autoParticipantRecordingConfiguration?: AutoParticipantRecordingConfiguration;
  endpoints?: StageEndpoints;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageSchema: Schema<Stage> = s.object<Stage>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    activeSessionId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    autoParticipantRecordingConfiguration: s.optional(
      s.lazy(() => autoParticipantRecordingConfigurationSchema),
    ),
    endpoints: s.optional(s.lazy(() => stageEndpointsSchema)),
  },
  { additionalProperties: s.json() },
);
