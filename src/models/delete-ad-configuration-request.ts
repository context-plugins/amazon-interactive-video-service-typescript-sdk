import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAdConfigurationRequest = {
  /** ARN of the ad configuration to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAdConfigurationRequestSchema: Schema<DeleteAdConfigurationRequest> =
  s.object<DeleteAdConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
