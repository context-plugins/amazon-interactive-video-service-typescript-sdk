import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DetailSchema, type S3Detail } from "./s3-detail.js";

export type DestinationDetail = {
  s3?: S3Detail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationDetailSchema: Schema<DestinationDetail> = s.object<DestinationDetail>(
  {
    s3: s.optional(s.lazy(() => s3DetailSchema)),
  },
  { additionalProperties: s.json() },
);
