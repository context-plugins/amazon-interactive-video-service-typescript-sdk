import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Detail = {
  /** The S3 bucket prefix under which the recording is stored. */
  recordingPrefix: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DetailSchema: Schema<S3Detail> = s.object<S3Detail>(
  {
    recordingPrefix: s.string(),
  },
  { additionalProperties: s.json() },
);
