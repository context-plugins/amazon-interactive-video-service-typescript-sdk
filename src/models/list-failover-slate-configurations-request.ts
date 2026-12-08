import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFailoverSlateConfigurationsRequest = {
  /**
   * The first failover slate configuration to retrieve. This is used for pagination; see the
   * nextToken response field.
   */
  nextToken?: string;
  /**
   * Maximum number of failover slate configurations to return. Default: your service quota or 100,
   * whichever is smaller.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFailoverSlateConfigurationsRequestSchema: Schema<ListFailoverSlateConfigurationsRequest> =
  s.object<ListFailoverSlateConfigurationsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
