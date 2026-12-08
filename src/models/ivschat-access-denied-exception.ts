import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IvschatAccessDeniedException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatAccessDeniedExceptionSchema: Schema<IvschatAccessDeniedException> =
  s.object<IvschatAccessDeniedException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
