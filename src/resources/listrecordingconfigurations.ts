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
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listRecordingConfigurationsRequestSchema,
  type ListRecordingConfigurationsRequest,
} from "../models/list-recording-configurations-request.js";
import {
  listRecordingConfigurationsResponseSchema,
  type ListRecordingConfigurationsResponse,
} from "../models/list-recording-configurations-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Listrecordingconfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Recording Configurations
   *
   * @remarks
   * Gets summary information about all recording configurations in your account, in the Amazon Web
   * Services region where the API request is processed.
   *
   * @returns Success
   *
   * @throws {@link Listrecordingconfigurations.ListRecordingConfigurationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRecordingConfigurations(
    request: Listrecordingconfigurations.ListRecordingConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListRecordingConfigurationsResponse,
    Listrecordingconfigurations.ListRecordingConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListRecordingConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listRecordingConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRecordingConfigurationsResponseSchema },
        errorFactory: Listrecordingconfigurations.ListRecordingConfigurationsError,
      },
      options,
    );
  }
}

export namespace Listrecordingconfigurations {
  export type ListRecordingConfigurationsRequestParams = {
    body?: ListRecordingConfigurationsRequest;
  };

  export class ListRecordingConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecordingConfigurationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
