import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateChatTokenRequest = {
  /** Identifier of the room that the client is trying to access. Currently this must be an ARN. */
  roomIdentifier: string;
  /**
   * Application-provided ID that uniquely identifies the user associated with this token. This can
   * be any UTF-8 encoded text.
   */
  userId: string;
  /**
   * Set of capabilities that the user is allowed to perform in the room. Default: None (the
   * capability to view messages is implicitly included in all requests).
   */
  capabilities?: string[];
  /** Session duration (in minutes), after which the session expires. Default: 60 (1 hour). */
  sessionDurationInMinutes?: number;
  /**
   * Application-provided attributes to encode into the token and attach to a chat session. Map keys
   * and values can contain UTF-8 encoded text. The maximum length of this field is 1 KB total.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChatTokenRequestSchema: Schema<CreateChatTokenRequest> = s.object<CreateChatTokenRequest>(
  {
    roomIdentifier: s.string(),
    userId: s.string(),
    capabilities: s.optional(s.array(s.string())),
    sessionDurationInMinutes: s.optional(s.int()),
    attributes: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
