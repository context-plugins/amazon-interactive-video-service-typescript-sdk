import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIngestConfigurationRequest = {
  /** ARN of the ingest for which the information is to be retrieved. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIngestConfigurationRequestSchema: Schema<GetIngestConfigurationRequest> =
  s.object<GetIngestConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
