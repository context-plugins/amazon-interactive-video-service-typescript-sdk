import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IvschatConflictException = {
  message: string;
  resourceId: string;
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatConflictExceptionSchema: Schema<IvschatConflictException> =
  s.object<IvschatConflictException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
