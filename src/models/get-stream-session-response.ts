import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSessionSchema, type StreamSession } from "./stream-session.js";

export type GetStreamSessionResponse = {
  streamSession?: StreamSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamSessionResponseSchema: Schema<GetStreamSessionResponse> =
  s.object<GetStreamSessionResponse>(
    {
      streamSession: s.optional(s.lazy(() => streamSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
