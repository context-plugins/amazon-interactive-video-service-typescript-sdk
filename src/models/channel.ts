import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multitrackInputConfigurationSchema,
  type MultitrackInputConfiguration,
} from "./multitrack-input-configuration.js";
import { presetSchema, type Preset } from "./preset.js";
import { srtSchema, type Srt } from "./srt.js";
import { typeSchema, type Type } from "./type.js";

export type Channel = {
  /** Channel ARN. */
  arn?: string;
  /** Channel name. */
  name?: string;
  /**
   * Channel latency mode. Use NORMAL to broadcast and deliver live video up to Full HD. Use LOW for
   * near-real-time interaction with viewers. Default: LOW.
   */
  latencyMode?: string;
  /**
   * Channel type, which determines the allowable resolution and bitrate. If you exceed the
   * allowable input resolution or bitrate, the stream probably will disconnect immediately.
   * Default: STANDARD. For details, see Channel Types.
   */
  type?: Type;
  /**
   * Recording-configuration ARN. A valid ARN value here both specifies the ARN and enables
   * recording. Default: "" (empty string, recording is disabled).
   */
  recordingConfigurationArn?: string;
  /**
   * Channel ingest endpoint, part of the definition of an ingest server, used when you set up
   * streaming software.
   */
  ingestEndpoint?: string;
  /** Channel playback URL. */
  playbackUrl?: string;
  /** Whether the channel is private (enabled for playback authorization). Default: false. */
  authorized?: boolean;
  /**
   * Tags attached to the resource. Array of 1-50 maps, each of the form string:string (key:value).
   * See Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for
   * details, including restrictions that apply to tags and "Tag naming limits and requirements";
   * Amazon IVS has no service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Whether the channel allows insecure RTMP ingest. Default: false. */
  insecureIngest?: boolean;
  /**
   * Optional transcode preset for the channel. This is selectable only for ADVANCED_HD and
   * ADVANCED_SD channel types. For those channel types, the default preset is
   * HIGHER_BANDWIDTH_DELIVERY. For other channel types (BASIC and STANDARD), preset is the empty
   * string ("").
   */
  preset?: Preset;
  srt?: Srt;
  /**
   * Playback-restriction-policy ARN. A valid ARN value here both specifies the ARN and enables
   * playback restriction. Default: "" (empty string, no playback restriction policy is applied).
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
   * failover slate. Default: "" (empty string, no failover slate configuration is applied).
   */
  failoverSlateConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSchema: Schema<Channel> = s.object<Channel>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    latencyMode: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    recordingConfigurationArn: s.optional(s.string()),
    ingestEndpoint: s.optional(s.string()),
    playbackUrl: s.optional(s.string()),
    authorized: s.optional(s.boolean()),
    tags: s.optional(s.record(s.string(), s.string())),
    insecureIngest: s.optional(s.boolean()),
    preset: s.optional(s.lazy(() => presetSchema)),
    srt: s.optional(s.lazy(() => srtSchema)),
    playbackRestrictionPolicyArn: s.optional(s.string()),
    multitrackInputConfiguration: s.optional(s.lazy(() => multitrackInputConfigurationSchema)),
    containerFormat: s.optional(s.string()),
    adConfigurationArn: s.optional(s.string()),
    failoverSlateConfigurationArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
