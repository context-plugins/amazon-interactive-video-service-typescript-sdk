import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedundantIngestCredential = {
  /** ID of the participant within the stage. */
  participantId?: string;
  /** Ingest-key value. */
  streamKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redundantIngestCredentialSchema: Schema<RedundantIngestCredential> =
  s.object<RedundantIngestCredential>(
    {
      participantId: s.optional(s.string()),
      streamKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
