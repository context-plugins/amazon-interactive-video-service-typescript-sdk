import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageReviewHandler = {
  /**
   * Identifier of the message review handler. Currently this must be an ARN of a lambda function.
   */
  uri?: string;
  /**
   * Specifies the fallback behavior (whether the message is allowed or denied) if the handler does
   * not return a valid response, encounters an error, or times out. (For the timeout period, see
   * Service Quotas.) If allowed, the message is delivered with returned content to all users
   * connected to the room. If denied, the message is not delivered to any user. Default: ALLOW.
   */
  fallbackResult?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageReviewHandlerSchema: Schema<MessageReviewHandler> = s.object<MessageReviewHandler>(
  {
    uri: s.optional(s.string()),
    fallbackResult: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
