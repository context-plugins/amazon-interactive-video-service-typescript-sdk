import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playbackKeyPairSchema, type PlaybackKeyPair } from "./playback-key-pair.js";

export type ImportPlaybackKeyPairResponse = {
  keyPair?: PlaybackKeyPair;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importPlaybackKeyPairResponseSchema: Schema<ImportPlaybackKeyPairResponse> =
  s.object<ImportPlaybackKeyPairResponse>(
    {
      keyPair: s.optional(s.lazy(() => playbackKeyPairSchema)),
    },
    { additionalProperties: s.json() },
  );
