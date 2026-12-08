import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantSummarySchema, type ParticipantSummary } from "./participant-summary.js";

export type ListParticipantsResponse = {
  /** List of the matching participants (summary information only). */
  participants: ParticipantSummary[];
  /**
   * If there are more participants than maxResults, use nextToken in the request to get the next
   * set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listParticipantsResponseSchema: Schema<ListParticipantsResponse> =
  s.object<ListParticipantsResponse>(
    {
      participants: s.array(s.lazy(() => participantSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
