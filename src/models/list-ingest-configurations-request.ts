import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIngestConfigurationsRequest = {
  /**
   * Filters the response list to match the specified stage ARN. Only one filter (by stage ARN or by
   * state) can be used at a time.
   */
  filterByStageArn?: string;
  /**
   * Filters the response list to match the specified state. Only one filter (by stage ARN or by
   * state) can be used at a time.
   */
  filterByState?: string;
  /**
   * The first IngestConfiguration to retrieve. This is used for pagination; see the nextToken
   * response field.
   */
  nextToken?: string;
  /** Maximum number of results to return. Default: 50. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIngestConfigurationsRequestSchema: Schema<ListIngestConfigurationsRequest> =
  s.object<ListIngestConfigurationsRequest>(
    {
      filterByStageArn: s.optional(s.string()),
      filterByState: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
