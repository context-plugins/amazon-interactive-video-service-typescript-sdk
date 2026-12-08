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
  listPlaybackKeyPairsRequestSchema,
  type ListPlaybackKeyPairsRequest,
} from "../models/list-playback-key-pairs-request.js";
import {
  listPlaybackKeyPairsResponseSchema,
  type ListPlaybackKeyPairsResponse,
} from "../models/list-playback-key-pairs-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Listplaybackkeypairs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Playback Key Pairs
   *
   * @remarks
   * Gets summary information about playback key pairs. For more information, see Setting Up Private
   * Channels in the Amazon IVS User Guide.
   *
   * @returns Success
   *
   * @throws {@link Listplaybackkeypairs.ListPlaybackKeyPairsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPlaybackKeyPairs(
    request: Listplaybackkeypairs.ListPlaybackKeyPairsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListPlaybackKeyPairsResponse, Listplaybackkeypairs.ListPlaybackKeyPairsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListPlaybackKeyPairs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPlaybackKeyPairsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPlaybackKeyPairsResponseSchema },
        errorFactory: Listplaybackkeypairs.ListPlaybackKeyPairsError,
      },
      options,
    );
  }
}

export namespace Listplaybackkeypairs {
  export type ListPlaybackKeyPairsRequestParams = {
    body?: ListPlaybackKeyPairsRequest;
  };

  export class ListPlaybackKeyPairsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPlaybackKeyPairsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
