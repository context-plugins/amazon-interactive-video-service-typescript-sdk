import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaTailorPlaybackConfigurationSchema,
  type MediaTailorPlaybackConfiguration,
} from "./media-tailor-playback-configuration.js";
import { postRollConfigurationSchema, type PostRollConfiguration } from "./post-roll-configuration.js";

export type UpdateAdConfigurationRequest = {
  /** ARN of the ad configuration to be updated. */
  arn: string;
  /** Ad configuration name. The value does not need to be unique. */
  name?: string;
  /**
   * List of integration configurations with MediaTailor resources. The first item in the list is
   * the default playback configuration used for the ad configuration. To select a different
   * configuration per viewing session, see Generate and Sign IVS Playback Tokens.
   */
  mediaTailorPlaybackConfigurations?: MediaTailorPlaybackConfiguration[];
  postRollConfiguration?: PostRollConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAdConfigurationRequestSchema: Schema<UpdateAdConfigurationRequest> =
  s.object<UpdateAdConfigurationRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      mediaTailorPlaybackConfigurations: s.optional(
        s.array(s.lazy(() => mediaTailorPlaybackConfigurationSchema)),
      ),
      postRollConfiguration: s.optional(s.lazy(() => postRollConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
