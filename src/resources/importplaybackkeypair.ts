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
import {
  importPlaybackKeyPairRequestSchema,
  type ImportPlaybackKeyPairRequest,
} from "../models/import-playback-key-pair-request.js";
import {
  importPlaybackKeyPairResponseSchema,
  type ImportPlaybackKeyPairResponse,
} from "../models/import-playback-key-pair-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Importplaybackkeypair {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Import Playback Key Pair
   *
   * @remarks
   * Imports the public portion of a new key pair and returns its arn and fingerprint. The
   * privateKey can then be used to generate viewer authorization tokens, to grant viewers access to
   * private channels. For more information, see Setting Up Private Channels in the Amazon IVS User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Importplaybackkeypair.ImportPlaybackKeyPairError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  importPlaybackKeyPair(
    request: Importplaybackkeypair.ImportPlaybackKeyPairRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ImportPlaybackKeyPairResponse, Importplaybackkeypair.ImportPlaybackKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ImportPlaybackKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importPlaybackKeyPairRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: importPlaybackKeyPairResponseSchema },
        errorFactory: Importplaybackkeypair.ImportPlaybackKeyPairError,
      },
      options,
    );
  }
}

export namespace Importplaybackkeypair {
  export type ImportPlaybackKeyPairRequestParams = {
    body?: ImportPlaybackKeyPairRequest;
  };

  export class ImportPlaybackKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportPlaybackKeyPairError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
