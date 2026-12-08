import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IvschatThrottlingException = {
  message: string;
  resourceId: string;
  resourceType: string;
  limit: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ivschatThrottlingExceptionSchema: Schema<IvschatThrottlingException> =
  s.object<IvschatThrottlingException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      limit: s.int(),
    },
    { additionalProperties: s.json() },
  );
