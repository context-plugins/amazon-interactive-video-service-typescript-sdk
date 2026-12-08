import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines PiP behavior when all participants have left: STATIC (maintains original position/size)
 * or DYNAMIC (expands to full composition). Default: STATIC.
 */
export const PipBehavior = {
  Static: "STATIC",
  Dynamic: "DYNAMIC",
} as const;
export type PipBehavior = (typeof PipBehavior)[keyof typeof PipBehavior] | (string & {});

export const pipBehaviorSchema: EnumSchema<PipBehavior> = s.enumOf<PipBehavior>(PipBehavior);
