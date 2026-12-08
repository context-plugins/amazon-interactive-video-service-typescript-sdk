import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compositionSchema, type Composition } from "./composition.js";

export type StartCompositionResponse = {
  composition?: Composition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCompositionResponseSchema: Schema<StartCompositionResponse> =
  s.object<StartCompositionResponse>(
    {
      composition: s.optional(s.lazy(() => compositionSchema)),
    },
    { additionalProperties: s.json() },
  );
