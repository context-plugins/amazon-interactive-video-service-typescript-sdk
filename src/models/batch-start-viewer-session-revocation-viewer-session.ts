import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchStartViewerSessionRevocationViewerSession = {
  /** The ARN of the channel associated with the viewer session to revoke. */
  channelArn: string;
  /**
   * The ID of the viewer associated with the viewer session to revoke. Do not use this field for
   * personally identifying, confidential, or sensitive information.
   */
  viewerId: string;
  /**
   * An optional filter on which versions of the viewer session to revoke. All versions less than or
   * equal to the specified version will be revoked. Default: 0.
   */
  viewerSessionVersionsLessThanOrEqualTo?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartViewerSessionRevocationViewerSessionSchema: Schema<BatchStartViewerSessionRevocationViewerSession> =
  s.object<BatchStartViewerSessionRevocationViewerSession>(
    {
      channelArn: s.string(),
      viewerId: s.string(),
      viewerSessionVersionsLessThanOrEqualTo: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
