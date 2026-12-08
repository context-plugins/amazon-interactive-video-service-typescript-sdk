import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ingestProtocolCreateIngestConfigurationRequestSchema,
  type IngestProtocolCreateIngestConfigurationRequest,
} from "./ingest-protocol-create-ingest-configuration-request.js";

export type CreateIngestConfigurationRequest = {
  /** Optional name that can be specified for the IngestConfiguration being created. */
  name?: string;
  /** ARN of the stage with which the IngestConfiguration is associated. */
  stageArn?: string;
  /**
   * Customer-assigned name to help identify the participant using the IngestConfiguration; this can
   * be used to link a participant to a user in the customer’s own systems. This can be any UTF-8
   * encoded text. This field is exposed to all stage participants and should not be used for
   * personally identifying, confidential, or sensitive information.
   */
  userId?: string;
  /**
   * Application-provided attributes to store in the IngestConfiguration and attach to a stage. Map
   * keys and values can contain UTF-8 encoded text. The maximum length of this field is 1 KB total.
   * This field is exposed to all stage participants and should not be used for personally
   * identifying, confidential, or sensitive information.
   */
  attributes?: Record<string, string>;
  /**
   * Type of ingest protocol that the user employs to broadcast. If this is set to RTMP,
   * insecureIngest must be set to true.
   */
  ingestProtocol: IngestProtocolCreateIngestConfigurationRequest;
  /**
   * Whether the stage allows insecure RTMP ingest. This must be set to true, if ingestProtocol is
   * set to RTMP. Default: false.
   */
  insecureIngest?: boolean;
  /** Indicates whether redundant ingest is enabled for the ingest configuration. Default: false. */
  redundantIngest?: boolean;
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

export const createIngestConfigurationRequestSchema: Schema<CreateIngestConfigurationRequest> =
  s.object<CreateIngestConfigurationRequest>(
    {
      name: s.optional(s.string()),
      stageArn: s.optional(s.string()),
      userId: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      ingestProtocol: ingestProtocolCreateIngestConfigurationRequestSchema,
      insecureIngest: s.optional(s.boolean()),
      redundantIngest: s.optional(s.boolean()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
