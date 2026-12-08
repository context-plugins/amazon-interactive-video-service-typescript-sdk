import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maximumResolutionSchema, type MaximumResolution } from "./maximum-resolution.js";
import { policySchema, type Policy } from "./policy.js";

export type MultitrackInputConfiguration = {
  /**
   * Indicates whether multitrack input is enabled. Can be set to true only if channel type is
   * STANDARD. Setting enabled to true with any other channel type will cause an exception. If true,
   * then policy, maximumResolution, and containerFormat are required, and containerFormat must be
   * set to FRAGMENTED_MP4. Default: false.
   */
  enabled?: boolean;
  /** Indicates whether multitrack input is allowed or required. Required if enabled is true. */
  policy?: Policy;
  /** Maximum resolution for multitrack input. Required if enabled is true. */
  maximumResolution?: MaximumResolution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multitrackInputConfigurationSchema: Schema<MultitrackInputConfiguration> =
  s.object<MultitrackInputConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      policy: s.optional(s.lazy(() => policySchema)),
      maximumResolution: s.optional(s.lazy(() => maximumResolutionSchema)),
    },
    { additionalProperties: s.json() },
  );
