import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCompositionsRequest = {
  /** Filters the Composition list to match the specified Stage ARN. */
  filterByStageArn?: string;
  /**
   * Filters the Composition list to match the specified EncoderConfiguration attached to at least
   * one of its output.
   */
  filterByEncoderConfigurationArn?: string;
  /**
   * The first Composition to retrieve. This is used for pagination; see the nextToken response
   * field.
   */
  nextToken?: string;
  /** Maximum number of results to return. Default: 100. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCompositionsRequestSchema: Schema<ListCompositionsRequest> =
  s.object<ListCompositionsRequest>(
    {
      filterByStageArn: s.optional(s.string()),
      filterByEncoderConfigurationArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
