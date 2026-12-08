import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional transcode preset for the channel. This is selectable only for ADVANCED_HD and
 * ADVANCED_SD channel types. For those channel types, the default preset is
 * HIGHER_BANDWIDTH_DELIVERY. For other channel types (BASIC and STANDARD), preset is the empty
 * string ("").
 */
export const Preset = {
  HigherBandwidthDelivery: "HIGHER_BANDWIDTH_DELIVERY",
  ConstrainedBandwidthDelivery: "CONSTRAINED_BANDWIDTH_DELIVERY",
} as const;
export type Preset = (typeof Preset)[keyof typeof Preset] | (string & {});

export const presetSchema: EnumSchema<Preset> = s.enumOf<Preset>(Preset);
