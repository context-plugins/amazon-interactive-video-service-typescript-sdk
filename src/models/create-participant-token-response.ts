import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantTokenSchema, type ParticipantToken } from "./participant-token.js";

export type CreateParticipantTokenResponse = {
  participantToken?: ParticipantToken;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createParticipantTokenResponseSchema: Schema<CreateParticipantTokenResponse> =
  s.object<CreateParticipantTokenResponse>(
    {
      participantToken: s.optional(s.lazy(() => participantTokenSchema)),
    },
    { additionalProperties: s.json() },
  );
