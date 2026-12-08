import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether multitrack input is allowed or required. Required if enabled is true. */
export const Policy = {
  Allow: "ALLOW",
  Require: "REQUIRE",
} as const;
export type Policy = (typeof Policy)[keyof typeof Policy] | (string & {});

export const policySchema: EnumSchema<Policy> = s.enumOf<Policy>(Policy);
