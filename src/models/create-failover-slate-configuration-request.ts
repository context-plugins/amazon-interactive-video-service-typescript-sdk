import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFailoverSlateConfigurationRequest = {
  /** Failover-slate-configuration name. The value does not need to be unique. */
  name?: string;
  /** Number of seconds of ingest interruption before the failover slate activates. Default: 3. */
  activationThresholdSeconds?: number;
  /** Minimum number of seconds that the failover slate displays after activation. Default: 3. */
  minSlateDisplaySeconds?: number;
  /** Maximum number of seconds that the failover slate displays. Default: 60. */
  maxSlateDisplaySeconds?: number;
  /**
   * Array of 1-50 maps, each of the form string:string (key:value). See Best practices and
   * strategies in Tagging Amazon Web Services Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFailoverSlateConfigurationRequestSchema: Schema<CreateFailoverSlateConfigurationRequest> =
  s.object<CreateFailoverSlateConfigurationRequest>(
    {
      name: s.optional(s.string()),
      activationThresholdSeconds: s.optional(s.int()),
      minSlateDisplaySeconds: s.optional(s.int()),
      maxSlateDisplaySeconds: s.optional(s.int()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
