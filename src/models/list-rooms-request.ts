import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRoomsRequest = {
  /** Filters the list to match the specified room name. */
  name?: string;
  /** The first room to retrieve. This is used for pagination; see the nextToken response field. */
  nextToken?: string;
  /** Maximum number of rooms to return. Default: 50. */
  maxResults?: number;
  /** Filters the list to match the specified message review handler URI. */
  messageReviewHandlerUri?: string;
  /** Logging-configuration identifier. */
  loggingConfigurationIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRoomsRequestSchema: Schema<ListRoomsRequest> = s.object<ListRoomsRequest>(
  {
    name: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    messageReviewHandlerUri: s.optional(s.string()),
    loggingConfigurationIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
