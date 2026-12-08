import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ivschatDestinationConfigurationSchema,
  type IvschatDestinationConfiguration,
} from "./ivschat-destination-configuration.js";

export type UpdateLoggingConfigurationRequest = {
  /** Identifier of the logging configuration to be updated. */
  identifier: string;
  /** Logging-configuration name. The value does not need to be unique. */
  name?: string;
  /** Exactly one member is set. */
  destinationConfiguration?: IvschatDestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLoggingConfigurationRequestSchema: Schema<UpdateLoggingConfigurationRequest> =
  s.object<UpdateLoggingConfigurationRequest>(
    {
      identifier: s.string(),
      name: s.optional(s.string()),
      destinationConfiguration: s.optional(s.lazy(() => ivschatDestinationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
