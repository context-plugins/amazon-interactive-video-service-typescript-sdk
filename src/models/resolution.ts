import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the desired resolution of recorded thumbnails. Thumbnails are recorded at the selected
 * resolution if the corresponding rendition is available during the stream; otherwise, they are
 * recorded at source resolution. For more information about resolution values and their
 * corresponding height and width dimensions, see Auto-Record to Amazon S3. Default: Null (source
 * resolution is returned).
 */
export const Resolution = {
  Sd: "SD",
  Hd: "HD",
  FullHd: "FULL_HD",
  LowestResolution: "LOWEST_RESOLUTION",
} as const;
export type Resolution = (typeof Resolution)[keyof typeof Resolution] | (string & {});

export const resolutionSchema: EnumSchema<Resolution> = s.enumOf<Resolution>(Resolution);
