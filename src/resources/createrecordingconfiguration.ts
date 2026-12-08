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
  createRecordingConfigurationRequestSchema,
  type CreateRecordingConfigurationRequest,
} from "../models/create-recording-configuration-request.js";
import {
  createRecordingConfigurationResponseSchema,
  type CreateRecordingConfigurationResponse,
} from "../models/create-recording-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Createrecordingconfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Recording Configuration
   *
   * @remarks
   * Creates a new recording configuration, used to enable recording to Amazon S3. Known issue: In
   * the us-east-1 region, if you use the Amazon Web Services CLI to create a recording
   * configuration, it returns success even if the S3 bucket is in a different region. In this case,
   * the state of the recording configuration is CREATE_FAILED (instead of ACTIVE). (In other
   * regions, the CLI correctly returns failure if the bucket is in a different region.) Workaround:
   * Ensure that your S3 bucket is in the same region as the recording configuration. If you create
   * a recording configuration in a different region as your S3 bucket, delete that recording
   * configuration and create a new one with an S3 bucket from the correct region.
   *
   * @returns Success
   *
   * @throws {@link Createrecordingconfiguration.CreateRecordingConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createRecordingConfiguration(
    request: Createrecordingconfiguration.CreateRecordingConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateRecordingConfigurationResponse,
    Createrecordingconfiguration.CreateRecordingConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateRecordingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createRecordingConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRecordingConfigurationResponseSchema },
        errorFactory: Createrecordingconfiguration.CreateRecordingConfigurationError,
      },
      options,
    );
  }
}

export namespace Createrecordingconfiguration {
  export type CreateRecordingConfigurationRequestParams = {
    body?: CreateRecordingConfigurationRequest;
  };

  export class CreateRecordingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecordingConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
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
