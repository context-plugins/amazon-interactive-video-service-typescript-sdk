import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoSchema, type Video } from "./video.js";

export type EncoderConfiguration = {
  /** ARN of the EncoderConfiguration resource. */
  arn: string;
  /** Optional name to identify the resource. */
  name?: string;
  video?: Video;
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encoderConfigurationSchema: Schema<EncoderConfiguration> = s.object<EncoderConfiguration>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    video: s.optional(s.lazy(() => videoSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
