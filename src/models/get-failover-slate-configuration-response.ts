import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failoverSlateConfigurationSchema,
  type FailoverSlateConfiguration,
} from "./failover-slate-configuration.js";

export type GetFailoverSlateConfigurationResponse = {
  failoverSlateConfiguration: FailoverSlateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFailoverSlateConfigurationResponseSchema: Schema<GetFailoverSlateConfigurationResponse> =
  s.object<GetFailoverSlateConfigurationResponse>(
    {
      failoverSlateConfiguration: failoverSlateConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
