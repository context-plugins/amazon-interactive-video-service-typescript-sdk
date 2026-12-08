import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageReviewHandlerSchema, type MessageReviewHandler } from "./message-review-handler.js";

export type UpdateRoomRequest = {
  /** Identifier of the room to be updated. Currently this must be an ARN. */
  identifier: string;
  /** Room name. The value does not need to be unique. */
  name?: string;
  /**
   * Maximum number of messages per second that can be sent to the room (by all clients). Default:
   * 10.
   */
  maximumMessageRatePerSecond?: number;
  /**
   * The maximum number of characters in a single message. Messages are expected to be UTF-8 encoded
   * and this limit applies specifically to rune/code-point count, not number of bytes. Default:
   * 500.
   */
  maximumMessageLength?: number;
  messageReviewHandler?: MessageReviewHandler;
  /** Array of logging-configuration identifiers attached to the room. */
  loggingConfigurationIdentifiers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRoomRequestSchema: Schema<UpdateRoomRequest> = s.object<UpdateRoomRequest>(
  {
    identifier: s.string(),
    name: s.optional(s.string()),
    maximumMessageRatePerSecond: s.optional(s.int()),
    maximumMessageLength: s.optional(s.int()),
    messageReviewHandler: s.optional(s.lazy(() => messageReviewHandlerSchema)),
    loggingConfigurationIdentifiers: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
