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
  batchStartViewerSessionRevocationRequestSchema,
  type BatchStartViewerSessionRevocationRequest,
} from "../models/batch-start-viewer-session-revocation-request.js";
import {
  batchStartViewerSessionRevocationResponseSchema,
  type BatchStartViewerSessionRevocationResponse,
} from "../models/batch-start-viewer-session-revocation-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Batchstartviewersessionrevocation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Start Viewer Session Revocation
   *
   * @remarks
   * Performs StartViewerSessionRevocation on multiple channel ARN and viewer ID pairs
   * simultaneously.
   *
   * @returns Success
   *
   * @throws {@link Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchStartViewerSessionRevocation(
    request: Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchStartViewerSessionRevocationResponse,
    Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/BatchStartViewerSessionRevocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchStartViewerSessionRevocationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchStartViewerSessionRevocationResponseSchema },
        errorFactory: Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError,
      },
      options,
    );
  }
}

export namespace Batchstartviewersessionrevocation {
  export type BatchStartViewerSessionRevocationRequestParams = {
    body?: BatchStartViewerSessionRevocationRequest;
  };

  export class BatchStartViewerSessionRevocationApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchStartViewerSessionRevocationApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
