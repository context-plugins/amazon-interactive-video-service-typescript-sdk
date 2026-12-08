import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adConfigurationSchema, type AdConfiguration } from "./ad-configuration.js";

export type CreateAdConfigurationResponse = {
  adConfiguration: AdConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAdConfigurationResponseSchema: Schema<CreateAdConfigurationResponse> =
  s.object<CreateAdConfigurationResponse>(
    {
      adConfiguration: adConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
