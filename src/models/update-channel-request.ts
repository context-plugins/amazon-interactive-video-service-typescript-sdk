import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multitrackInputConfigurationSchema,
  type MultitrackInputConfiguration,
} from "./multitrack-input-configuration.js";
import { presetSchema, type Preset } from "./preset.js";
import { typeSchema, type Type } from "./type.js";

export type UpdateChannelRequest = {
  /** ARN of the channel to be updated. */
  arn: string;
  /** Channel name. */
  name?: string;
  /**
   * Channel latency mode. Use NORMAL to broadcast and deliver live video up to Full HD. Use LOW for
   * near-real-time interaction with viewers.
   */
  latencyMode?: string;
  /**
   * Channel type, which determines the allowable resolution and bitrate. If you exceed the
   * allowable input resolution or bitrate, the stream probably will disconnect immediately.
   * Default: STANDARD. For details, see Channel Types.
   */
  type?: Type;
  /** Whether the channel is private (enabled for playback authorization). */
  authorized?: boolean;
  /**
   * Recording-configuration ARN. A valid ARN value here both specifies the ARN and enables
   * recording. If this is set to an empty string, recording is disabled.
   */
  recordingConfigurationArn?: string;
  /** Whether the channel allows insecure RTMP and SRT ingest. Default: false. */
  insecureIngest?: boolean;
  /**
   * Optional transcode preset for the channel. This is selectable only for ADVANCED_HD and
   * ADVANCED_SD channel types. For those channel types, the default preset is
   * HIGHER_BANDWIDTH_DELIVERY. For other channel types (BASIC and STANDARD), preset is the empty
   * string ("").
   */
  preset?: Preset;
  /**
   * Playback-restriction-policy ARN. A valid ARN value here both specifies the ARN and enables
   * playback restriction. If this is set to an empty string, playback restriction policy is
   * disabled.
   */
  playbackRestrictionPolicyArn?: string;
  multitrackInputConfiguration?: MultitrackInputConfiguration;
  /**
   * Indicates which content-packaging format is used (MPEG-TS or fMP4). If
   * multitrackInputConfiguration is specified and enabled is true, then containerFormat is required
   * and must be set to FRAGMENTED_MP4. Otherwise, containerFormat may be set to TS or
   * FRAGMENTED_MP4. Default: TS.
   */
  containerFormat?: string;
  /** ARN of the ad configuration associated with the channel. */
  adConfigurationArn?: string;
  /**
   * Failover-slate-configuration ARN. A valid ARN value here both specifies the ARN and enables
   * failover slate. If this is set to an empty string, failover slate configuration is disabled.
   */
  failoverSlateConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateChannelRequestSchema: Schema<UpdateChannelRequest> = s.object<UpdateChannelRequest>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    latencyMode: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    authorized: s.optional(s.boolean()),
    recordingConfigurationArn: s.optional(s.string()),
    insecureIngest: s.optional(s.boolean()),
    preset: s.optional(s.lazy(() => presetSchema)),
    playbackRestrictionPolicyArn: s.optional(s.string()),
    multitrackInputConfiguration: s.optional(s.lazy(() => multitrackInputConfigurationSchema)),
    containerFormat: s.optional(s.string()),
    adConfigurationArn: s.optional(s.string()),
    failoverSlateConfigurationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
