import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3DestinationConfiguration = {
  /** Location (S3 bucket name) where recorded videos will be stored. */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationConfigurationSchema: Schema<S3DestinationConfiguration> =
  s.object<S3DestinationConfiguration>(
    {
      bucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
