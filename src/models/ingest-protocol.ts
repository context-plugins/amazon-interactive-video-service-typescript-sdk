import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of ingest protocol that the user employs for broadcasting. */
export const IngestProtocol = {
  Rtmp: "RTMP",
  Rtmps: "RTMPS",
} as const;
export type IngestProtocol = (typeof IngestProtocol)[keyof typeof IngestProtocol] | (string & {});

export const ingestProtocolSchema: EnumSchema<IngestProtocol> = s.enumOf<IngestProtocol>(IngestProtocol);
