import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storageConfigurationSummarySchema,
  type StorageConfigurationSummary,
} from "./storage-configuration-summary.js";

export type ListStorageConfigurationsResponse = {
  /** List of the matching storage configurations. */
  storageConfigurations: StorageConfigurationSummary[];
  /**
   * If there are more storage configurations than maxResults, use nextToken in the request to get
   * the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStorageConfigurationsResponseSchema: Schema<ListStorageConfigurationsResponse> =
  s.object<ListStorageConfigurationsResponse>(
    {
      storageConfigurations: s.array(s.lazy(() => storageConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
