import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationDetailSchema, type DestinationDetail } from "./destination-detail.js";
import {
  ivsrealtimeDestinationConfigurationSchema,
  type IvsrealtimeDestinationConfiguration,
} from "./ivsrealtime-destination-configuration.js";

export type Destination = {
  /** Unique identifier for this destination, assigned by IVS. */
  id: string;
  /** State of the Composition Destination. */
  state: string;
  /**
   * UTC time of the destination start. This is an ISO 8601 timestamp; note that this is returned as
   * a string.
   */
  startTime?: Date;
  /**
   * UTC time of the destination end. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  endTime?: Date;
  configuration: IvsrealtimeDestinationConfiguration;
  detail?: DestinationDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSchema: Schema<Destination> = s.object<Destination>(
  {
    id: s.string(),
    state: s.string(),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    configuration: ivsrealtimeDestinationConfigurationSchema,
    detail: s.optional(s.lazy(() => destinationDetailSchema)),
  },
  { additionalProperties: s.json() },
);
