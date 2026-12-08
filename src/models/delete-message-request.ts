import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMessageRequest = {
  /** Identifier of the room where the message should be deleted. Currently this must be an ARN. */
  roomIdentifier: string;
  /**
   * ID of the message to be deleted. This is the Id field in the received message (see Message
   * (Subscribe) in the Chat Messaging API).
   */
  id: string;
  /** Reason for deleting the message. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMessageRequestSchema: Schema<DeleteMessageRequest> = s.object<DeleteMessageRequest>(
  {
    roomIdentifier: s.string(),
    id: s.string(),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
