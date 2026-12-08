import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playbackKeyPairSummarySchema, type PlaybackKeyPairSummary } from "./playback-key-pair-summary.js";

export type ListPlaybackKeyPairsResponse = {
  /** List of key pairs. */
  keyPairs: PlaybackKeyPairSummary[];
  /**
   * If there are more key pairs than maxResults, use nextToken in the request to get the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPlaybackKeyPairsResponseSchema: Schema<ListPlaybackKeyPairsResponse> =
  s.object<ListPlaybackKeyPairsResponse>(
    {
      keyPairs: s.array(s.lazy(() => playbackKeyPairSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
