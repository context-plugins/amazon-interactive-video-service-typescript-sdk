import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLogsDestinationConfiguration = {
  /** Name of the Amazon Cloudwatch Logs destination where chat activity will be logged. */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsDestinationConfigurationSchema: Schema<CloudWatchLogsDestinationConfiguration> =
  s.object<CloudWatchLogsDestinationConfiguration>(
    {
      logGroupName: s.string(),
    },
    { additionalProperties: s.json() },
  );
