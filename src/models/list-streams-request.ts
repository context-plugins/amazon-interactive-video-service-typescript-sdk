import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFiltersSchema, type StreamFilters } from "./stream-filters.js";

export type ListStreamsRequest = {
  filterBy?: StreamFilters;
  /**
   * The first stream to retrieve. This is used for pagination; see the nextToken response field.
   */
  nextToken?: string;
  /** Maximum number of streams to return. Default: 100. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamsRequestSchema: Schema<ListStreamsRequest> = s.object<ListStreamsRequest>(
  {
    filterBy: s.optional(s.lazy(() => streamFiltersSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
