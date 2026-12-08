import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  playbackRestrictionPolicySummarySchema,
  type PlaybackRestrictionPolicySummary,
} from "./playback-restriction-policy-summary.js";

export type ListPlaybackRestrictionPoliciesResponse = {
  /** List of the matching policies. */
  playbackRestrictionPolicies: PlaybackRestrictionPolicySummary[];
  /**
   * If there are more channels than maxResults, use nextToken in the request to get the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPlaybackRestrictionPoliciesResponseSchema: Schema<ListPlaybackRestrictionPoliciesResponse> =
  s.object<ListPlaybackRestrictionPoliciesResponse>(
    {
      playbackRestrictionPolicies: s.array(s.lazy(() => playbackRestrictionPolicySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
