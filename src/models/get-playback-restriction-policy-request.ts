import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPlaybackRestrictionPolicyRequest = {
  /** ARN of the playback restriction policy to be returned. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPlaybackRestrictionPolicyRequestSchema: Schema<GetPlaybackRestrictionPolicyRequest> =
  s.object<GetPlaybackRestrictionPolicyRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
