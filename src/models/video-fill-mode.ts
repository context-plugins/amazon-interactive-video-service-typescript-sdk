import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how video content fits within the participant tile: FILL (stretched), COVER (cropped), or
 * CONTAIN (letterboxed). When not set, videoFillMode defaults to COVER fill mode for participants
 * in the grid and to CONTAIN fill mode for featured participants.
 */
export const VideoFillMode = {
  Fill: "FILL",
  Cover: "COVER",
  Contain: "CONTAIN",
} as const;
export type VideoFillMode = (typeof VideoFillMode)[keyof typeof VideoFillMode] | (string & {});

export const videoFillModeSchema: EnumSchema<VideoFillMode> = s.enumOf<VideoFillMode>(VideoFillMode);
