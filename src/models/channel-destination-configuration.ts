import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelDestinationConfiguration = {
  /**
   * ARN of the channel to use for broadcasting. The channel and stage resources must be in the same
   * AWS account and region. The channel must be offline (not broadcasting).
   */
  channelArn: string;
  /**
   * ARN of the EncoderConfiguration resource. The encoder configuration and stage resources must be
   * in the same AWS account and region.
   */
  encoderConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelDestinationConfigurationSchema: Schema<ChannelDestinationConfiguration> =
  s.object<ChannelDestinationConfiguration>(
    {
      channelArn: s.string(),
      encoderConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
