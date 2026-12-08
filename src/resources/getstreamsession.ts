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
  getStreamSessionRequestSchema,
  type GetStreamSessionRequest,
} from "../models/get-stream-session-request.js";
import {
  getStreamSessionResponseSchema,
  type GetStreamSessionResponse,
} from "../models/get-stream-session-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Getstreamsession {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Stream Session
   *
   * @remarks
   * Gets metadata on a specified stream.
   *
   * @returns Success
   *
   * @throws {@link Getstreamsession.GetStreamSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStreamSession(
    request: Getstreamsession.GetStreamSessionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetStreamSessionResponse, Getstreamsession.GetStreamSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetStreamSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getStreamSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getStreamSessionResponseSchema },
        errorFactory: Getstreamsession.GetStreamSessionError,
      },
      options,
    );
  }
}

export namespace Getstreamsession {
  export type GetStreamSessionRequestParams = {
    body?: GetStreamSessionRequest;
  };

  export class GetStreamSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamSessionError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
