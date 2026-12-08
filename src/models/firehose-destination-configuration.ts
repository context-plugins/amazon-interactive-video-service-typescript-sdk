import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirehoseDestinationConfiguration = {
  /** Name of the Amazon Kinesis Firehose delivery stream where chat activity will be logged. */
  deliveryStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firehoseDestinationConfigurationSchema: Schema<FirehoseDestinationConfiguration> =
  s.object<FirehoseDestinationConfiguration>(
    {
      deliveryStreamName: s.string(),
    },
    { additionalProperties: s.json() },
  );
