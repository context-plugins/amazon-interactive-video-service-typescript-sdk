import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateFailoverSlateConfigurationRequest = {
  /** ARN of the failover slate configuration to be updated. */
  arn: string;
  /** Failover-slate-configuration name. The value does not need to be unique. */
  name?: string;
  /** Number of seconds of ingest interruption before the failover slate activates. Default: 3. */
  activationThresholdSeconds?: number;
  /** Minimum number of seconds that the failover slate displays after activation. Default: 3. */
  minSlateDisplaySeconds?: number;
  /** Maximum number of seconds that the failover slate displays. Default: 60. */
  maxSlateDisplaySeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFailoverSlateConfigurationRequestSchema: Schema<UpdateFailoverSlateConfigurationRequest> =
  s.object<UpdateFailoverSlateConfigurationRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      activationThresholdSeconds: s.optional(s.int()),
      minSlateDisplaySeconds: s.optional(s.int()),
      maxSlateDisplaySeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
