import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePlaybackRestrictionPolicyRequest = {
  /** ARN of the playback restriction policy to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePlaybackRestrictionPolicyRequestSchema: Schema<DeletePlaybackRestrictionPolicyRequest> =
  s.object<DeletePlaybackRestrictionPolicyRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
