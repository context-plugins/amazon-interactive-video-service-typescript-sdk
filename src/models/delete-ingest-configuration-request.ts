import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIngestConfigurationRequest = {
  /** ARN of the IngestConfiguration. */
  arn: string;
  /**
   * Optional field to force deletion of the IngestConfiguration. If this is set to true when a
   * participant is actively publishing, the participant is disconnected from the stage, followed by
   * deletion of the IngestConfiguration. Default: false.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIngestConfigurationRequestSchema: Schema<DeleteIngestConfigurationRequest> =
  s.object<DeleteIngestConfigurationRequest>(
    {
      arn: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
