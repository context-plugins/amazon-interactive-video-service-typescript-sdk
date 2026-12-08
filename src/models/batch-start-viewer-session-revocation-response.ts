import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchStartViewerSessionRevocationErrorSchema,
  type BatchStartViewerSessionRevocationError,
} from "./batch-start-viewer-session-revocation-error.js";

export type BatchStartViewerSessionRevocationResponse = {
  /** See Access-Control-Allow-Origin in the MDN Web Docs. */
  accessControlAllowOrigin?: string;
  /** See Access-Control-Expose-Headers in the MDN Web Docs. */
  accessControlExposeHeaders?: string;
  /** See Cache-Control in the MDN Web Docs. */
  cacheControl?: string;
  /** See Content-Security-Policy in the MDN Web Docs. */
  contentSecurityPolicy?: string;
  /** See Strict-Transport-Security in the MDN Web Docs. */
  strictTransportSecurity?: string;
  /** See X-Content-Type-Options in the MDN Web Docs. */
  xContentTypeOptions?: string;
  /** See X-Frame-Options in the MDN Web Docs. */
  xFrameOptions?: string;
  /** Each error object is related to a specific channelArn and viewerId pair in the request. */
  errors?: BatchStartViewerSessionRevocationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartViewerSessionRevocationResponseSchema: Schema<BatchStartViewerSessionRevocationResponse> =
  s.object<BatchStartViewerSessionRevocationResponse>(
    {
      accessControlAllowOrigin: s.optional(s.string()),
      accessControlExposeHeaders: s.optional(s.string()),
      cacheControl: s.optional(s.string()),
      contentSecurityPolicy: s.optional(s.string()),
      strictTransportSecurity: s.optional(s.string()),
      xContentTypeOptions: s.optional(s.string()),
      xFrameOptions: s.optional(s.string()),
      errors: s.optional(s.array(s.lazy(() => batchStartViewerSessionRevocationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
