import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of ingest protocol that the participant employs for broadcasting. */
export const Protocol = {
  Unknown: "UNKNOWN",
  Whip: "WHIP",
  Rtmp: "RTMP",
  Rtmps: "RTMPS",
} as const;
export type Protocol = (typeof Protocol)[keyof typeof Protocol] | (string & {});

export const protocolSchema: EnumSchema<Protocol> = s.enumOf<Protocol>(Protocol);
