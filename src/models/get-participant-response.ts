import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantSchema, type Participant } from "./participant.js";

export type GetParticipantResponse = {
  participant?: Participant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getParticipantResponseSchema: Schema<GetParticipantResponse> = s.object<GetParticipantResponse>(
  {
    participant: s.optional(s.lazy(() => participantSchema)),
  },
  { additionalProperties: s.json() },
);
