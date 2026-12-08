import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaTailorPlaybackConfiguration = {
  /**
   * ARN of the customer-created EMT PlaybackConfiguration resource in the same region and account.
   */
  playbackConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaTailorPlaybackConfigurationSchema: Schema<MediaTailorPlaybackConfiguration> =
  s.object<MediaTailorPlaybackConfiguration>(
    {
      playbackConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
