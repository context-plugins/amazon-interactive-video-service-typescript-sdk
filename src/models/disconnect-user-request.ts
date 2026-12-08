import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisconnectUserRequest = {
  /**
   * Identifier of the room from which the user's clients should be disconnected. Currently this
   * must be an ARN.
   */
  roomIdentifier: string;
  /** ID of the user (connection) to disconnect from the room. */
  userId: string;
  /** Reason for disconnecting the user. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disconnectUserRequestSchema: Schema<DisconnectUserRequest> = s.object<DisconnectUserRequest>(
  {
    roomIdentifier: s.string(),
    userId: s.string(),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
