import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Maximum resolution for multitrack input. Required if enabled is true. */
export const MaximumResolution = {
  Sd: "SD",
  Hd: "HD",
  FullHd: "FULL_HD",
} as const;
export type MaximumResolution = (typeof MaximumResolution)[keyof typeof MaximumResolution] | (string & {});

export const maximumResolutionSchema: EnumSchema<MaximumResolution> =
  s.enumOf<MaximumResolution>(MaximumResolution);
