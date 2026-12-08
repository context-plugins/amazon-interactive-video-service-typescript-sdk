import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationExceptionField = {
  /** Name of the field which failed validation. */
  name: string;
  /** Explanation of the reason for the validation error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionFieldSchema: Schema<ValidationExceptionField> =
  s.object<ValidationExceptionField>(
    {
      name: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
