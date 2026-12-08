import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StageEndpoints = {
  /** Events endpoint. */
  events?: string;
  /** The endpoint to be used for IVS real-time streaming using the WHIP protocol. */
  whip?: string;
  /** The endpoint to be used for IVS real-time streaming using the RTMP protocol. */
  rtmp?: string;
  /** The endpoint to be used for IVS real-time streaming using the RTMPS protocol. */
  rtmps?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageEndpointsSchema: Schema<StageEndpoints> = s.object<StageEndpoints>(
  {
    events: s.optional(s.string()),
    whip: s.optional(s.string()),
    rtmp: s.optional(s.string()),
    rtmps: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
