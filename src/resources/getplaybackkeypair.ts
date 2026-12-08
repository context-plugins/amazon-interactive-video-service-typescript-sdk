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
  getPlaybackKeyPairRequestSchema,
  type GetPlaybackKeyPairRequest,
} from "../models/get-playback-key-pair-request.js";
import {
  getPlaybackKeyPairResponseSchema,
  type GetPlaybackKeyPairResponse,
} from "../models/get-playback-key-pair-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Getplaybackkeypair {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Playback Key Pair
   *
   * @remarks
   * Gets a specified playback authorization key pair and returns the arn and fingerprint. The
   * privateKey held by the caller can be used to generate viewer authorization tokens, to grant
   * viewers access to private channels. For more information, see Setting Up Private Channels in
   * the Amazon IVS User Guide.
   *
   * @returns Success
   *
   * @throws {@link Getplaybackkeypair.GetPlaybackKeyPairError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPlaybackKeyPair(
    request: Getplaybackkeypair.GetPlaybackKeyPairRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetPlaybackKeyPairResponse, Getplaybackkeypair.GetPlaybackKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetPlaybackKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getPlaybackKeyPairRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPlaybackKeyPairResponseSchema },
        errorFactory: Getplaybackkeypair.GetPlaybackKeyPairError,
      },
      options,
    );
  }
}

export namespace Getplaybackkeypair {
  export type GetPlaybackKeyPairRequestParams = {
    body?: GetPlaybackKeyPairRequest;
  };

  export class GetPlaybackKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPlaybackKeyPairError> = [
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
