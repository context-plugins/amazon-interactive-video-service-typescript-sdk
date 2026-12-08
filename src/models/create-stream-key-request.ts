import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStreamKeyRequest = {
  /** ARN of the channel for which to create the stream key. */
  channelArn: string;
  /**
   * Array of 1-50 maps, each of the form string:string (key:value). See Best practices and
   * strategies in Tagging Amazon Web Services Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * service-specific constraints beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStreamKeyRequestSchema: Schema<CreateStreamKeyRequest> = s.object<CreateStreamKeyRequest>(
  {
    channelArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
