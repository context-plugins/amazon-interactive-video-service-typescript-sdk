import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStreamKeysRequest = {
  /** Channel ARN used to filter the list. */
  channelArn: string;
  /**
   * The first stream key to retrieve. This is used for pagination; see the nextToken response
   * field.
   */
  nextToken?: string;
  /** Maximum number of streamKeys to return. Default: 1. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamKeysRequestSchema: Schema<ListStreamKeysRequest> = s.object<ListStreamKeysRequest>(
  {
    channelArn: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
