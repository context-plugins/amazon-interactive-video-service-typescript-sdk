import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamKeySchema, type StreamKey } from "./stream-key.js";

export type GetStreamKeyResponse = {
  streamKey?: StreamKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamKeyResponseSchema: Schema<GetStreamKeyResponse> = s.object<GetStreamKeyResponse>(
  {
    streamKey: s.optional(s.lazy(() => streamKeySchema)),
  },
  { additionalProperties: s.json() },
);
