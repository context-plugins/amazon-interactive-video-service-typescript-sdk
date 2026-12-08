import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loggingConfigurationSummarySchema,
  type LoggingConfigurationSummary,
} from "./logging-configuration-summary.js";

export type ListLoggingConfigurationsResponse = {
  /**
   * List of the matching logging configurations (summary information only). There is only one type
   * of destination (cloudWatchLogs, firehose, or s3) in a destinationConfiguration.
   */
  loggingConfigurations: LoggingConfigurationSummary[];
  /**
   * If there are more logging configurations than maxResults, use nextToken in the request to get
   * the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLoggingConfigurationsResponseSchema: Schema<ListLoggingConfigurationsResponse> =
  s.object<ListLoggingConfigurationsResponse>(
    {
      loggingConfigurations: s.array(s.lazy(() => loggingConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
