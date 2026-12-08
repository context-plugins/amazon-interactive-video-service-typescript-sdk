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
  channelNotBroadcastingSchema,
  type ChannelNotBroadcasting,
} from "../models/channel-not-broadcasting.js";
import { stopStreamRequestSchema, type StopStreamRequest } from "../models/stop-stream-request.js";
import { streamUnavailableSchema, type StreamUnavailable } from "../models/stream-unavailable.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Stopstream {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Stop Stream
   *
   * @remarks
   * Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction
   * with DeleteStreamKey to prevent further streaming to a channel. Many streaming client-software
   * libraries automatically reconnect a dropped RTMPS session, so to stop the stream permanently,
   * you may want to first revoke the streamKey attached to the channel.
   *
   * @returns Success
   *
   * @throws {@link Stopstream.StopStreamError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopStream(
    request: Stopstream.StopStreamRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stopstream.StopStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/StopStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => stopStreamRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stopstream.StopStreamError,
      },
      options,
    );
  }
}

export namespace Stopstream {
  export type StopStreamRequestParams = {
    body?: StopStreamRequest;
  };

  export class StopStreamError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"channelNotBroadcasting", ChannelNotBroadcasting>
      | Declared<"streamUnavailable", StreamUnavailable>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopStreamError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "channelNotBroadcasting",
        decode: { kind: "json", schema: channelNotBroadcastingSchema },
      },
      { on: 503, kind: "streamUnavailable", decode: { kind: "json", schema: streamUnavailableSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
