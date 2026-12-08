import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordingModeSchema, type RecordingMode } from "./recording-mode.js";
import { storageSchema, type Storage } from "./storage.js";

export type ParticipantThumbnailConfiguration = {
  /**
   * The targeted thumbnail-generation interval in seconds. This is configurable only if
   * recordingMode is INTERVAL. Default: 60.
   */
  targetIntervalSeconds?: number;
  /**
   * Indicates the format in which thumbnails are recorded. SEQUENTIAL records all generated
   * thumbnails in a serial manner, to the media/thumbnails/high directory. LATEST saves the latest
   * thumbnail in media/latest_thumbnail/high/thumb.jpg and overwrites it at the interval specified
   * by targetIntervalSeconds. You can enable both SEQUENTIAL and LATEST. Default: SEQUENTIAL.
   */
  storage?: Storage[];
  /** Thumbnail recording mode. Default: DISABLED. */
  recordingMode?: RecordingMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantThumbnailConfigurationSchema: Schema<ParticipantThumbnailConfiguration> =
  s.object<ParticipantThumbnailConfiguration>(
    {
      targetIntervalSeconds: s.optional(s.int()),
      storage: s.optional(s.array(s.lazy(() => storageSchema))),
      recordingMode: s.optional(s.lazy(() => recordingModeSchema)),
    },
    { additionalProperties: s.json() },
  );
