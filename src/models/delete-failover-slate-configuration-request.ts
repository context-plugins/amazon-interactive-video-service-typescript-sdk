import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFailoverSlateConfigurationRequest = {
  /** ARN of the failover slate configuration to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFailoverSlateConfigurationRequestSchema: Schema<DeleteFailoverSlateConfigurationRequest> =
  s.object<DeleteFailoverSlateConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
