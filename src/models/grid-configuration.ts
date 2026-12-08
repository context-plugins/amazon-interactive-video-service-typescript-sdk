import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoAspectRatioSchema, type VideoAspectRatio } from "./video-aspect-ratio.js";
import { videoFillModeSchema, type VideoFillMode } from "./video-fill-mode.js";

export type GridConfiguration = {
  /**
   * This attribute name identifies the featured slot. A participant with this attribute set to
   * "true" (as a string value) in ParticipantTokenConfiguration is placed in the featured slot.
   * Default: "" (no featured participant).
   */
  featuredParticipantAttribute?: string;
  /**
   * Determines whether to omit participants with stopped video in the composition. Default: false.
   */
  omitStoppedVideo?: boolean;
  /**
   * Sets the non-featured participant display mode, to control the aspect ratio of video tiles.
   * VIDEO is 16:9, SQUARE is 1:1, and PORTRAIT is 3:4. Default: VIDEO.
   */
  videoAspectRatio?: VideoAspectRatio;
  /**
   * Defines how video content fits within the participant tile: FILL (stretched), COVER (cropped),
   * or CONTAIN (letterboxed). When not set, videoFillMode defaults to COVER fill mode for
   * participants in the grid and to CONTAIN fill mode for featured participants.
   */
  videoFillMode?: VideoFillMode;
  /** Specifies the spacing between participant tiles in pixels. Default: 2. */
  gridGap?: number;
  /**
   * Attribute name in ParticipantTokenConfiguration identifying the participant ordering key.
   * Participants with participantOrderAttribute set to "" or not specified are ordered based on
   * their arrival time into the stage.
   */
  participantOrderAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gridConfigurationSchema: Schema<GridConfiguration> = s.object<GridConfiguration>(
  {
    featuredParticipantAttribute: s.optional(s.string()),
    omitStoppedVideo: s.optional(s.boolean()),
    videoAspectRatio: s.optional(s.lazy(() => videoAspectRatioSchema)),
    videoFillMode: s.optional(s.lazy(() => videoFillModeSchema)),
    gridGap: s.optional(s.int()),
    participantOrderAttribute: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
