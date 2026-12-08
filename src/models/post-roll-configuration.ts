import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostRollConfiguration = {
  /** Duration of the post-roll ad break, in seconds. */
  durationSeconds: number;
  /** Whether the post-roll ad configuration is enabled. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postRollConfigurationSchema: Schema<PostRollConfiguration> = s.object<PostRollConfiguration>(
  {
    durationSeconds: s.int(),
    enabled: s.boolean(),
  },
  { additionalProperties: s.json() },
);
