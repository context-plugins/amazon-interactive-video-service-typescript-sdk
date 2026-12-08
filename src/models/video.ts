import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Video = {
  /**
   * Video-resolution width. This must be an even number. Note that the maximum value is determined
   * by width times height, such that the maximum total pixels is 2073600 (1920x1080 or 1080x1920).
   * Default: 1280.
   */
  width?: number;
  /**
   * Video-resolution height. This must be an even number. Note that the maximum value is determined
   * by width times height, such that the maximum total pixels is 2073600 (1920x1080 or 1080x1920).
   * Default: 720.
   */
  height?: number;
  /** Video frame rate, in fps. Default: 30. */
  framerate?: number;
  /** Bitrate for generated output, in bps. Default: 2500000. */
  bitrate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSchema: Schema<Video> = s.object<Video>(
  {
    width: s.optional(s.int()),
    height: s.optional(s.int()),
    framerate: s.optional(s.float64()),
    bitrate: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
