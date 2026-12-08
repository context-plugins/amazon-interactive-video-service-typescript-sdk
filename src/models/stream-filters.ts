import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamFilters = {
  /** The stream’s health. */
  health?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamFiltersSchema: Schema<StreamFilters> = s.object<StreamFilters>(
  {
    health: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
