import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSummarySchema, type ChannelSummary } from "./channel-summary.js";

export type ListChannelsResponse = {
  /** List of the matching channels. */
  channels: ChannelSummary[];
  /**
   * If there are more channels than maxResults, use nextToken in the request to get the next set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChannelsResponseSchema: Schema<ListChannelsResponse> = s.object<ListChannelsResponse>(
  {
    channels: s.array(s.lazy(() => channelSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
