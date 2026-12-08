import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSummarySchema, type StageSummary } from "./stage-summary.js";

export type ListStagesResponse = {
  /** List of the matching stages (summary information only). */
  stages: StageSummary[];
  /** If there are more stages than maxResults, use nextToken in the request to get the next set. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStagesResponseSchema: Schema<ListStagesResponse> = s.object<ListStagesResponse>(
  {
    stages: s.array(s.lazy(() => stageSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
