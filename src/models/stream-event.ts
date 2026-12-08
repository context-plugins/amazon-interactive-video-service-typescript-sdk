import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamEvent = {
  /** Name that identifies the stream event within a type. */
  name?: string;
  /** Logical group for certain events. */
  type?: string;
  /**
   * Time when the event occurred. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  eventTime?: Date;
  /**
   * Provides additional details about the stream event. There are several values; the long
   * descriptions are provided in the IVS console but not delivered through the IVS API or
   * EventBridge. Multitrack-related codes are used only for certain Session Ended events.
   * MultitrackInputNotAllowed — The broadcast client attempted to connect with multitrack input,
   * but multitrack input was not enabled on the channel. Check your broadcast software settings or
   * set MultitrackInputConfiguration.Policy to ALLOW or REQUIRE. MultitrackInputRequired — The
   * broadcast client attempted to connect with single-track video,
   */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamEventSchema: Schema<StreamEvent> = s.object<StreamEvent>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    eventTime: s.optional(s.dateTime()),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
