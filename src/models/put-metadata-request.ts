import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutMetadataRequest = {
  /**
   * ARN of the channel into which metadata is inserted. This channel must have an active stream.
   */
  channelArn: string;
  /** Metadata to insert into the stream. Maximum: 1 KB per request. */
  metadata: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putMetadataRequestSchema: Schema<PutMetadataRequest> = s.object<PutMetadataRequest>(
  {
    channelArn: s.string(),
    metadata: s.string(),
  },
  { additionalProperties: s.json() },
);
