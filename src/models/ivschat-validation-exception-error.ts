import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type IvschatValidationExceptionError = {
  message: string;
  reason: string;
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatValidationExceptionErrorSchema: Schema<IvschatValidationExceptionError> =
  s.object<IvschatValidationExceptionError>(
    {
      message: s.string(),
      reason: s.string(),
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
