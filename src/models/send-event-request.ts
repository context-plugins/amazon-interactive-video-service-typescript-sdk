import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendEventRequest = {
  /** Identifier of the room to which the event will be sent. Currently this must be an ARN. */
  roomIdentifier: string;
  /** Application-defined name of the event to send to clients. */
  eventName: string;
  /**
   * Application-defined metadata to attach to the event sent to clients. The maximum length of the
   * metadata is 1 KB total.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendEventRequestSchema: Schema<SendEventRequest> = s.object<SendEventRequest>(
  {
    roomIdentifier: s.string(),
    eventName: s.string(),
    attributes: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
