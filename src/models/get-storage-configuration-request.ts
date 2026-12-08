import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStorageConfigurationRequest = {
  /** ARN of the storage configuration to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStorageConfigurationRequestSchema: Schema<GetStorageConfigurationRequest> =
  s.object<GetStorageConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
