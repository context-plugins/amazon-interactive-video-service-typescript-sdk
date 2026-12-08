import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { layoutConfigurationSchema, type LayoutConfiguration } from "./layout-configuration.js";

export type Composition = {
  /** ARN of the Composition resource. */
  arn: string;
  /** ARN of the stage used as input */
  stageArn: string;
  /** State of the Composition. */
  state: string;
  layout: LayoutConfiguration;
  /**
   * Array of Destination objects. A Composition can contain either one destination (channel or s3)
   * or two (one channel and one s3).
   */
  destinations: Destination[];
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  /**
   * UTC time of the Composition start. This is an ISO 8601 timestamp; note that this is returned as
   * a string.
   */
  startTime?: Date;
  /**
   * UTC time of the Composition end. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositionSchema: Schema<Composition> = s.object<Composition>(
  {
    arn: s.string(),
    stageArn: s.string(),
    state: s.string(),
    layout: layoutConfigurationSchema,
    destinations: s.array(s.lazy(() => destinationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
