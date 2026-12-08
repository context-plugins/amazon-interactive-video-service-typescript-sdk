import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ivschatDestinationConfigurationSchema,
  type IvschatDestinationConfiguration,
} from "./ivschat-destination-configuration.js";

export type CreateLoggingConfigurationRequest = {
  /** Logging-configuration name. The value does not need to be unique. */
  name?: string;
  /** Exactly one member is set. */
  destinationConfiguration: IvschatDestinationConfiguration;
  /**
   * Tags to attach to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for
   * details, including restrictions that apply to tags and "Tag naming limits and requirements";
   * Amazon IVS Chat has no constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoggingConfigurationRequestSchema: Schema<CreateLoggingConfigurationRequest> =
  s.object<CreateLoggingConfigurationRequest>(
    {
      name: s.optional(s.string()),
      destinationConfiguration: ivschatDestinationConfigurationSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
