import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ivsrealtimeIngestConfigurationSchema,
  type IvsrealtimeIngestConfiguration,
} from "./ivsrealtime-ingest-configuration.js";

export type GetIngestConfigurationResponse = {
  ingestConfiguration?: IvsrealtimeIngestConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIngestConfigurationResponseSchema: Schema<GetIngestConfigurationResponse> =
  s.object<GetIngestConfigurationResponse>(
    {
      ingestConfiguration: s.optional(s.lazy(() => ivsrealtimeIngestConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
