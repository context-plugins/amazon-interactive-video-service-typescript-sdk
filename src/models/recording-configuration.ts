import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import { renditionConfigurationSchema, type RenditionConfiguration } from "./rendition-configuration.js";
import { thumbnailConfigurationSchema, type ThumbnailConfiguration } from "./thumbnail-configuration.js";

export type RecordingConfiguration = {
  /** Recording-configuration ARN. */
  arn: string;
  /** Recording-configuration name. The value does not need to be unique. */
  name?: string;
  destinationConfiguration: DestinationConfiguration;
  /**
   * Indicates the current state of the recording configuration. When the state is ACTIVE, the
   * configuration is ready for recording a channel stream.
   */
  state: string;
  /**
   * Tags attached to the resource. Array of 1-50 maps, each of the form string:string (key:value).
   * See Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for
   * details, including restrictions that apply to tags and "Tag naming limits and requirements";
   * Amazon IVS has no service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  thumbnailConfiguration?: ThumbnailConfiguration;
  /**
   * If a broadcast disconnects and then reconnects within the specified interval, the multiple
   * streams will be considered a single broadcast and merged together. Default: 0.
   */
  recordingReconnectWindowSeconds?: number;
  renditionConfiguration?: RenditionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingConfigurationSchema: Schema<RecordingConfiguration> = s.object<RecordingConfiguration>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    destinationConfiguration: destinationConfigurationSchema,
    state: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    thumbnailConfiguration: s.optional(s.lazy(() => thumbnailConfigurationSchema)),
    recordingReconnectWindowSeconds: s.optional(s.int()),
    renditionConfiguration: s.optional(s.lazy(() => renditionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
