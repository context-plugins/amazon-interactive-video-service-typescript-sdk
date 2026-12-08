import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adConfigurationSchema, type AdConfiguration } from "./ad-configuration.js";

export type UpdateAdConfigurationResponse = {
  adConfiguration: AdConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAdConfigurationResponseSchema: Schema<UpdateAdConfigurationResponse> =
  s.object<UpdateAdConfigurationResponse>(
    {
      adConfiguration: adConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
