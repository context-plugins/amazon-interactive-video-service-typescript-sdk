import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestProtocolSchema, type IngestProtocol } from "./ingest-protocol.js";

export type IngestConfigurationSummary = {
  /** Ingest name. */
  name?: string;
  /** Ingest configuration ARN. */
  arn: string;
  /** Type of ingest protocol that the user employs for broadcasting. */
  ingestProtocol: IngestProtocol;
  /** ARN of the stage with which the IngestConfiguration is associated. */
  stageArn: string;
  /** ID of the participant within the stage. */
  participantId: string;
  /**
   * State of the ingest configuration. It is ACTIVE if a publisher currently is publishing to the
   * stage associated with the ingest configuration.
   */
  state: string;
  /**
   * Customer-assigned name to help identify the participant using the IngestConfiguration; this can
   * be used to link a participant to a user in the customer’s own systems. This can be any UTF-8
   * encoded text. This field is exposed to all stage participants and should not be used for
   * personally identifying, confidential, or sensitive information.
   */
  userId?: string;
  /** Indicates whether redundant ingest is enabled for the ingest configuration. */
  redundantIngest?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestConfigurationSummarySchema: Schema<IngestConfigurationSummary> =
  s.object<IngestConfigurationSummary>(
    {
      name: s.optional(s.string()),
      arn: s.string(),
      ingestProtocol: ingestProtocolSchema,
      stageArn: s.string(),
      participantId: s.string(),
      state: s.string(),
      userId: s.optional(s.string()),
      redundantIngest: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
