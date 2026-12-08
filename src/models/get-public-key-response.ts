import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicKeySchema, type PublicKey } from "./public-key.js";

export type GetPublicKeyResponse = {
  publicKey?: PublicKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPublicKeyResponseSchema: Schema<GetPublicKeyResponse> = s.object<GetPublicKeyResponse>(
  {
    publicKey: s.optional(s.lazy(() => publicKeySchema)),
  },
  { additionalProperties: s.json() },
);
