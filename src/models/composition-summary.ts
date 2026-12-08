import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSummarySchema, type DestinationSummary } from "./destination-summary.js";

export type CompositionSummary = {
  /** ARN of the Composition resource. */
  arn: string;
  /** ARN of the attached stage. */
  stageArn: string;
  /** Array of Destination objects. */
  destinations: DestinationSummary[];
  /** State of the Composition resource. */
  state: string;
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

export const compositionSummarySchema: Schema<CompositionSummary> = s.object<CompositionSummary>(
  {
    arn: s.string(),
    stageArn: s.string(),
    destinations: s.array(s.lazy(() => destinationSummarySchema)),
    state: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
