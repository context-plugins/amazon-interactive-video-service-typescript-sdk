import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how video content fits within the participant tile: FILL (stretched), COVER (cropped), or
 * CONTAIN (letterboxed). Default: COVER.
 */
export const VideoFillModePipConfiguration = {
  Fill: "FILL",
  Cover: "COVER",
  Contain: "CONTAIN",
} as const;
export type VideoFillModePipConfiguration =
  | (typeof VideoFillModePipConfiguration)[keyof typeof VideoFillModePipConfiguration]
  | (string & {});

export const videoFillModePipConfigurationSchema: EnumSchema<VideoFillModePipConfiguration> =
  s.enumOf<VideoFillModePipConfiguration>(VideoFillModePipConfiguration);
