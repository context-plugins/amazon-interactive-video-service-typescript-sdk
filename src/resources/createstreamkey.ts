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
  createStreamKeyRequestSchema,
  type CreateStreamKeyRequest,
} from "../models/create-stream-key-request.js";
import {
  createStreamKeyResponseSchema,
  type CreateStreamKeyResponse,
} from "../models/create-stream-key-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Createstreamkey {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stream Key
   *
   * @remarks
   * Creates a stream key, used to initiate a stream, for the specified channel ARN. Note that
   * CreateChannel creates a stream key. If you subsequently use CreateStreamKey on the same
   * channel, it will fail because a stream key already exists and there is a limit of 1 stream key
   * per channel. To reset the stream key on a channel, use DeleteStreamKey and then
   * CreateStreamKey.
   *
   * @returns Success
   *
   * @throws {@link Createstreamkey.CreateStreamKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createStreamKey(
    request: Createstreamkey.CreateStreamKeyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateStreamKeyResponse, Createstreamkey.CreateStreamKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateStreamKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createStreamKeyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStreamKeyResponseSchema },
        errorFactory: Createstreamkey.CreateStreamKeyError,
      },
      options,
    );
  }
}

export namespace Createstreamkey {
  export type CreateStreamKeyRequestParams = {
    body?: CreateStreamKeyRequest;
  };

  export class CreateStreamKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
