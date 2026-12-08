import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEncoderConfigurationRequest = {
  /** ARN of the EncoderConfiguration resource. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEncoderConfigurationRequestSchema: Schema<GetEncoderConfigurationRequest> =
  s.object<GetEncoderConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
