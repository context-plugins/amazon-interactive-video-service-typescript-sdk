import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encoderConfigurationSchema, type EncoderConfiguration } from "./encoder-configuration.js";

export type GetEncoderConfigurationResponse = {
  encoderConfiguration?: EncoderConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEncoderConfigurationResponseSchema: Schema<GetEncoderConfigurationResponse> =
  s.object<GetEncoderConfigurationResponse>(
    {
      encoderConfiguration: s.optional(s.lazy(() => encoderConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
