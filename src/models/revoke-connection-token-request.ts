import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevokeConnectionTokenRequest = {
  /** The ID of the connection token to revoke. */
  tokenId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeConnectionTokenRequestSchema: Schema<RevokeConnectionTokenRequest> =
  s.object<RevokeConnectionTokenRequest>(
    {
      tokenId: s.string(),
    },
    { additionalProperties: s.json() },
  );
