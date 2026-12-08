import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";

export type RecordingConfigurationSummary = {
  /** Recording-configuration ARN. */
  arn: string;
  /** Recording-configuration name. The value does not need to be unique. */
  name?: string;
  destinationConfiguration: DestinationConfiguration;
  /**
   * Indicates the current state of the recording configuration. When the state is ACTIVE, the
   * configuration is ready for recording a channel stream.
   */
  state: string;
  /**
   * Tags attached to the resource. Array of 1-50 maps, each of the form string:string (key:value).
   * See Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for
   * details, including restrictions that apply to tags and "Tag naming limits and requirements";
   * Amazon IVS has no service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingConfigurationSummarySchema: Schema<RecordingConfigurationSummary> =
  s.object<RecordingConfigurationSummary>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      destinationConfiguration: destinationConfigurationSchema,
      state: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
