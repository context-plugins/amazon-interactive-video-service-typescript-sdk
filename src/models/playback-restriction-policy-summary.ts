import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlaybackRestrictionPolicySummary = {
  /** Playback-restriction-policy ARN */
  arn: string;
  /**
   * A list of country codes that control geoblocking restriction. Allowed values are the officially
   * assigned ISO 3166-1 alpha-2 codes. Default: All countries (an empty array).
   */
  allowedCountries: string[];
  /**
   * A list of origin sites that control CORS restriction. Allowed values are the same as valid
   * values of the Origin header defined at
   * https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin. Default: All origins (an
   * empty array).
   */
  allowedOrigins: string[];
  /** Whether channel playback is constrained by origin site. Default: false. */
  enableStrictOriginEnforcement?: boolean;
  /** Playback-restriction-policy name. The value does not need to be unique. */
  name?: string;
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

export const playbackRestrictionPolicySummarySchema: Schema<PlaybackRestrictionPolicySummary> =
  s.object<PlaybackRestrictionPolicySummary>(
    {
      arn: s.string(),
      allowedCountries: s.array(s.string()),
      allowedOrigins: s.array(s.string()),
      enableStrictOriginEnforcement: s.optional(s.boolean()),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
