import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageSchema, type Storage } from "./storage.js";

export type CompositionThumbnailConfiguration = {
  /** The targeted thumbnail-generation interval in seconds. Default: 60. */
  targetIntervalSeconds?: number;
  /**
   * Indicates the format in which thumbnails are recorded. SEQUENTIAL records all generated
   * thumbnails in a serial manner, to the media/thumbnails/(width)x(height) directory, where
   * (width) and (height) are the width and height of the thumbnail. LATEST saves the latest
   * thumbnail in media/latest_thumbnail/(width)x(height)/thumb.jpg and overwrites it at the
   * interval specified by targetIntervalSeconds. You can enable both SEQUENTIAL and LATEST.
   * Default: SEQUENTIAL.
   */
  storage?: Storage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositionThumbnailConfigurationSchema: Schema<CompositionThumbnailConfiguration> =
  s.object<CompositionThumbnailConfiguration>(
    {
      targetIntervalSeconds: s.optional(s.int()),
      storage: s.optional(s.array(s.lazy(() => storageSchema))),
    },
    { additionalProperties: s.json() },
  );
