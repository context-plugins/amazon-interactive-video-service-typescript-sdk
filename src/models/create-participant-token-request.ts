import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateParticipantTokenRequest = {
  /** ARN of the stage to which this token is scoped. */
  stageArn: string;
  /** Duration (in minutes), after which the token expires. Default: 720 (12 hours). */
  duration?: number;
  /**
   * Name that can be specified to help identify the token. This can be any UTF-8 encoded text. This
   * field is exposed to all stage participants and should not be used for personally identifying,
   * confidential, or sensitive information.
   */
  userId?: string;
  /**
   * Application-provided attributes to encode into the token and attach to a stage. Map keys and
   * values can contain UTF-8 encoded text. The maximum length of this field is 1 KB total. This
   * field is exposed to all stage participants and should not be used for personally identifying,
   * confidential, or sensitive information.
   */
  attributes?: Record<string, string>;
  /**
   * Set of capabilities that the user is allowed to perform in the stage. Default: PUBLISH,
   * SUBSCRIBE.
   */
  capabilities?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createParticipantTokenRequestSchema: Schema<CreateParticipantTokenRequest> =
  s.object<CreateParticipantTokenRequest>(
    {
      stageArn: s.string(),
      duration: s.optional(s.int()),
      userId: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      capabilities: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
