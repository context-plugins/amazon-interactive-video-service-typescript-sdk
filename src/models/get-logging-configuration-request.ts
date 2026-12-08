import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLoggingConfigurationRequest = {
  /** Identifier of the logging configuration to be retrieved. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoggingConfigurationRequestSchema: Schema<GetLoggingConfigurationRequest> =
  s.object<GetLoggingConfigurationRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
