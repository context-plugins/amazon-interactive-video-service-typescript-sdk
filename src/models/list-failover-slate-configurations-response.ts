import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failoverSlateConfigurationSummarySchema,
  type FailoverSlateConfigurationSummary,
} from "./failover-slate-configuration-summary.js";

export type ListFailoverSlateConfigurationsResponse = {
  /** List of the matching failover slate configurations. */
  failoverSlateConfigurations: FailoverSlateConfigurationSummary[];
  /**
   * If there are more failover slate configurations than maxResults, use nextToken in the request
   * to get the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFailoverSlateConfigurationsResponseSchema: Schema<ListFailoverSlateConfigurationsResponse> =
  s.object<ListFailoverSlateConfigurationsResponse>(
    {
      failoverSlateConfigurations: s.array(s.lazy(() => failoverSlateConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
