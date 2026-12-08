import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestProtocolSchema, type IngestProtocol } from "./ingest-protocol.js";
import {
  redundantIngestCredentialSchema,
  type RedundantIngestCredential,
} from "./redundant-ingest-credential.js";

export type IvsrealtimeIngestConfiguration = {
  /** Ingest name */
  name?: string;
  /** Ingest configuration ARN. */
  arn: string;
  /** Type of ingest protocol that the user employs for broadcasting. */
  ingestProtocol: IngestProtocol;
  /** Ingest-key value for the RTMP(S) protocol. */
  streamKey: string;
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
  /**
   * A list of redundant ingest credentials, present only when redundantIngest is set to true. See
   * Redundant Ingest in IVS RTMP Publishing for details.
   */
  redundantIngestCredentials?: RedundantIngestCredential[];
  /**
   * Application-provided attributes to to store in the IngestConfiguration and attach to a stage.
   * Map keys and values can contain UTF-8 encoded text. The maximum length of this field is 1 KB
   * total. This field is exposed to all stage participants and should not be used for personally
   * identifying, confidential, or sensitive information.
   */
  attributes?: Record<string, string>;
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

export const ivsrealtimeIngestConfigurationSchema: Schema<IvsrealtimeIngestConfiguration> =
  s.object<IvsrealtimeIngestConfiguration>(
    {
      name: s.optional(s.string()),
      arn: s.string(),
      ingestProtocol: ingestProtocolSchema,
      streamKey: s.string(),
      stageArn: s.string(),
      participantId: s.string(),
      state: s.string(),
      userId: s.optional(s.string()),
      redundantIngest: s.optional(s.boolean()),
      redundantIngestCredentials: s.optional(s.array(s.lazy(() => redundantIngestCredentialSchema))),
      attributes: s.optional(s.record(s.string(), s.string())),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
