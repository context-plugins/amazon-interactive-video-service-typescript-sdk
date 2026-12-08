import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encoderConfigurationSchema, type EncoderConfiguration } from "./encoder-configuration.js";

export type CreateEncoderConfigurationResponse = {
  encoderConfiguration?: EncoderConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEncoderConfigurationResponseSchema: Schema<CreateEncoderConfigurationResponse> =
  s.object<CreateEncoderConfigurationResponse>(
    {
      encoderConfiguration: s.optional(s.lazy(() => encoderConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
