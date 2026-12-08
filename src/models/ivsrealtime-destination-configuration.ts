import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelDestinationConfigurationSchema,
  type ChannelDestinationConfiguration,
} from "./channel-destination-configuration.js";
import {
  ivsrealtimeS3DestinationConfigurationSchema,
  type IvsrealtimeS3DestinationConfiguration,
} from "./ivsrealtime-s3-destination-configuration.js";

export type IvsrealtimeDestinationConfiguration = {
  /** Name that can be specified to help identify the destination. */
  name?: string;
  channel?: ChannelDestinationConfiguration;
  s3?: IvsrealtimeS3DestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivsrealtimeDestinationConfigurationSchema: Schema<IvsrealtimeDestinationConfiguration> =
  s.object<IvsrealtimeDestinationConfiguration>(
    {
      name: s.optional(s.string()),
      channel: s.optional(s.lazy(() => channelDestinationConfigurationSchema)),
      s3: s.optional(s.lazy(() => ivsrealtimeS3DestinationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
