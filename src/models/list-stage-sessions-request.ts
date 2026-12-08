import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStageSessionsRequest = {
  /** Stage ARN. */
  stageArn: string;
  /**
   * The first stage session to retrieve. This is used for pagination; see the nextToken response
   * field.
   */
  nextToken?: string;
  /** Maximum number of results to return. Default: 50. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStageSessionsRequestSchema: Schema<ListStageSessionsRequest> =
  s.object<ListStageSessionsRequest>(
    {
      stageArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
