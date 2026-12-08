import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { renditionSchema, type Rendition } from "./rendition.js";

export type RenditionConfiguration = {
  /**
   * Indicates which set of renditions are recorded for a stream. For BASIC channels, the CUSTOM
   * value has no effect. If CUSTOM is specified, a set of renditions must be specified in the
   * renditions field. Default: ALL.
   */
  renditionSelection?: string;
  /**
   * Indicates which renditions are recorded for a stream, if renditionSelection is CUSTOM;
   * otherwise, this field is irrelevant. The selected renditions are recorded if they are available
   * during the stream. If a selected rendition is unavailable, the best available rendition is
   * recorded. For details on the resolution dimensions of each rendition, see Auto-Record to Amazon
   * S3.
   */
  renditions?: Rendition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renditionConfigurationSchema: Schema<RenditionConfiguration> = s.object<RenditionConfiguration>(
  {
    renditionSelection: s.optional(s.string()),
    renditions: s.optional(s.array(s.lazy(() => renditionSchema))),
  },
  { additionalProperties: s.json() },
);
