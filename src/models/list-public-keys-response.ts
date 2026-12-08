import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicKeySummarySchema, type PublicKeySummary } from "./public-key-summary.js";

export type ListPublicKeysResponse = {
  /** List of the matching public keys (summary information only). */
  publicKeys: PublicKeySummary[];
  /**
   * If there are more public keys than maxResults, use nextToken in the request to get the next
   * set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPublicKeysResponseSchema: Schema<ListPublicKeysResponse> = s.object<ListPublicKeysResponse>(
  {
    publicKeys: s.array(s.lazy(() => publicKeySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
