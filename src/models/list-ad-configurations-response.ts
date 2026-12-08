import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adConfigurationSummarySchema, type AdConfigurationSummary } from "./ad-configuration-summary.js";

export type ListAdConfigurationsResponse = {
  /** List of the matching ad configurations. */
  adConfigurations: AdConfigurationSummary[];
  /**
   * If there are more ad configurations than maxResults, use nextToken in the request to get the
   * next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAdConfigurationsResponseSchema: Schema<ListAdConfigurationsResponse> =
  s.object<ListAdConfigurationsResponse>(
    {
      adConfigurations: s.array(s.lazy(() => adConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
