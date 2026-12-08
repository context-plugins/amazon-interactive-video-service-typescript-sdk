import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolutionSchema, type Resolution } from "./resolution.js";

export type ThumbnailConfiguration = {
  /** Thumbnail recording mode. Default: INTERVAL. */
  recordingMode?: string;
  /**
   * The targeted thumbnail-generation interval in seconds. This is configurable (and required) only
   * if recordingMode is INTERVAL. Default: 60. Important: For the BASIC channel type, or the
   * STANDARD channel type with multitrack input, setting a value for targetIntervalSeconds does not
   * guarantee that thumbnails are generated at the specified interval. For thumbnails to be
   * generated at the targetIntervalSeconds interval, the IDR/Keyframe value for the input video
   * must be less than the targetIntervalSeconds value. See Amazon IVS Streaming Configuration for
   * information on setting IDR/Keyframe to the re
   */
  targetIntervalSeconds?: number;
  /**
   * Indicates the desired resolution of recorded thumbnails. Thumbnails are recorded at the
   * selected resolution if the corresponding rendition is available during the stream; otherwise,
   * they are recorded at source resolution. For more information about resolution values and their
   * corresponding height and width dimensions, see Auto-Record to Amazon S3. Default: Null (source
   * resolution is returned).
   */
  resolution?: Resolution;
  /**
   * Indicates the format in which thumbnails are recorded. SEQUENTIAL records all generated
   * thumbnails in a serial manner, to the media/thumbnails directory. LATEST saves the latest
   * thumbnail in media/latest_thumbnail/thumb.jpg and overwrites it at the interval specified by
   * targetIntervalSeconds. You can enable both SEQUENTIAL and LATEST. Default: SEQUENTIAL.
   */
  storage?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thumbnailConfigurationSchema: Schema<ThumbnailConfiguration> = s.object<ThumbnailConfiguration>(
  {
    recordingMode: s.optional(s.string()),
    targetIntervalSeconds: s.optional(s.int()),
    resolution: s.optional(s.lazy(() => resolutionSchema)),
    storage: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
