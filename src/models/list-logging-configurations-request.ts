import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLoggingConfigurationsRequest = {
  /**
   * The first logging configurations to retrieve. This is used for pagination; see the nextToken
   * response field.
   */
  nextToken?: string;
  /** Maximum number of logging configurations to return. Default: 50. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLoggingConfigurationsRequestSchema: Schema<ListLoggingConfigurationsRequest> =
  s.object<ListLoggingConfigurationsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
