import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSchema, type Stream } from "./stream.js";

export type GetStreamResponse = {
  stream?: Stream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamResponseSchema: Schema<GetStreamResponse> = s.object<GetStreamResponse>(
  {
    stream: s.optional(s.lazy(() => streamSchema)),
  },
  { additionalProperties: s.json() },
);
