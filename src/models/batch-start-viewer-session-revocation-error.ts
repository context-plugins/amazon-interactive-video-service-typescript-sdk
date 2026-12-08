import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchStartViewerSessionRevocationError = {
  /** Channel ARN. */
  channelArn: string;
  /** The ID of the viewer session to revoke. */
  viewerId: string;
  /** Error code. */
  code?: string;
  /** Error message, determined by the application. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartViewerSessionRevocationErrorSchema: Schema<BatchStartViewerSessionRevocationError> =
  s.object<BatchStartViewerSessionRevocationError>(
    {
      channelArn: s.string(),
      viewerId: s.string(),
      code: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
