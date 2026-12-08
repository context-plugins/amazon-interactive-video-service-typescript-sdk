import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3StorageConfigurationSchema, type S3StorageConfiguration } from "./s3-storage-configuration.js";

export type StorageConfigurationSummary = {
  /** ARN of the storage configuration. */
  arn: string;
  /** Name of the storage configuration. */
  name?: string;
  s3?: S3StorageConfiguration;
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageConfigurationSummarySchema: Schema<StorageConfigurationSummary> =
  s.object<StorageConfigurationSummary>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      s3: s.optional(s.lazy(() => s3StorageConfigurationSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
