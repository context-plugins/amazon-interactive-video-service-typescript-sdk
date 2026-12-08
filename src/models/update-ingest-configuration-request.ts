import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateIngestConfigurationRequest = {
  /** ARN of the IngestConfiguration, for which the related stage ARN needs to be updated. */
  arn: string;
  /** Stage ARN that needs to be updated. */
  stageArn?: string;
  /** Indicates whether redundant ingest is enabled for the ingest configuration. Default: false. */
  redundantIngest?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIngestConfigurationRequestSchema: Schema<UpdateIngestConfigurationRequest> =
  s.object<UpdateIngestConfigurationRequest>(
    {
      arn: s.string(),
      stageArn: s.optional(s.string()),
      redundantIngest: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
