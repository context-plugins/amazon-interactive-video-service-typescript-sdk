import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageReviewHandlerSchema, type MessageReviewHandler } from "./message-review-handler.js";

export type CreateRoomRequest = {
  /** Room name. The value does not need to be unique. */
  name?: string;
  /**
   * Maximum number of messages per second that can be sent to the room (by all clients). Default:
   * 10.
   */
  maximumMessageRatePerSecond?: number;
  /**
   * Maximum number of characters in a single message. Messages are expected to be UTF-8 encoded and
   * this limit applies specifically to rune/code-point count, not number of bytes. Default: 500.
   */
  maximumMessageLength?: number;
  messageReviewHandler?: MessageReviewHandler;
  /**
   * Tags to attach to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for
   * details, including restrictions that apply to tags and "Tag naming limits and requirements";
   * Amazon IVS Chat has no constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Array of logging-configuration identifiers attached to the room. */
  loggingConfigurationIdentifiers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoomRequestSchema: Schema<CreateRoomRequest> = s.object<CreateRoomRequest>(
  {
    name: s.optional(s.string()),
    maximumMessageRatePerSecond: s.optional(s.int()),
    maximumMessageLength: s.optional(s.int()),
    messageReviewHandler: s.optional(s.lazy(() => messageReviewHandlerSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    loggingConfigurationIdentifiers: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
