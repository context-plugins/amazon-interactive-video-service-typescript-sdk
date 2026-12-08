import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Determines the corner position of the PiP window. Default: BOTTOM_RIGHT. */
export const PipPosition = {
  TopLeft: "TOP_LEFT",
  TopRight: "TOP_RIGHT",
  BottomLeft: "BOTTOM_LEFT",
  BottomRight: "BOTTOM_RIGHT",
} as const;
export type PipPosition = (typeof PipPosition)[keyof typeof PipPosition] | (string & {});

export const pipPositionSchema: EnumSchema<PipPosition> = s.enumOf<PipPosition>(PipPosition);
