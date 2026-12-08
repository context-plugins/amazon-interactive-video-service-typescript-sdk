import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundExceptionError = {
  accessControlAllowOrigin?: string;
  accessControlExposeHeaders?: string;
  cacheControl?: string;
  contentSecurityPolicy?: string;
  strictTransportSecurity?: string;
  xContentTypeOptions?: string;
  xFrameOptions?: string;
  xAmznErrorType?: string;
  /** Request references a resource which does not exist. */
  exceptionMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionErrorSchema: Schema<ResourceNotFoundExceptionError> =
  s.object<ResourceNotFoundExceptionError>(
    {
      accessControlAllowOrigin: s.optional(s.string()),
      accessControlExposeHeaders: s.optional(s.string()),
      cacheControl: s.optional(s.string()),
      contentSecurityPolicy: s.optional(s.string()),
      strictTransportSecurity: s.optional(s.string()),
      xContentTypeOptions: s.optional(s.string()),
      xFrameOptions: s.optional(s.string()),
      xAmznErrorType: s.optional(s.string()),
      exceptionMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
