import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gridConfigurationSchema, type GridConfiguration } from "./grid-configuration.js";
import { pipConfigurationSchema, type PipConfiguration } from "./pip-configuration.js";

export type LayoutConfiguration = {
  grid?: GridConfiguration;
  pip?: PipConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layoutConfigurationSchema: Schema<LayoutConfiguration> = s.object<LayoutConfiguration>(
  {
    grid: s.optional(s.lazy(() => gridConfigurationSchema)),
    pip: s.optional(s.lazy(() => pipConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
