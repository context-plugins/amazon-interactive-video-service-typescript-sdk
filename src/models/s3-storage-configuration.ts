import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3StorageConfiguration = {
  /**
   * Location (S3 bucket name) where recorded videos will be stored. Note that the
   * StorageConfiguration and S3 bucket must be in the same region as the Composition.
   */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3StorageConfigurationSchema: Schema<S3StorageConfiguration> = s.object<S3StorageConfiguration>(
  {
    bucketName: s.string(),
  },
  { additionalProperties: s.json() },
);
