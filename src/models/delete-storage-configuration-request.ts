import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStorageConfigurationRequest = {
  /** ARN of the storage configuration to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStorageConfigurationRequestSchema: Schema<DeleteStorageConfigurationRequest> =
  s.object<DeleteStorageConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
