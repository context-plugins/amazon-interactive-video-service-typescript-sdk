import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";

export type DestinationConfiguration = {
  s3?: S3DestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConfigurationSchema: Schema<DestinationConfiguration> =
  s.object<DestinationConfiguration>(
    {
      s3: s.optional(s.lazy(() => s3DestinationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
