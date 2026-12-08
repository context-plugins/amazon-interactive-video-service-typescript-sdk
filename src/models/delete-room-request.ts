import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRoomRequest = {
  /** Identifier of the room to be deleted. Currently this must be an ARN. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRoomRequestSchema: Schema<DeleteRoomRequest> = s.object<DeleteRoomRequest>(
  {
    identifier: s.string(),
  },
  { additionalProperties: s.json() },
);
