import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ivsrealtimeDestinationConfigurationSchema,
  type IvsrealtimeDestinationConfiguration,
} from "./ivsrealtime-destination-configuration.js";
import { layoutConfigurationSchema, type LayoutConfiguration } from "./layout-configuration.js";

export type StartCompositionRequest = {
  /** ARN of the stage to be used for compositing. */
  stageArn: string;
  /** Idempotency token. */
  idempotencyToken?: string;
  layout?: LayoutConfiguration;
  /** Array of destination configuration. */
  destinations: IvsrealtimeDestinationConfiguration[];
  /**
   * Tags attached to the resource. Array of maps, each of the form string:string (key:value). See
   * Best practices and strategies in Tagging AWS Resources and Tag Editor for details, including
   * restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no
   * constraints on tags beyond what is documented there.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCompositionRequestSchema: Schema<StartCompositionRequest> =
  s.object<StartCompositionRequest>(
    {
      stageArn: s.string(),
      idempotencyToken: s.optional(s.string()),
      layout: s.optional(s.lazy(() => layoutConfigurationSchema)),
      destinations: s.array(s.lazy(() => ivsrealtimeDestinationConfigurationSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
