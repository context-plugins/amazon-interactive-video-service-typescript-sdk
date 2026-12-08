import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adConfigurationSchema, type AdConfiguration } from "./ad-configuration.js";

export type GetAdConfigurationResponse = {
  adConfiguration?: AdConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAdConfigurationResponseSchema: Schema<GetAdConfigurationResponse> =
  s.object<GetAdConfigurationResponse>(
    {
      adConfiguration: s.optional(s.lazy(() => adConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
