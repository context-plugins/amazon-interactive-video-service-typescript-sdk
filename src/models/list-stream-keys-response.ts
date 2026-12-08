import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamKeySummarySchema, type StreamKeySummary } from "./stream-key-summary.js";

export type ListStreamKeysResponse = {
  /** List of stream keys. */
  streamKeys: StreamKeySummary[];
  /**
   * If there are more stream keys than maxResults, use nextToken in the request to get the next
   * set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamKeysResponseSchema: Schema<ListStreamKeysResponse> = s.object<ListStreamKeysResponse>(
  {
    streamKeys: s.array(s.lazy(() => streamKeySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
