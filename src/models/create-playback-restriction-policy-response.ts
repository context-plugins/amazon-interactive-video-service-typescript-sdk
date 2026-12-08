import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  playbackRestrictionPolicySchema,
  type PlaybackRestrictionPolicy,
} from "./playback-restriction-policy.js";

export type CreatePlaybackRestrictionPolicyResponse = {
  playbackRestrictionPolicy?: PlaybackRestrictionPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPlaybackRestrictionPolicyResponseSchema: Schema<CreatePlaybackRestrictionPolicyResponse> =
  s.object<CreatePlaybackRestrictionPolicyResponse>(
    {
      playbackRestrictionPolicy: s.optional(s.lazy(() => playbackRestrictionPolicySchema)),
    },
    { additionalProperties: s.json() },
  );
