import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchStartViewerSessionRevocationViewerSessionSchema,
  type BatchStartViewerSessionRevocationViewerSession,
} from "./batch-start-viewer-session-revocation-viewer-session.js";

export type BatchStartViewerSessionRevocationRequest = {
  /** Array of viewer sessions, one per channel-ARN and viewer-ID pair. */
  viewerSessions: BatchStartViewerSessionRevocationViewerSession[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartViewerSessionRevocationRequestSchema: Schema<BatchStartViewerSessionRevocationRequest> =
  s.object<BatchStartViewerSessionRevocationRequest>(
    {
      viewerSessions: s.array(s.lazy(() => batchStartViewerSessionRevocationViewerSessionSchema)),
    },
    { additionalProperties: s.json() },
  );
