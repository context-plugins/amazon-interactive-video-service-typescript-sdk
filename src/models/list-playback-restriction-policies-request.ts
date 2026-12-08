import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPlaybackRestrictionPoliciesRequest = {
  /**
   * The first policy to retrieve. This is used for pagination; see the nextToken response field.
   */
  nextToken?: string;
  /** Maximum number of policies to return. Default: 1. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPlaybackRestrictionPoliciesRequestSchema: Schema<ListPlaybackRestrictionPoliciesRequest> =
  s.object<ListPlaybackRestrictionPoliciesRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
