import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of ingest protocol that the user employs to broadcast. If this is set to RTMP,
 * insecureIngest must be set to true.
 */
export const IngestProtocolCreateIngestConfigurationRequest = {
  Rtmp: "RTMP",
  Rtmps: "RTMPS",
} as const;
export type IngestProtocolCreateIngestConfigurationRequest =
  | (typeof IngestProtocolCreateIngestConfigurationRequest)[keyof typeof IngestProtocolCreateIngestConfigurationRequest]
  | (string & {});

export const ingestProtocolCreateIngestConfigurationRequestSchema: EnumSchema<IngestProtocolCreateIngestConfigurationRequest> =
  s.enumOf<IngestProtocolCreateIngestConfigurationRequest>(IngestProtocolCreateIngestConfigurationRequest);
