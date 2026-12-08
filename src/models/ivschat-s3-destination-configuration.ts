import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IvschatS3DestinationConfiguration = {
  /** Name of the Amazon S3 bucket where chat activity will be logged. */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatS3DestinationConfigurationSchema: Schema<IvschatS3DestinationConfiguration> =
  s.object<IvschatS3DestinationConfiguration>(
    {
      bucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
