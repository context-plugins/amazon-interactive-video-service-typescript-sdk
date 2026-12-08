import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantReplicaSchema, type ParticipantReplica } from "./participant-replica.js";

export type ListParticipantReplicasResponse = {
  /** List of all participant replicas. */
  replicas: ParticipantReplica[];
  /**
   * If there are more participants than maxResults, use nextToken in the request to get the next
   * set.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listParticipantReplicasResponseSchema: Schema<ListParticipantReplicasResponse> =
  s.object<ListParticipantReplicasResponse>(
    {
      replicas: s.array(s.lazy(() => participantReplicaSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
