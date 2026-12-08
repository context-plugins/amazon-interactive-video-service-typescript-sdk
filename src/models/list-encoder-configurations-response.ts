import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encoderConfigurationSummarySchema,
  type EncoderConfigurationSummary,
} from "./encoder-configuration-summary.js";

export type ListEncoderConfigurationsResponse = {
  /** List of the matching EncoderConfigurations (summary information only). */
  encoderConfigurations: EncoderConfigurationSummary[];
  /**
   * If there are more encoder configurations than maxResults, use nextToken in the request to get
   * the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEncoderConfigurationsResponseSchema: Schema<ListEncoderConfigurationsResponse> =
  s.object<ListEncoderConfigurationsResponse>(
    {
      encoderConfigurations: s.array(s.lazy(() => encoderConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
