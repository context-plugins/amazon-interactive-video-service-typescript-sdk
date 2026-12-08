import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStreamSessionsRequest = {
  /** Channel ARN used to filter the list. */
  channelArn: string;
  /**
   * The first stream to retrieve. This is used for pagination; see the nextToken response field.
   */
  nextToken?: string;
  /** Maximum number of streams to return. Default: 100. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamSessionsRequestSchema: Schema<ListStreamSessionsRequest> =
  s.object<ListStreamSessionsRequest>(
    {
      channelArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
