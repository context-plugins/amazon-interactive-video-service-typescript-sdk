import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPlaybackKeyPairsRequest = {
  /**
   * The first key pair to retrieve. This is used for pagination; see the nextToken response field.
   */
  nextToken?: string;
  /**
   * Maximum number of key pairs to return. Default: your service quota or 100, whichever is
   * smaller.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPlaybackKeyPairsRequestSchema: Schema<ListPlaybackKeyPairsRequest> =
  s.object<ListPlaybackKeyPairsRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
