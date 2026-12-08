import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IvschatConflictExceptionError = {
  message: string;
  resourceId: string;
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatConflictExceptionErrorSchema: Schema<IvschatConflictExceptionError> =
  s.object<IvschatConflictExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
