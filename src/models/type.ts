import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Channel type, which determines the allowable resolution and bitrate. If you exceed the allowable
 * input resolution or bitrate, the stream probably will disconnect immediately. Default: STANDARD.
 * For details, see Channel Types.
 */
export const Type = {
  Basic: "BASIC",
  Standard: "STANDARD",
  AdvancedSd: "ADVANCED_SD",
  AdvancedHd: "ADVANCED_HD",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
