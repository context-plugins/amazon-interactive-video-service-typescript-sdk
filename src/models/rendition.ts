import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Rendition = {
  Sd: "SD",
  Hd: "HD",
  FullHd: "FULL_HD",
  LowestResolution: "LOWEST_RESOLUTION",
} as const;
export type Rendition = (typeof Rendition)[keyof typeof Rendition] | (string & {});

export const renditionSchema: EnumSchema<Rendition> = s.enumOf<Rendition>(Rendition);
