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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { listChannelsRequestSchema, type ListChannelsRequest } from "../models/list-channels-request.js";
import { listChannelsResponseSchema, type ListChannelsResponse } from "../models/list-channels-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Listchannels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Channels
   *
   * @remarks
   * Gets summary information about all channels in your account, in the Amazon Web Services region
   * where the API request is processed. This list can be filtered to match a specified name or
   * recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you
   * try to use both filters, you will get an error (409 ConflictException).
   *
   * @returns Success
   *
   * @throws {@link Listchannels.ListChannelsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listChannels(
    request: Listchannels.ListChannelsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListChannelsResponse, Listchannels.ListChannelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListChannels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listChannelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listChannelsResponseSchema },
        errorFactory: Listchannels.ListChannelsError,
      },
      options,
    );
  }
}

export namespace Listchannels {
  export type ListChannelsRequestParams = {
    body?: ListChannelsRequest;
  };

  export class ListChannelsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListChannelsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
