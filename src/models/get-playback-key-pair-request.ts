import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPlaybackKeyPairRequest = {
  /** ARN of the key pair to be returned. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPlaybackKeyPairRequestSchema: Schema<GetPlaybackKeyPairRequest> =
  s.object<GetPlaybackKeyPairRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
