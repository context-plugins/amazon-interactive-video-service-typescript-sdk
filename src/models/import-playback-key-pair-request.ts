import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportPlaybackKeyPairRequest = {
  /** The public portion of a customer-generated key pair. */
  publicKeyMaterial: string;
  /** Playback-key-pair name. The value does not need to be unique. */
  name?: string;
  /**
   * Any tags provided with the request are added to the playback key pair tags. See Best practices
   * and strategies in Tagging Amazon Web Services Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importPlaybackKeyPairRequestSchema: Schema<ImportPlaybackKeyPairRequest> =
  s.object<ImportPlaybackKeyPairRequest>(
    {
      publicKeyMaterial: s.string(),
      name: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
