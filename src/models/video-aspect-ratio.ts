import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the non-featured participant display mode, to control the aspect ratio of video tiles. VIDEO
 * is 16:9, SQUARE is 1:1, and PORTRAIT is 3:4. Default: VIDEO.
 */
export const VideoAspectRatio = {
  Auto: "AUTO",
  Video: "VIDEO",
  Square: "SQUARE",
  Portrait: "PORTRAIT",
} as const;
export type VideoAspectRatio = (typeof VideoAspectRatio)[keyof typeof VideoAspectRatio] | (string & {});

export const videoAspectRatioSchema: EnumSchema<VideoAspectRatio> =
  s.enumOf<VideoAspectRatio>(VideoAspectRatio);
