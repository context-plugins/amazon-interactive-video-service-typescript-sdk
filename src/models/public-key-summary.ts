import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicKeySummary = {
  /** Public key ARN. */
  arn?: string;
  /** Public key name. */
  name?: string;
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicKeySummarySchema: Schema<PublicKeySummary> = s.object<PublicKeySummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
