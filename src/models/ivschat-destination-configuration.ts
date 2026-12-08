import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogsDestinationConfigurationSchema,
  type CloudWatchLogsDestinationConfiguration,
} from "./cloud-watch-logs-destination-configuration.js";
import {
  firehoseDestinationConfigurationSchema,
  type FirehoseDestinationConfiguration,
} from "./firehose-destination-configuration.js";
import {
  ivschatS3DestinationConfigurationSchema,
  type IvschatS3DestinationConfiguration,
} from "./ivschat-s3-destination-configuration.js";

/** Exactly one member is set. */
export type IvschatDestinationConfiguration = {
  s3?: IvschatS3DestinationConfiguration;
  cloudWatchLogs?: CloudWatchLogsDestinationConfiguration;
  firehose?: FirehoseDestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatDestinationConfigurationSchema: Schema<IvschatDestinationConfiguration> =
  s.object<IvschatDestinationConfiguration>(
    {
      s3: s.optional(s.lazy(() => ivschatS3DestinationConfigurationSchema)),
      cloudWatchLogs: s.optional(s.lazy(() => cloudWatchLogsDestinationConfigurationSchema)),
      firehose: s.optional(s.lazy(() => firehoseDestinationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
