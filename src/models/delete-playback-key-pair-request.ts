import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePlaybackKeyPairRequest = {
  /** ARN of the key pair to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePlaybackKeyPairRequestSchema: Schema<DeletePlaybackKeyPairRequest> =
  s.object<DeletePlaybackKeyPairRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
