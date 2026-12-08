import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  channelNotBroadcastingSchema,
  type ChannelNotBroadcasting,
} from "../models/channel-not-broadcasting.js";
import { putMetadataRequestSchema, type PutMetadataRequest } from "../models/put-metadata-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Putmetadata {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Put Metadata
   *
   * @remarks
   * Inserts metadata into the active stream of the specified channel. At most 5 requests per second
   * per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your
   * needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests
   * per second per account are allowed. Also see Embedding Metadata within a Video Stream in the
   * Amazon IVS User Guide.
   *
   * @returns Success
   *
   * @throws {@link Putmetadata.PutMetadataError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putMetadata(
    request: Putmetadata.PutMetadataRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Putmetadata.PutMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/PutMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putMetadataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Putmetadata.PutMetadataError,
      },
      options,
    );
  }
}

export namespace Putmetadata {
  export type PutMetadataRequestParams = {
    body?: PutMetadataRequest;
  };

  export class PutMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"channelNotBroadcasting", ChannelNotBroadcasting>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutMetadataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "channelNotBroadcasting",
        decode: { kind: "json", schema: channelNotBroadcastingSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
