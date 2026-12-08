import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRoomRequest = {
  /**
   * Identifier of the room for which the configuration is to be retrieved. Currently this must be
   * an ARN.
   */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoomRequestSchema: Schema<GetRoomRequest> = s.object<GetRoomRequest>(
  {
    identifier: s.string(),
  },
  { additionalProperties: s.json() },
);
