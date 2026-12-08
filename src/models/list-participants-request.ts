import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListParticipantsRequest = {
  /** Stage ARN. */
  stageArn: string;
  /** ID of the session within the stage. */
  sessionId: string;
  /**
   * Filters the response list to match the specified user ID. Only one of filterByUserId,
   * filterByPublished, filterByState, or filterByRecordingState can be provided per request. A
   * userId is a customer-assigned name to help identify the token; this can be used to link a
   * participant to a user in the customer’s own systems.
   */
  filterByUserId?: string;
  /**
   * Filters the response list to only show participants who published during the stage session.
   * Only one of filterByUserId, filterByPublished, filterByState, or filterByRecordingState can be
   * provided per request.
   */
  filterByPublished?: boolean;
  /**
   * Filters the response list to only show participants in the specified state. Only one of
   * filterByUserId, filterByPublished, filterByState, or filterByRecordingState can be provided per
   * request.
   */
  filterByState?: string;
  /**
   * The first participant to retrieve. This is used for pagination; see the nextToken response
   * field.
   */
  nextToken?: string;
  /** Maximum number of results to return. Default: 50. */
  maxResults?: number;
  /**
   * Filters the response list to only show participants with the specified recording state. Only
   * one of filterByUserId, filterByPublished, filterByState, or filterByRecordingState can be
   * provided per request.
   */
  filterByRecordingState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listParticipantsRequestSchema: Schema<ListParticipantsRequest> =
  s.object<ListParticipantsRequest>(
    {
      stageArn: s.string(),
      sessionId: s.string(),
      filterByUserId: s.optional(s.string()),
      filterByPublished: s.optional(s.boolean()),
      filterByState: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filterByRecordingState: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
