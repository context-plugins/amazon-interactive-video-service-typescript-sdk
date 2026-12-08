import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListChannelsRequest = {
  /** Filters the channel list to match the specified name. */
  filterByName?: string;
  /** Filters the channel list to match the specified recording-configuration ARN. */
  filterByRecordingConfigurationArn?: string;
  /** Filters the channel list to match the specified policy. */
  filterByPlaybackRestrictionPolicyArn?: string;
  /** Filters the channel list to match the specified ad configuration ARN. */
  filterByAdConfigurationArn?: string;
  /** Filters the channel list to match the specified failover-slate-configuration ARN. */
  filterByFailoverSlateConfigurationArn?: string;
  /**
   * The first channel to retrieve. This is used for pagination; see the nextToken response field.
   */
  nextToken?: string;
  /** Maximum number of channels to return. Default: 100. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChannelsRequestSchema: Schema<ListChannelsRequest> = s.object<ListChannelsRequest>(
  {
    filterByName: s.optional(s.string()),
    filterByRecordingConfigurationArn: s.optional(s.string()),
    filterByPlaybackRestrictionPolicyArn: s.optional(s.string()),
    filterByAdConfigurationArn: s.optional(s.string()),
    filterByFailoverSlateConfigurationArn: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
