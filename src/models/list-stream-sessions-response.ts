import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSessionSummarySchema, type StreamSessionSummary } from "./stream-session-summary.js";

export type ListStreamSessionsResponse = {
  /** List of stream sessions. */
  streamSessions: StreamSessionSummary[];
  /**
   * If there are more streams than maxResults, use nextToken in the request to get the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamSessionsResponseSchema: Schema<ListStreamSessionsResponse> =
  s.object<ListStreamSessionsResponse>(
    {
      streamSessions: s.array(s.lazy(() => streamSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
