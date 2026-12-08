import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSessionSummarySchema, type StageSessionSummary } from "./stage-session-summary.js";

export type ListStageSessionsResponse = {
  /** List of matching stage sessions. */
  stageSessions: StageSessionSummary[];
  /**
   * If there are more stage sessions than maxResults, use nextToken in the request to get the next
   * set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStageSessionsResponseSchema: Schema<ListStageSessionsResponse> =
  s.object<ListStageSessionsResponse>(
    {
      stageSessions: s.array(s.lazy(() => stageSessionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
