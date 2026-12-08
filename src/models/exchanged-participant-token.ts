import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExchangedParticipantToken = {
  /** Set of capabilities that the user is allowed to perform in the stage. */
  capabilities?: string[];
  /**
   * Application-provided attributes to encode into the token and attach to a stage. Map keys and
   * values can contain UTF-8 encoded text. The maximum length of this field is 1 KB total. This
   * field is exposed to all stage participants and should not be used for personally identifying,
   * confidential, or sensitive information.
   */
  attributes?: Record<string, string>;
  /**
   * Customer-assigned name to help identify the token; this can be used to link a participant to a
   * user in the customer’s own systems. This can be any UTF-8 encoded text. This field is exposed
   * to all stage participants and should not be used for personally identifying, confidential, or
   * sensitive information.
   */
  userId?: string;
  /** ISO 8601 timestamp (returned as a string) for when this token expires. */
  expirationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exchangedParticipantTokenSchema: Schema<ExchangedParticipantToken> =
  s.object<ExchangedParticipantToken>(
    {
      capabilities: s.optional(s.array(s.string())),
      attributes: s.optional(s.record(s.string(), s.string())),
      userId: s.optional(s.string()),
      expirationTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
