import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicKey = {
  /** Public key ARN. */
  arn?: string;
  /** Public key name. */
  name?: string;
  /** Public key material. */
  publicKeyMaterial?: string;
  /** The public key fingerprint, a short string used to identify or verify the full public key. */
  fingerprint?: string;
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

export const publicKeySchema: Schema<PublicKey> = s.object<PublicKey>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    publicKeyMaterial: s.optional(s.string()),
    fingerprint: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
