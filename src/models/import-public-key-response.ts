import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicKeySchema, type PublicKey } from "./public-key.js";

export type ImportPublicKeyResponse = {
  publicKey?: PublicKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importPublicKeyResponseSchema: Schema<ImportPublicKeyResponse> =
  s.object<ImportPublicKeyResponse>(
    {
      publicKey: s.optional(s.lazy(() => publicKeySchema)),
    },
    { additionalProperties: s.json() },
  );
