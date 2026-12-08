import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePlaybackRestrictionPolicyRequest = {
  /** ARN of the playback-restriction-policy to be updated. */
  arn: string;
  /**
   * A list of country codes that control geoblocking restriction. Allowed values are the officially
   * assigned ISO 3166-1 alpha-2 codes. Default: All countries (an empty array).
   */
  allowedCountries?: string[];
  /**
   * A list of origin sites that control CORS restriction. Allowed values are the same as valid
   * values of the Origin header defined at
   * https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin. Default: All origins (an
   * empty array).
   */
  allowedOrigins?: string[];
  /** Whether channel playback is constrained by origin site. Default: false. */
  enableStrictOriginEnforcement?: boolean;
  /** Playback-restriction-policy name. The value does not need to be unique. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePlaybackRestrictionPolicyRequestSchema: Schema<UpdatePlaybackRestrictionPolicyRequest> =
  s.object<UpdatePlaybackRestrictionPolicyRequest>(
    {
      arn: s.string(),
      allowedCountries: s.optional(s.array(s.string())),
      allowedOrigins: s.optional(s.array(s.string())),
      enableStrictOriginEnforcement: s.optional(s.boolean()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
