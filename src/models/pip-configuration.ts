import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipBehaviorSchema, type PipBehavior } from "./pip-behavior.js";
import { pipPositionSchema, type PipPosition } from "./pip-position.js";
import {
  videoFillModePipConfigurationSchema,
  type VideoFillModePipConfiguration,
} from "./video-fill-mode-pip-configuration.js";

export type PipConfiguration = {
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
   * Defines how video content fits within the participant tile: FILL (stretched), COVER (cropped),
   * or CONTAIN (letterboxed). Default: COVER.
   */
  videoFillMode?: VideoFillModePipConfiguration;
  /** Specifies the spacing between participant tiles in pixels. Default: 0. */
  gridGap?: number;
  /**
   * Specifies the participant for the PiP window. A participant with this attribute set to "true"
   * (as a string value) in ParticipantTokenConfiguration is placed in the PiP slot. Default: "" (no
   * PiP participant).
   */
  pipParticipantAttribute?: string;
  /**
   * Defines PiP behavior when all participants have left: STATIC (maintains original position/size)
   * or DYNAMIC (expands to full composition). Default: STATIC.
   */
  pipBehavior?: PipBehavior;
  /**
   * Sets the PiP window’s offset position in pixels from the closest edges determined by
   * PipPosition. Default: 0.
   */
  pipOffset?: number;
  /** Determines the corner position of the PiP window. Default: BOTTOM_RIGHT. */
  pipPosition?: PipPosition;
  /**
   * Specifies the width of the PiP window in pixels. When this is not set explicitly, pipWidth’s
   * value will be based on the size of the composition and the aspect ratio of the participant’s
   * video.
   */
  pipWidth?: number;
  /**
   * Specifies the height of the PiP window in pixels. When this is not set explicitly, pipHeight’s
   * value will be based on the size of the composition and the aspect ratio of the participant’s
   * video.
   */
  pipHeight?: number;
  /**
   * Attribute name in ParticipantTokenConfiguration identifying the participant ordering key.
   * Participants with participantOrderAttribute set to "" or not specified are ordered based on
   * their arrival time into the stage.
   */
  participantOrderAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipConfigurationSchema: Schema<PipConfiguration> = s.object<PipConfiguration>(
  {
    featuredParticipantAttribute: s.optional(s.string()),
    omitStoppedVideo: s.optional(s.boolean()),
    videoFillMode: s.optional(s.lazy(() => videoFillModePipConfigurationSchema)),
    gridGap: s.optional(s.int()),
    pipParticipantAttribute: s.optional(s.string()),
    pipBehavior: s.optional(s.lazy(() => pipBehaviorSchema)),
    pipOffset: s.optional(s.int()),
    pipPosition: s.optional(s.lazy(() => pipPositionSchema)),
    pipWidth: s.optional(s.int()),
    pipHeight: s.optional(s.int()),
    participantOrderAttribute: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
