import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";
import {
  failoverSlateConfigurationSchema,
  type FailoverSlateConfiguration,
} from "./failover-slate-configuration.js";
import { ingestConfigurationSchema, type IngestConfiguration } from "./ingest-configuration.js";
import { ingestConfigurationsSchema, type IngestConfigurations } from "./ingest-configurations.js";
import { recordingConfigurationSchema, type RecordingConfiguration } from "./recording-configuration.js";
import { streamEventSchema, type StreamEvent } from "./stream-event.js";

export type StreamSession = {
  /** Unique identifier for a live or previously live stream in the specified channel. */
  streamId?: string;
  /**
   * Time when the channel went live. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  startTime?: Date;
  /**
   * Time when the channel went offline. This is an ISO 8601 timestamp; note that this is returned
   * as a string. For live streams, this is NULL.
   */
  endTime?: Date;
  channel?: Channel;
  ingestConfiguration?: IngestConfiguration;
  ingestConfigurations?: IngestConfigurations;
  recordingConfiguration?: RecordingConfiguration;
  /**
   * List of Amazon IVS events that the stream encountered. The list is sorted by most recent events
   * and contains up to 500 events. For Amazon IVS events, see Using Amazon EventBridge with Amazon
   * IVS.
   */
  truncatedEvents?: StreamEvent[];
  failoverSlateConfiguration?: FailoverSlateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSessionSchema: Schema<StreamSession> = s.object<StreamSession>(
  {
    streamId: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    channel: s.optional(s.lazy(() => channelSchema)),
    ingestConfiguration: s.optional(s.lazy(() => ingestConfigurationSchema)),
    ingestConfigurations: s.optional(s.lazy(() => ingestConfigurationsSchema)),
    recordingConfiguration: s.optional(s.lazy(() => recordingConfigurationSchema)),
    truncatedEvents: s.optional(s.array(s.lazy(() => streamEventSchema))),
    failoverSlateConfiguration: s.optional(s.lazy(() => failoverSlateConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
