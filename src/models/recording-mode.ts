import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Thumbnail recording mode. Default: DISABLED. */
export const RecordingMode = {
  Interval: "INTERVAL",
  Disabled: "DISABLED",
} as const;
export type RecordingMode = (typeof RecordingMode)[keyof typeof RecordingMode] | (string & {});

export const recordingModeSchema: EnumSchema<RecordingMode> = s.enumOf<RecordingMode>(RecordingMode);
