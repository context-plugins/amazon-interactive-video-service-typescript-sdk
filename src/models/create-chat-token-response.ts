import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateChatTokenResponse = {
  /** The issued client token, encrypted. */
  token?: string;
  /**
   * Time after which the token is no longer valid and cannot be used to connect to a room. This is
   * an ISO 8601 timestamp; note that this is returned as a string.
   */
  tokenExpirationTime?: Date;
  /**
   * Time after which an end user's session is no longer valid. This is an ISO 8601 timestamp; note
   * that this is returned as a string.
   */
  sessionExpirationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChatTokenResponseSchema: Schema<CreateChatTokenResponse> =
  s.object<CreateChatTokenResponse>(
    {
      token: s.optional(s.string()),
      tokenExpirationTime: s.optional(s.dateTime()),
      sessionExpirationTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
