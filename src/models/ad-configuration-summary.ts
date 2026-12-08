import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaTailorPlaybackConfigurationSchema,
  type MediaTailorPlaybackConfiguration,
} from "./media-tailor-playback-configuration.js";
import { postRollConfigurationSchema, type PostRollConfiguration } from "./post-roll-configuration.js";

export type AdConfigurationSummary = {
  /** Ad configuration ARN. */
  arn: string;
  /** Ad configuration name. Defaults to “”. */
  name?: string;
  /**
   * List of integration configurations with MediaTailor resources. The first item in the list is
   * the default playback configuration used for the ad configuration. To select a different
   * configuration per viewing session, see Generate and Sign IVS Playback Tokens.
   */
  mediaTailorPlaybackConfigurations: MediaTailorPlaybackConfiguration[];
  postRollConfiguration?: PostRollConfiguration;
  /**
   * Tags attached to the resource. Array of 1-50 maps, each of the form string:string (key:value).
   * See Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for
   * details, including restrictions that apply to tags and "Tag naming limits and requirements";
   * Amazon IVS has no service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adConfigurationSummarySchema: Schema<AdConfigurationSummary> = s.object<AdConfigurationSummary>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    mediaTailorPlaybackConfigurations: s.array(s.lazy(() => mediaTailorPlaybackConfigurationSchema)),
    postRollConfiguration: s.optional(s.lazy(() => postRollConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
