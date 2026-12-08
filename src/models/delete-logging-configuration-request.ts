import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLoggingConfigurationRequest = {
  /** Identifier of the logging configuration to be deleted. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLoggingConfigurationRequestSchema: Schema<DeleteLoggingConfigurationRequest> =
  s.object<DeleteLoggingConfigurationRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
