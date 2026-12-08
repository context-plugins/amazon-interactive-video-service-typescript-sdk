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
  batchGetChannelRequestSchema,
  type BatchGetChannelRequest,
} from "../models/batch-get-channel-request.js";
import {
  batchGetChannelResponseSchema,
  type BatchGetChannelResponse,
} from "../models/batch-get-channel-response.js";
import { serviceUnavailableSchema, type ServiceUnavailable } from "../models/service-unavailable.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Batchgetchannel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Channel
   *
   * @remarks
   * Performs GetChannel on multiple ARNs simultaneously.
   *
   * @returns Success
   *
   * @throws {@link Batchgetchannel.BatchGetChannelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchGetChannel(
    request: Batchgetchannel.BatchGetChannelRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetChannelResponse, Batchgetchannel.BatchGetChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/BatchGetChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetChannelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetChannelResponseSchema },
        errorFactory: Batchgetchannel.BatchGetChannelError,
      },
      options,
    );
  }
}

export namespace Batchgetchannel {
  export type BatchGetChannelRequestParams = {
    body?: BatchGetChannelRequest;
  };

  export class BatchGetChannelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailable", ServiceUnavailable>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetChannelError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 503, kind: "serviceUnavailable", decode: { kind: "json", schema: serviceUnavailableSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
