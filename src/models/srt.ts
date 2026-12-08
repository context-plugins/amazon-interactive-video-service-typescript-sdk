import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Srt = {
  /** The endpoint to be used when streaming with IVS using the SRT protocol. */
  endpoint?: string;
  /**
   * Auto-generated passphrase to enable encryption. This field is applicable only if the end user
   * has not enabled the insecureIngest option for the channel.
   */
  passphrase?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtSchema: Schema<Srt> = s.object<Srt>(
  {
    endpoint: s.optional(s.string()),
    passphrase: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
