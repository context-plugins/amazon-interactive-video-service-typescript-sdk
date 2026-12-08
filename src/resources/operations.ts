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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createAdConfigurationRequestSchema,
  type CreateAdConfigurationRequest,
} from "../models/create-ad-configuration-request.js";
import {
  createAdConfigurationResponseSchema,
  type CreateAdConfigurationResponse,
} from "../models/create-ad-configuration-response.js";
import {
  createChatTokenRequestSchema,
  type CreateChatTokenRequest,
} from "../models/create-chat-token-request.js";
import {
  createChatTokenResponseSchema,
  type CreateChatTokenResponse,
} from "../models/create-chat-token-response.js";
import {
  createEncoderConfigurationRequestSchema,
  type CreateEncoderConfigurationRequest,
} from "../models/create-encoder-configuration-request.js";
import {
  createEncoderConfigurationResponseSchema,
  type CreateEncoderConfigurationResponse,
} from "../models/create-encoder-configuration-response.js";
import {
  createFailoverSlateConfigurationRequestSchema,
  type CreateFailoverSlateConfigurationRequest,
} from "../models/create-failover-slate-configuration-request.js";
import {
  createFailoverSlateConfigurationResponseSchema,
  type CreateFailoverSlateConfigurationResponse,
} from "../models/create-failover-slate-configuration-response.js";
import {
  createIngestConfigurationRequestSchema,
  type CreateIngestConfigurationRequest,
} from "../models/create-ingest-configuration-request.js";
import {
  createIngestConfigurationResponseSchema,
  type CreateIngestConfigurationResponse,
} from "../models/create-ingest-configuration-response.js";
import {
  createLoggingConfigurationRequestSchema,
  type CreateLoggingConfigurationRequest,
} from "../models/create-logging-configuration-request.js";
import {
  createLoggingConfigurationResponseSchema,
  type CreateLoggingConfigurationResponse,
} from "../models/create-logging-configuration-response.js";
import {
  createParticipantTokenRequestSchema,
  type CreateParticipantTokenRequest,
} from "../models/create-participant-token-request.js";
import {
  createParticipantTokenResponseSchema,
  type CreateParticipantTokenResponse,
} from "../models/create-participant-token-response.js";
import {
  createPlaybackRestrictionPolicyRequestSchema,
  type CreatePlaybackRestrictionPolicyRequest,
} from "../models/create-playback-restriction-policy-request.js";
import {
  createPlaybackRestrictionPolicyResponseSchema,
  type CreatePlaybackRestrictionPolicyResponse,
} from "../models/create-playback-restriction-policy-response.js";
import { createRoomRequestSchema, type CreateRoomRequest } from "../models/create-room-request.js";
import { createRoomResponseSchema, type CreateRoomResponse } from "../models/create-room-response.js";
import { createStageRequestSchema, type CreateStageRequest } from "../models/create-stage-request.js";
import { createStageResponseSchema, type CreateStageResponse } from "../models/create-stage-response.js";
import {
  createStorageConfigurationRequestSchema,
  type CreateStorageConfigurationRequest,
} from "../models/create-storage-configuration-request.js";
import {
  createStorageConfigurationResponseSchema,
  type CreateStorageConfigurationResponse,
} from "../models/create-storage-configuration-response.js";
import {
  deleteAdConfigurationRequestSchema,
  type DeleteAdConfigurationRequest,
} from "../models/delete-ad-configuration-request.js";
import {
  deleteEncoderConfigurationRequestSchema,
  type DeleteEncoderConfigurationRequest,
} from "../models/delete-encoder-configuration-request.js";
import {
  deleteFailoverSlateConfigurationRequestSchema,
  type DeleteFailoverSlateConfigurationRequest,
} from "../models/delete-failover-slate-configuration-request.js";
import {
  deleteIngestConfigurationRequestSchema,
  type DeleteIngestConfigurationRequest,
} from "../models/delete-ingest-configuration-request.js";
import {
  deleteLoggingConfigurationRequestSchema,
  type DeleteLoggingConfigurationRequest,
} from "../models/delete-logging-configuration-request.js";
import { deleteMessageRequestSchema, type DeleteMessageRequest } from "../models/delete-message-request.js";
import {
  deleteMessageResponseSchema,
  type DeleteMessageResponse,
} from "../models/delete-message-response.js";
import {
  deletePlaybackRestrictionPolicyRequestSchema,
  type DeletePlaybackRestrictionPolicyRequest,
} from "../models/delete-playback-restriction-policy-request.js";
import {
  deletePublicKeyRequestSchema,
  type DeletePublicKeyRequest,
} from "../models/delete-public-key-request.js";
import { deleteRoomRequestSchema, type DeleteRoomRequest } from "../models/delete-room-request.js";
import { deleteStageRequestSchema, type DeleteStageRequest } from "../models/delete-stage-request.js";
import {
  deleteStorageConfigurationRequestSchema,
  type DeleteStorageConfigurationRequest,
} from "../models/delete-storage-configuration-request.js";
import {
  disconnectParticipantRequestSchema,
  type DisconnectParticipantRequest,
} from "../models/disconnect-participant-request.js";
import {
  disconnectUserRequestSchema,
  type DisconnectUserRequest,
} from "../models/disconnect-user-request.js";
import {
  getAdConfigurationRequestSchema,
  type GetAdConfigurationRequest,
} from "../models/get-ad-configuration-request.js";
import {
  getAdConfigurationResponseSchema,
  type GetAdConfigurationResponse,
} from "../models/get-ad-configuration-response.js";
import {
  getCompositionRequestSchema,
  type GetCompositionRequest,
} from "../models/get-composition-request.js";
import {
  getCompositionResponseSchema,
  type GetCompositionResponse,
} from "../models/get-composition-response.js";
import {
  getEncoderConfigurationRequestSchema,
  type GetEncoderConfigurationRequest,
} from "../models/get-encoder-configuration-request.js";
import {
  getEncoderConfigurationResponseSchema,
  type GetEncoderConfigurationResponse,
} from "../models/get-encoder-configuration-response.js";
import {
  getFailoverSlateConfigurationRequestSchema,
  type GetFailoverSlateConfigurationRequest,
} from "../models/get-failover-slate-configuration-request.js";
import {
  getFailoverSlateConfigurationResponseSchema,
  type GetFailoverSlateConfigurationResponse,
} from "../models/get-failover-slate-configuration-response.js";
import {
  getIngestConfigurationRequestSchema,
  type GetIngestConfigurationRequest,
} from "../models/get-ingest-configuration-request.js";
import {
  getIngestConfigurationResponseSchema,
  type GetIngestConfigurationResponse,
} from "../models/get-ingest-configuration-response.js";
import {
  getLoggingConfigurationRequestSchema,
  type GetLoggingConfigurationRequest,
} from "../models/get-logging-configuration-request.js";
import {
  getLoggingConfigurationResponseSchema,
  type GetLoggingConfigurationResponse,
} from "../models/get-logging-configuration-response.js";
import {
  getParticipantRequestSchema,
  type GetParticipantRequest,
} from "../models/get-participant-request.js";
import {
  getParticipantResponseSchema,
  type GetParticipantResponse,
} from "../models/get-participant-response.js";
import {
  getPlaybackRestrictionPolicyRequestSchema,
  type GetPlaybackRestrictionPolicyRequest,
} from "../models/get-playback-restriction-policy-request.js";
import {
  getPlaybackRestrictionPolicyResponseSchema,
  type GetPlaybackRestrictionPolicyResponse,
} from "../models/get-playback-restriction-policy-response.js";
import { getPublicKeyRequestSchema, type GetPublicKeyRequest } from "../models/get-public-key-request.js";
import { getPublicKeyResponseSchema, type GetPublicKeyResponse } from "../models/get-public-key-response.js";
import { getRoomRequestSchema, type GetRoomRequest } from "../models/get-room-request.js";
import { getRoomResponseSchema, type GetRoomResponse } from "../models/get-room-response.js";
import { getStageRequestSchema, type GetStageRequest } from "../models/get-stage-request.js";
import { getStageResponseSchema, type GetStageResponse } from "../models/get-stage-response.js";
import {
  getStageSessionRequestSchema,
  type GetStageSessionRequest,
} from "../models/get-stage-session-request.js";
import {
  getStageSessionResponseSchema,
  type GetStageSessionResponse,
} from "../models/get-stage-session-response.js";
import {
  getStorageConfigurationRequestSchema,
  type GetStorageConfigurationRequest,
} from "../models/get-storage-configuration-request.js";
import {
  getStorageConfigurationResponseSchema,
  type GetStorageConfigurationResponse,
} from "../models/get-storage-configuration-response.js";
import {
  importPublicKeyRequestSchema,
  type ImportPublicKeyRequest,
} from "../models/import-public-key-request.js";
import {
  importPublicKeyResponseSchema,
  type ImportPublicKeyResponse,
} from "../models/import-public-key-response.js";
import { insertAdBreakRequestSchema, type InsertAdBreakRequest } from "../models/insert-ad-break-request.js";
import {
  insertAdBreakResponseSchema,
  type InsertAdBreakResponse,
} from "../models/insert-ad-break-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  ivschatAccessDeniedExceptionSchema,
  type IvschatAccessDeniedException,
} from "../models/ivschat-access-denied-exception.js";
import {
  ivschatConflictExceptionSchema,
  type IvschatConflictException,
} from "../models/ivschat-conflict-exception.js";
import {
  ivschatResourceNotFoundExceptionSchema,
  type IvschatResourceNotFoundException,
} from "../models/ivschat-resource-not-found-exception.js";
import {
  ivschatServiceQuotaExceededExceptionSchema,
  type IvschatServiceQuotaExceededException,
} from "../models/ivschat-service-quota-exceeded-exception.js";
import {
  ivschatThrottlingExceptionSchema,
  type IvschatThrottlingException,
} from "../models/ivschat-throttling-exception.js";
import {
  ivschatValidationExceptionSchema,
  type IvschatValidationException,
} from "../models/ivschat-validation-exception.js";
import {
  listAdConfigurationsRequestSchema,
  type ListAdConfigurationsRequest,
} from "../models/list-ad-configurations-request.js";
import {
  listAdConfigurationsResponseSchema,
  type ListAdConfigurationsResponse,
} from "../models/list-ad-configurations-response.js";
import {
  listCompositionsRequestSchema,
  type ListCompositionsRequest,
} from "../models/list-compositions-request.js";
import {
  listCompositionsResponseSchema,
  type ListCompositionsResponse,
} from "../models/list-compositions-response.js";
import {
  listEncoderConfigurationsRequestSchema,
  type ListEncoderConfigurationsRequest,
} from "../models/list-encoder-configurations-request.js";
import {
  listEncoderConfigurationsResponseSchema,
  type ListEncoderConfigurationsResponse,
} from "../models/list-encoder-configurations-response.js";
import {
  listFailoverSlateConfigurationsRequestSchema,
  type ListFailoverSlateConfigurationsRequest,
} from "../models/list-failover-slate-configurations-request.js";
import {
  listFailoverSlateConfigurationsResponseSchema,
  type ListFailoverSlateConfigurationsResponse,
} from "../models/list-failover-slate-configurations-response.js";
import {
  listIngestConfigurationsRequestSchema,
  type ListIngestConfigurationsRequest,
} from "../models/list-ingest-configurations-request.js";
import {
  listIngestConfigurationsResponseSchema,
  type ListIngestConfigurationsResponse,
} from "../models/list-ingest-configurations-response.js";
import {
  listLoggingConfigurationsRequestSchema,
  type ListLoggingConfigurationsRequest,
} from "../models/list-logging-configurations-request.js";
import {
  listLoggingConfigurationsResponseSchema,
  type ListLoggingConfigurationsResponse,
} from "../models/list-logging-configurations-response.js";
import {
  listParticipantEventsRequestSchema,
  type ListParticipantEventsRequest,
} from "../models/list-participant-events-request.js";
import {
  listParticipantEventsResponseSchema,
  type ListParticipantEventsResponse,
} from "../models/list-participant-events-response.js";
import {
  listParticipantReplicasRequestSchema,
  type ListParticipantReplicasRequest,
} from "../models/list-participant-replicas-request.js";
import {
  listParticipantReplicasResponseSchema,
  type ListParticipantReplicasResponse,
} from "../models/list-participant-replicas-response.js";
import {
  listParticipantsRequestSchema,
  type ListParticipantsRequest,
} from "../models/list-participants-request.js";
import {
  listParticipantsResponseSchema,
  type ListParticipantsResponse,
} from "../models/list-participants-response.js";
import {
  listPlaybackRestrictionPoliciesRequestSchema,
  type ListPlaybackRestrictionPoliciesRequest,
} from "../models/list-playback-restriction-policies-request.js";
import {
  listPlaybackRestrictionPoliciesResponseSchema,
  type ListPlaybackRestrictionPoliciesResponse,
} from "../models/list-playback-restriction-policies-response.js";
import {
  listPublicKeysRequestSchema,
  type ListPublicKeysRequest,
} from "../models/list-public-keys-request.js";
import {
  listPublicKeysResponseSchema,
  type ListPublicKeysResponse,
} from "../models/list-public-keys-response.js";
import { listRoomsRequestSchema, type ListRoomsRequest } from "../models/list-rooms-request.js";
import { listRoomsResponseSchema, type ListRoomsResponse } from "../models/list-rooms-response.js";
import {
  listStageSessionsRequestSchema,
  type ListStageSessionsRequest,
} from "../models/list-stage-sessions-request.js";
import {
  listStageSessionsResponseSchema,
  type ListStageSessionsResponse,
} from "../models/list-stage-sessions-response.js";
import { listStagesRequestSchema, type ListStagesRequest } from "../models/list-stages-request.js";
import { listStagesResponseSchema, type ListStagesResponse } from "../models/list-stages-response.js";
import {
  listStorageConfigurationsRequestSchema,
  type ListStorageConfigurationsRequest,
} from "../models/list-storage-configurations-request.js";
import {
  listStorageConfigurationsResponseSchema,
  type ListStorageConfigurationsResponse,
} from "../models/list-storage-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  revokeConnectionTokenRequestSchema,
  type RevokeConnectionTokenRequest,
} from "../models/revoke-connection-token-request.js";
import { sendEventRequestSchema, type SendEventRequest } from "../models/send-event-request.js";
import { sendEventResponseSchema, type SendEventResponse } from "../models/send-event-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startCompositionRequestSchema,
  type StartCompositionRequest,
} from "../models/start-composition-request.js";
import {
  startCompositionResponseSchema,
  type StartCompositionResponse,
} from "../models/start-composition-response.js";
import {
  startParticipantReplicationRequestSchema,
  type StartParticipantReplicationRequest,
} from "../models/start-participant-replication-request.js";
import {
  startParticipantReplicationResponseSchema,
  type StartParticipantReplicationResponse,
} from "../models/start-participant-replication-response.js";
import {
  stopCompositionRequestSchema,
  type StopCompositionRequest,
} from "../models/stop-composition-request.js";
import {
  stopParticipantReplicationRequestSchema,
  type StopParticipantReplicationRequest,
} from "../models/stop-participant-replication-request.js";
import {
  stopParticipantReplicationResponseSchema,
  type StopParticipantReplicationResponse,
} from "../models/stop-participant-replication-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAdConfigurationRequestSchema,
  type UpdateAdConfigurationRequest,
} from "../models/update-ad-configuration-request.js";
import {
  updateAdConfigurationResponseSchema,
  type UpdateAdConfigurationResponse,
} from "../models/update-ad-configuration-response.js";
import {
  updateFailoverSlateConfigurationRequestSchema,
  type UpdateFailoverSlateConfigurationRequest,
} from "../models/update-failover-slate-configuration-request.js";
import {
  updateFailoverSlateConfigurationResponseSchema,
  type UpdateFailoverSlateConfigurationResponse,
} from "../models/update-failover-slate-configuration-response.js";
import {
  updateIngestConfigurationRequestSchema,
  type UpdateIngestConfigurationRequest,
} from "../models/update-ingest-configuration-request.js";
import {
  updateIngestConfigurationResponseSchema,
  type UpdateIngestConfigurationResponse,
} from "../models/update-ingest-configuration-response.js";
import {
  updateLoggingConfigurationRequestSchema,
  type UpdateLoggingConfigurationRequest,
} from "../models/update-logging-configuration-request.js";
import {
  updateLoggingConfigurationResponseSchema,
  type UpdateLoggingConfigurationResponse,
} from "../models/update-logging-configuration-response.js";
import {
  updatePlaybackRestrictionPolicyRequestSchema,
  type UpdatePlaybackRestrictionPolicyRequest,
} from "../models/update-playback-restriction-policy-request.js";
import {
  updatePlaybackRestrictionPolicyResponseSchema,
  type UpdatePlaybackRestrictionPolicyResponse,
} from "../models/update-playback-restriction-policy-response.js";
import { updateRoomRequestSchema, type UpdateRoomRequest } from "../models/update-room-request.js";
import { updateRoomResponseSchema, type UpdateRoomResponse } from "../models/update-room-response.js";
import { updateStageRequestSchema, type UpdateStageRequest } from "../models/update-stage-request.js";
import { updateStageResponseSchema, type UpdateStageResponse } from "../models/update-stage-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ad Configuration
   *
   * @remarks
   * Creates a new ad configuration to be used for server-side ad insertion.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateAdConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createAdConfiguration(
    request: Operations.CreateAdConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAdConfigurationResponse, Operations.CreateAdConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateAdConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createAdConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAdConfigurationResponseSchema },
        errorFactory: Operations.CreateAdConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Chat Token
   *
   * @remarks
   * Creates an encrypted token that is used by a chat participant to establish an individual
   * WebSocket chat connection to a room. When the token is used to connect to chat, the connection
   * is valid for the session duration specified in the request. The token becomes invalid at the
   * token-expiration timestamp included in the response. Use the capabilities field to permit an
   * end user to send messages or moderate a room. The attributes field securely attaches structured
   * data to the chat session; the data is included within each message sent by the end user and
   * received by other participants in the room. Common use cases for attributes include passing
   * end-user profile data like an icon, display name, colors, badges, and other display features.
   * Encryption keys are owned by Amazon IVS Chat and never used directly by your application.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateChatTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createChatToken(
    request: Operations.CreateChatTokenRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateChatTokenResponse, Operations.CreateChatTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/CreateChatToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createChatTokenRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createChatTokenResponseSchema },
        errorFactory: Operations.CreateChatTokenError,
      },
      options,
    );
  }

  /**
   * Create Encoder Configuration
   *
   * @remarks
   * Creates an EncoderConfiguration object.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateEncoderConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createEncoderConfiguration(
    request: Operations.CreateEncoderConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEncoderConfigurationResponse, Operations.CreateEncoderConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/CreateEncoderConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createEncoderConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEncoderConfigurationResponseSchema },
        errorFactory: Operations.CreateEncoderConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Failover Slate Configuration
   *
   * @remarks
   * Creates a new failover slate configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateFailoverSlateConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createFailoverSlateConfiguration(
    request: Operations.CreateFailoverSlateConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFailoverSlateConfigurationResponse, Operations.CreateFailoverSlateConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreateFailoverSlateConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createFailoverSlateConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFailoverSlateConfigurationResponseSchema },
        errorFactory: Operations.CreateFailoverSlateConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Ingest Configuration
   *
   * @remarks
   * Creates a new IngestConfiguration resource, used to specify the ingest protocol for a stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateIngestConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createIngestConfiguration(
    request: Operations.CreateIngestConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateIngestConfigurationResponse, Operations.CreateIngestConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/CreateIngestConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createIngestConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIngestConfigurationResponseSchema },
        errorFactory: Operations.CreateIngestConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Logging Configuration
   *
   * @remarks
   * Creates a logging configuration that allows clients to store and record sent messages.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateLoggingConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLoggingConfiguration(
    request: Operations.CreateLoggingConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLoggingConfigurationResponse, Operations.CreateLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/CreateLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createLoggingConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLoggingConfigurationResponseSchema },
        errorFactory: Operations.CreateLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Participant Token
   *
   * @remarks
   * Creates an additional token for a specified stage. This can be done after stage creation or
   * when tokens expire. Tokens always are scoped to the stage for which they are created.
   * Encryption keys are owned by Amazon IVS and never used directly by your application.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateParticipantTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createParticipantToken(
    request: Operations.CreateParticipantTokenRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateParticipantTokenResponse, Operations.CreateParticipantTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/CreateParticipantToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createParticipantTokenRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createParticipantTokenResponseSchema },
        errorFactory: Operations.CreateParticipantTokenError,
      },
      options,
    );
  }

  /**
   * Create Playback Restriction Policy
   *
   * @remarks
   * Creates a new playback restriction policy, for constraining playback by countries and/or
   * origins.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePlaybackRestrictionPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createPlaybackRestrictionPolicy(
    request: Operations.CreatePlaybackRestrictionPolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePlaybackRestrictionPolicyResponse, Operations.CreatePlaybackRestrictionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/CreatePlaybackRestrictionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPlaybackRestrictionPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPlaybackRestrictionPolicyResponseSchema },
        errorFactory: Operations.CreatePlaybackRestrictionPolicyError,
      },
      options,
    );
  }

  /**
   * Create Room
   *
   * @remarks
   * Creates a room that allows clients to connect and pass messages.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateRoomError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createRoom(
    request: Operations.CreateRoomRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRoomResponse, Operations.CreateRoomError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/CreateRoom"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createRoomRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRoomResponseSchema },
        errorFactory: Operations.CreateRoomError,
      },
      options,
    );
  }

  /**
   * Create Stage
   *
   * @remarks
   * Creates a new stage (and optionally participant tokens).
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createStage(
    request: Operations.CreateStageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateStageResponse, Operations.CreateStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/CreateStage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createStageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStageResponseSchema },
        errorFactory: Operations.CreateStageError,
      },
      options,
    );
  }

  /**
   * Create Storage Configuration
   *
   * @remarks
   * Creates a new storage configuration, used to enable recording to Amazon S3. When a
   * StorageConfiguration is created, IVS will modify the S3 bucketPolicy of the provided bucket.
   * This will ensure that IVS has sufficient permissions to write content to the provided bucket.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateStorageConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createStorageConfiguration(
    request: Operations.CreateStorageConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateStorageConfigurationResponse, Operations.CreateStorageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/CreateStorageConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createStorageConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStorageConfigurationResponseSchema },
        errorFactory: Operations.CreateStorageConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Ad Configuration
   *
   * @remarks
   * Deletes the specified ad configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteAdConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteAdConfiguration(
    request: Operations.DeleteAdConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteAdConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteAdConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteAdConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteAdConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Encoder Configuration
   *
   * @remarks
   * Deletes an EncoderConfiguration resource. Ensures that no Compositions are using this template;
   * otherwise, returns an error.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteEncoderConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteEncoderConfiguration(
    request: Operations.DeleteEncoderConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteEncoderConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/DeleteEncoderConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteEncoderConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteEncoderConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Failover Slate Configuration
   *
   * @remarks
   * Deletes the specified failover slate configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteFailoverSlateConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteFailoverSlateConfiguration(
    request: Operations.DeleteFailoverSlateConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteFailoverSlateConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeleteFailoverSlateConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteFailoverSlateConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteFailoverSlateConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Ingest Configuration
   *
   * @remarks
   * Deletes a specified IngestConfiguration, so it can no longer be used to broadcast. An
   * IngestConfiguration cannot be deleted if the publisher is actively streaming to a stage, unless
   * force is set to true.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteIngestConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteIngestConfiguration(
    request: Operations.DeleteIngestConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteIngestConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/DeleteIngestConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteIngestConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteIngestConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Logging Configuration
   *
   * @remarks
   * Deletes the specified logging configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteLoggingConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteLoggingConfiguration(
    request: Operations.DeleteLoggingConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/DeleteLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteLoggingConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Message
   *
   * @remarks
   * Sends an event to a specific room which directs clients to delete a specific message; that is,
   * unrender it from view and delete it from the client’s chat history. This event’s EventName is
   * aws:DELETE_MESSAGE. This replicates the DeleteMessage WebSocket operation in the Amazon IVS
   * Chat Messaging API.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteMessageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteMessage(
    request: Operations.DeleteMessageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteMessageResponse, Operations.DeleteMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/DeleteMessage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteMessageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteMessageResponseSchema },
        errorFactory: Operations.DeleteMessageError,
      },
      options,
    );
  }

  /**
   * Delete Playback Restriction Policy
   *
   * @remarks
   * Deletes the specified playback restriction policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePlaybackRestrictionPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deletePlaybackRestrictionPolicy(
    request: Operations.DeletePlaybackRestrictionPolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeletePlaybackRestrictionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/DeletePlaybackRestrictionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deletePlaybackRestrictionPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeletePlaybackRestrictionPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Public Key
   *
   * @remarks
   * Deletes the specified public key used to sign stage participant tokens. This invalidates future
   * participant tokens generated using the key pair’s private key.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePublicKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deletePublicKey(
    request: Operations.DeletePublicKeyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeletePublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/DeletePublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deletePublicKeyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeletePublicKeyError,
      },
      options,
    );
  }

  /**
   * Delete Room
   *
   * @remarks
   * Deletes the specified room.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteRoomError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteRoom(
    request: Operations.DeleteRoomRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteRoomError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/DeleteRoom"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteRoomRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteRoomError,
      },
      options,
    );
  }

  /**
   * Delete Stage
   *
   * @remarks
   * Shuts down and deletes the specified stage (disconnecting all participants). This operation
   * also removes the stageArn from the associated IngestConfiguration, if there are participants
   * using the IngestConfiguration to publish to the stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteStage(
    request: Operations.DeleteStageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/DeleteStage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteStageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteStageError,
      },
      options,
    );
  }

  /**
   * Delete Storage Configuration
   *
   * @remarks
   * Deletes the storage configuration for the specified ARN. If you try to delete a storage
   * configuration that is used by a Composition, you will get an error (409 ConflictException). To
   * avoid this, for all Compositions that reference the storage configuration, first use
   * StopComposition and wait for it to complete, then use DeleteStorageConfiguration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteStorageConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteStorageConfiguration(
    request: Operations.DeleteStorageConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteStorageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/DeleteStorageConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteStorageConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteStorageConfigurationError,
      },
      options,
    );
  }

  /**
   * Disconnect Participant
   *
   * @remarks
   * Disconnects a specified participant from a specified stage. If the participant is publishing
   * using an IngestConfiguration, DisconnectParticipant also updates the stageArn in the
   * IngestConfiguration to be an empty string.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisconnectParticipantError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disconnectParticipant(
    request: Operations.DisconnectParticipantRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisconnectParticipantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/DisconnectParticipant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disconnectParticipantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisconnectParticipantError,
      },
      options,
    );
  }

  /**
   * Disconnect User
   *
   * @remarks
   * Disconnects all connections using a specified user ID from a room. This replicates the
   * DisconnectUser WebSocket operation in the Amazon IVS Chat Messaging API.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisconnectUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disconnectUser(
    request: Operations.DisconnectUserRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisconnectUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/DisconnectUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disconnectUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisconnectUserError,
      },
      options,
    );
  }

  /**
   * Get Ad Configuration
   *
   * @remarks
   * Gets the ad configuration represented by the specified ARN.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAdConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAdConfiguration(
    request: Operations.GetAdConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetAdConfigurationResponse, Operations.GetAdConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetAdConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getAdConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getAdConfigurationResponseSchema },
        errorFactory: Operations.GetAdConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Composition
   *
   * @remarks
   * Get information about the specified Composition resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCompositionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getComposition(
    request: Operations.GetCompositionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetCompositionResponse, Operations.GetCompositionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetComposition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getCompositionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCompositionResponseSchema },
        errorFactory: Operations.GetCompositionError,
      },
      options,
    );
  }

  /**
   * Get Encoder Configuration
   *
   * @remarks
   * Gets information about the specified EncoderConfiguration resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEncoderConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getEncoderConfiguration(
    request: Operations.GetEncoderConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetEncoderConfigurationResponse, Operations.GetEncoderConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetEncoderConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getEncoderConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getEncoderConfigurationResponseSchema },
        errorFactory: Operations.GetEncoderConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Failover Slate Configuration
   *
   * @remarks
   * Gets the failover slate configuration for the specified ARN.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFailoverSlateConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getFailoverSlateConfiguration(
    request: Operations.GetFailoverSlateConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetFailoverSlateConfigurationResponse, Operations.GetFailoverSlateConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetFailoverSlateConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getFailoverSlateConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFailoverSlateConfigurationResponseSchema },
        errorFactory: Operations.GetFailoverSlateConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Ingest Configuration
   *
   * @remarks
   * Gets information about the specified IngestConfiguration.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetIngestConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getIngestConfiguration(
    request: Operations.GetIngestConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetIngestConfigurationResponse, Operations.GetIngestConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetIngestConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getIngestConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getIngestConfigurationResponseSchema },
        errorFactory: Operations.GetIngestConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Logging Configuration
   *
   * @remarks
   * Gets the specified logging configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLoggingConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getLoggingConfiguration(
    request: Operations.GetLoggingConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetLoggingConfigurationResponse, Operations.GetLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/GetLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getLoggingConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getLoggingConfigurationResponseSchema },
        errorFactory: Operations.GetLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Participant
   *
   * @remarks
   * Gets information about the specified participant token.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetParticipantError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getParticipant(
    request: Operations.GetParticipantRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetParticipantResponse, Operations.GetParticipantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetParticipant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getParticipantRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getParticipantResponseSchema },
        errorFactory: Operations.GetParticipantError,
      },
      options,
    );
  }

  /**
   * Get Playback Restriction Policy
   *
   * @remarks
   * Gets the specified playback restriction policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPlaybackRestrictionPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPlaybackRestrictionPolicy(
    request: Operations.GetPlaybackRestrictionPolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetPlaybackRestrictionPolicyResponse, Operations.GetPlaybackRestrictionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/GetPlaybackRestrictionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getPlaybackRestrictionPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPlaybackRestrictionPolicyResponseSchema },
        errorFactory: Operations.GetPlaybackRestrictionPolicyError,
      },
      options,
    );
  }

  /**
   * Get Public Key
   *
   * @remarks
   * Gets information for the specified public key.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPublicKeyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPublicKey(
    request: Operations.GetPublicKeyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetPublicKeyResponse, Operations.GetPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getPublicKeyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getPublicKeyResponseSchema },
        errorFactory: Operations.GetPublicKeyError,
      },
      options,
    );
  }

  /**
   * Get Room
   *
   * @remarks
   * Gets the specified room.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRoomError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRoom(
    request: Operations.GetRoomRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetRoomResponse, Operations.GetRoomError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/GetRoom"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => getRoomRequestSchema)) },
      },
      {
        success: { kind: "json", schema: getRoomResponseSchema },
        errorFactory: Operations.GetRoomError,
      },
      options,
    );
  }

  /**
   * Get Stage
   *
   * @remarks
   * Gets information for the specified stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetStageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStage(
    request: Operations.GetStageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetStageResponse, Operations.GetStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetStage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => getStageRequestSchema)) },
      },
      {
        success: { kind: "json", schema: getStageResponseSchema },
        errorFactory: Operations.GetStageError,
      },
      options,
    );
  }

  /**
   * Get Stage Session
   *
   * @remarks
   * Gets information for the specified stage session.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetStageSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStageSession(
    request: Operations.GetStageSessionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetStageSessionResponse, Operations.GetStageSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetStageSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getStageSessionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getStageSessionResponseSchema },
        errorFactory: Operations.GetStageSessionError,
      },
      options,
    );
  }

  /**
   * Get Storage Configuration
   *
   * @remarks
   * Gets the storage configuration for the specified ARN.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetStorageConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getStorageConfiguration(
    request: Operations.GetStorageConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetStorageConfigurationResponse, Operations.GetStorageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/GetStorageConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getStorageConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getStorageConfigurationResponseSchema },
        errorFactory: Operations.GetStorageConfigurationError,
      },
      options,
    );
  }

  /**
   * Import Public Key
   *
   * @remarks
   * Import a public key to be used for signing stage participant tokens.
   *
   * @returns Success
   *
   * @throws {@link Operations.ImportPublicKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  importPublicKey(
    request: Operations.ImportPublicKeyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ImportPublicKeyResponse, Operations.ImportPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ImportPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => importPublicKeyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: importPublicKeyResponseSchema },
        errorFactory: Operations.ImportPublicKeyError,
      },
      options,
    );
  }

  /**
   * Insert Ad Break
   *
   * @remarks
   * Inserts an ad marker in the playlist for the specified channel and duration using the ad
   * configuration associated with the channel. Note: AWS Elemental MediaTailor (EMT), the service
   * that handles ad requests, provides CloudWatch metrics to help you monitor the success or
   * failure of each InsertAdBreak operation. See Monitoring AWS Elemental MediaTailor with Amazon
   * CloudWatch metrics in the AWS Elemental MediaTailor User Guide for details on available
   * metrics.
   *
   * @returns Success
   *
   * @throws {@link Operations.InsertAdBreakError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  insertAdBreak(
    request: Operations.InsertAdBreakRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<InsertAdBreakResponse, Operations.InsertAdBreakError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/InsertAdBreak"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => insertAdBreakRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: insertAdBreakResponseSchema },
        errorFactory: Operations.InsertAdBreakError,
      },
      options,
    );
  }

  /**
   * List Ad Configurations
   *
   * @remarks
   * Gets summary information about all ad configurations in your account, in the AWS region where
   * the API request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAdConfigurationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listAdConfigurations(
    request: Operations.ListAdConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListAdConfigurationsResponse, Operations.ListAdConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListAdConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listAdConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAdConfigurationsResponseSchema },
        errorFactory: Operations.ListAdConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Compositions
   *
   * @remarks
   * Gets summary information about all Compositions in your account, in the AWS region where the
   * API request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCompositionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCompositions(
    request: Operations.ListCompositionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListCompositionsResponse, Operations.ListCompositionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListCompositions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listCompositionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCompositionsResponseSchema },
        errorFactory: Operations.ListCompositionsError,
      },
      options,
    );
  }

  /**
   * List Encoder Configurations
   *
   * @remarks
   * Gets summary information about all EncoderConfigurations in your account, in the AWS region
   * where the API request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEncoderConfigurationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listEncoderConfigurations(
    request: Operations.ListEncoderConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListEncoderConfigurationsResponse, Operations.ListEncoderConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/ListEncoderConfigurations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listEncoderConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEncoderConfigurationsResponseSchema },
        errorFactory: Operations.ListEncoderConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Failover Slate Configurations
   *
   * @remarks
   * Gets summary information about all failover slate configurations in your account, in the Amazon
   * Web Services region where the API request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFailoverSlateConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listFailoverSlateConfigurations(
    request: Operations.ListFailoverSlateConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListFailoverSlateConfigurationsResponse, Operations.ListFailoverSlateConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListFailoverSlateConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listFailoverSlateConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listFailoverSlateConfigurationsResponseSchema },
        errorFactory: Operations.ListFailoverSlateConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Ingest Configurations
   *
   * @remarks
   * Lists all IngestConfigurations in your account, in the AWS region where the API request is
   * processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListIngestConfigurationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listIngestConfigurations(
    request: Operations.ListIngestConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListIngestConfigurationsResponse, Operations.ListIngestConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListIngestConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listIngestConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listIngestConfigurationsResponseSchema },
        errorFactory: Operations.ListIngestConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Logging Configurations
   *
   * @remarks
   * Gets summary information about all your logging configurations in the AWS region where the API
   * request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLoggingConfigurationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listLoggingConfigurations(
    request: Operations.ListLoggingConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListLoggingConfigurationsResponse, Operations.ListLoggingConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/ListLoggingConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listLoggingConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLoggingConfigurationsResponseSchema },
        errorFactory: Operations.ListLoggingConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Participant Events
   *
   * @remarks
   * Lists events for a specified participant that occurred during a specified stage session.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListParticipantEventsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listParticipantEvents(
    request: Operations.ListParticipantEventsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListParticipantEventsResponse, Operations.ListParticipantEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListParticipantEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listParticipantEventsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listParticipantEventsResponseSchema },
        errorFactory: Operations.ListParticipantEventsError,
      },
      options,
    );
  }

  /**
   * List Participant Replicas
   *
   * @remarks
   * Lists all the replicas for a participant from a source stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListParticipantReplicasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listParticipantReplicas(
    request: Operations.ListParticipantReplicasRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListParticipantReplicasResponse, Operations.ListParticipantReplicasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListParticipantReplicas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listParticipantReplicasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listParticipantReplicasResponseSchema },
        errorFactory: Operations.ListParticipantReplicasError,
      },
      options,
    );
  }

  /**
   * List Participants
   *
   * @remarks
   * Lists all participants in a specified stage session.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListParticipantsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listParticipants(
    request: Operations.ListParticipantsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListParticipantsResponse, Operations.ListParticipantsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListParticipants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listParticipantsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listParticipantsResponseSchema },
        errorFactory: Operations.ListParticipantsError,
      },
      options,
    );
  }

  /**
   * List Playback Restriction Policies
   *
   * @remarks
   * Gets summary information about playback restriction policies.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPlaybackRestrictionPoliciesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPlaybackRestrictionPolicies(
    request: Operations.ListPlaybackRestrictionPoliciesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListPlaybackRestrictionPoliciesResponse, Operations.ListPlaybackRestrictionPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ListPlaybackRestrictionPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPlaybackRestrictionPoliciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPlaybackRestrictionPoliciesResponseSchema },
        errorFactory: Operations.ListPlaybackRestrictionPoliciesError,
      },
      options,
    );
  }

  /**
   * List Public Keys
   *
   * @remarks
   * Gets summary information about all public keys in your account, in the AWS region where the API
   * request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPublicKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPublicKeys(
    request: Operations.ListPublicKeysRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListPublicKeysResponse, Operations.ListPublicKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListPublicKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPublicKeysRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPublicKeysResponseSchema },
        errorFactory: Operations.ListPublicKeysError,
      },
      options,
    );
  }

  /**
   * List Rooms
   *
   * @remarks
   * Gets summary information about all your rooms in the AWS region where the API request is
   * processed. Results are sorted in descending order of updateTime.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRoomsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRooms(
    request: Operations.ListRoomsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListRoomsResponse, Operations.ListRoomsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/ListRooms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => listRoomsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: listRoomsResponseSchema },
        errorFactory: Operations.ListRoomsError,
      },
      options,
    );
  }

  /**
   * List Stage Sessions
   *
   * @remarks
   * Gets all sessions for a specified stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStageSessionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listStageSessions(
    request: Operations.ListStageSessionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListStageSessionsResponse, Operations.ListStageSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListStageSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listStageSessionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listStageSessionsResponseSchema },
        errorFactory: Operations.ListStageSessionsError,
      },
      options,
    );
  }

  /**
   * List Stages
   *
   * @remarks
   * Gets summary information about all stages in your account, in the AWS region where the API
   * request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStagesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listStages(
    request: Operations.ListStagesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListStagesResponse, Operations.ListStagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/ListStages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listStagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listStagesResponseSchema },
        errorFactory: Operations.ListStagesError,
      },
      options,
    );
  }

  /**
   * List Storage Configurations
   *
   * @remarks
   * Gets summary information about all storage configurations in your account, in the AWS region
   * where the API request is processed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStorageConfigurationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listStorageConfigurations(
    request: Operations.ListStorageConfigurationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListStorageConfigurationsResponse, Operations.ListStorageConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/ListStorageConfigurations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listStorageConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listStorageConfigurationsResponseSchema },
        errorFactory: Operations.ListStorageConfigurationsError,
      },
      options,
    );
  }

  /**
   * Revoke Connection Token
   *
   * @remarks
   * Revokes the specified connection token so that it can no longer connect to a stage. This
   * operation disconnects any participant currently connected with the revoked token.
   *
   * @returns Success
   *
   * @throws {@link Operations.RevokeConnectionTokenError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  revokeConnectionToken(
    request: Operations.RevokeConnectionTokenRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.RevokeConnectionTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/RevokeConnectionToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => revokeConnectionTokenRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.RevokeConnectionTokenError,
      },
      options,
    );
  }

  /**
   * Send Event
   *
   * @remarks
   * Sends an event to a room. Use this within your application’s business logic to send events to
   * clients of a room; e.g., to notify clients to change the way the chat UI is rendered.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  sendEvent(
    request: Operations.SendEventRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<SendEventResponse, Operations.SendEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/SendEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => sendEventRequestSchema)) },
      },
      {
        success: { kind: "json", schema: sendEventResponseSchema },
        errorFactory: Operations.SendEventError,
      },
      options,
    );
  }

  /**
   * Start Composition
   *
   * @remarks
   * Starts a Composition from a stage based on the configuration provided in the request. A
   * Composition is an ephemeral resource that exists after this operation returns successfully.
   * Composition stops and the resource is deleted: When StopComposition is called. After a 1-minute
   * timeout, when all participants are disconnected from the stage. After a 1-minute timeout, if
   * there are no participants in the stage when StartComposition is called. When broadcasting to
   * the IVS channel fails and all retries are exhausted. When broadcasting is disconnected and all
   * attempts to reconnect are exhausted.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartCompositionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startComposition(
    request: Operations.StartCompositionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartCompositionResponse, Operations.StartCompositionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/StartComposition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startCompositionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startCompositionResponseSchema },
        errorFactory: Operations.StartCompositionError,
      },
      options,
    );
  }

  /**
   * Start Participant Replication
   *
   * @remarks
   * Starts replicating a publishing participant from a source stage to a destination stage.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartParticipantReplicationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startParticipantReplication(
    request: Operations.StartParticipantReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StartParticipantReplicationResponse, Operations.StartParticipantReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/StartParticipantReplication",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startParticipantReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startParticipantReplicationResponseSchema },
        errorFactory: Operations.StartParticipantReplicationError,
      },
      options,
    );
  }

  /**
   * Stop Composition
   *
   * @remarks
   * Stops and deletes a Composition resource. Any broadcast from the Composition resource is
   * stopped.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopCompositionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopComposition(
    request: Operations.StopCompositionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopCompositionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/StopComposition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => stopCompositionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopCompositionError,
      },
      options,
    );
  }

  /**
   * Stop Participant Replication
   *
   * @remarks
   * Stops a replicated participant session.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopParticipantReplicationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopParticipantReplication(
    request: Operations.StopParticipantReplicationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<StopParticipantReplicationResponse, Operations.StopParticipantReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/StopParticipantReplication",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => stopParticipantReplicationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopParticipantReplicationResponseSchema },
        errorFactory: Operations.StopParticipantReplicationError,
      },
      options,
    );
  }

  /**
   * Update Ad Configuration
   *
   * @remarks
   * Updates a specified ad configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAdConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateAdConfiguration(
    request: Operations.UpdateAdConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateAdConfigurationResponse, Operations.UpdateAdConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateAdConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateAdConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAdConfigurationResponseSchema },
        errorFactory: Operations.UpdateAdConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Failover Slate Configuration
   *
   * @remarks
   * Updates a specified failover slate configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateFailoverSlateConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateFailoverSlateConfiguration(
    request: Operations.UpdateFailoverSlateConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateFailoverSlateConfigurationResponse, Operations.UpdateFailoverSlateConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdateFailoverSlateConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateFailoverSlateConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFailoverSlateConfigurationResponseSchema },
        errorFactory: Operations.UpdateFailoverSlateConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Ingest Configuration
   *
   * @remarks
   * Updates a specified IngestConfiguration. Only the stage ARN attached to the IngestConfiguration
   * can be updated. An IngestConfiguration that is active cannot be updated.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateIngestConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateIngestConfiguration(
    request: Operations.UpdateIngestConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateIngestConfigurationResponse, Operations.UpdateIngestConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi(
          "/UpdateIngestConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateIngestConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIngestConfigurationResponseSchema },
        errorFactory: Operations.UpdateIngestConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Logging Configuration
   *
   * @remarks
   * Updates a specified logging configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateLoggingConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateLoggingConfiguration(
    request: Operations.UpdateLoggingConfigurationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateLoggingConfigurationResponse, Operations.UpdateLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/UpdateLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateLoggingConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateLoggingConfigurationResponseSchema },
        errorFactory: Operations.UpdateLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Playback Restriction Policy
   *
   * @remarks
   * Updates a specified playback restriction policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePlaybackRestrictionPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updatePlaybackRestrictionPolicy(
    request: Operations.UpdatePlaybackRestrictionPolicyRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePlaybackRestrictionPolicyResponse, Operations.UpdatePlaybackRestrictionPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/UpdatePlaybackRestrictionPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updatePlaybackRestrictionPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePlaybackRestrictionPolicyResponseSchema },
        errorFactory: Operations.UpdatePlaybackRestrictionPolicyError,
      },
      options,
    );
  }

  /**
   * Update Room
   *
   * @remarks
   * Updates a room’s configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRoomError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateRoom(
    request: Operations.UpdateRoomRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateRoomResponse, Operations.UpdateRoomError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/UpdateRoom"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateRoomRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRoomResponseSchema },
        errorFactory: Operations.UpdateRoomError,
      },
      options,
    );
  }

  /**
   * Update Stage
   *
   * @remarks
   * Updates a stage’s configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateStageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInteractiveVideoServiceError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateStage(
    request: Operations.UpdateStageRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateStageResponse, Operations.UpdateStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonInteractiveVideoServiceOperationsApi("/UpdateStage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateStageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateStageResponseSchema },
        errorFactory: Operations.UpdateStageError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateAdConfigurationRequestParams = {
    body?: CreateAdConfigurationRequest;
  };

  export class CreateAdConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAdConfigurationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateChatTokenRequestParams = {
    body?: CreateChatTokenRequest;
  };

  export class CreateChatTokenError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateChatTokenError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type CreateEncoderConfigurationRequestParams = {
    body?: CreateEncoderConfigurationRequest;
  };

  export class CreateEncoderConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEncoderConfigurationError> = [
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

  export type CreateFailoverSlateConfigurationRequestParams = {
    body?: CreateFailoverSlateConfigurationRequest;
  };

  export class CreateFailoverSlateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFailoverSlateConfigurationError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateIngestConfigurationRequestParams = {
    body?: CreateIngestConfigurationRequest;
  };

  export class CreateIngestConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIngestConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateLoggingConfigurationRequestParams = {
    body?: CreateLoggingConfigurationRequest;
  };

  export class CreateLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatConflictException", IvschatConflictException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatServiceQuotaExceededException", IvschatServiceQuotaExceededException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoggingConfigurationError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "ivschatConflictException",
        decode: { kind: "json", schema: ivschatConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "ivschatServiceQuotaExceededException",
        decode: { kind: "json", schema: ivschatServiceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type CreateParticipantTokenRequestParams = {
    body?: CreateParticipantTokenRequest;
  };

  export class CreateParticipantTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateParticipantTokenError> = [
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

  export type CreatePlaybackRestrictionPolicyRequestParams = {
    body?: CreatePlaybackRestrictionPolicyRequest;
  };

  export class CreatePlaybackRestrictionPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePlaybackRestrictionPolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateRoomRequestParams = {
    body?: CreateRoomRequest;
  };

  export class CreateRoomError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatConflictException", IvschatConflictException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatServiceQuotaExceededException", IvschatServiceQuotaExceededException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoomError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "ivschatConflictException",
        decode: { kind: "json", schema: ivschatConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "ivschatServiceQuotaExceededException",
        decode: { kind: "json", schema: ivschatServiceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type CreateStageRequestParams = {
    body?: CreateStageRequest;
  };

  export class CreateStageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateStorageConfigurationRequestParams = {
    body?: CreateStorageConfigurationRequest;
  };

  export class CreateStorageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStorageConfigurationError> = [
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

  export type DeleteAdConfigurationRequestParams = {
    body?: DeleteAdConfigurationRequest;
  };

  export class DeleteAdConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAdConfigurationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteEncoderConfigurationRequestParams = {
    body?: DeleteEncoderConfigurationRequest;
  };

  export class DeleteEncoderConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEncoderConfigurationError> = [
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

  export type DeleteFailoverSlateConfigurationRequestParams = {
    body?: DeleteFailoverSlateConfigurationRequest;
  };

  export class DeleteFailoverSlateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFailoverSlateConfigurationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteIngestConfigurationRequestParams = {
    body?: DeleteIngestConfigurationRequest;
  };

  export class DeleteIngestConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIngestConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteLoggingConfigurationRequestParams = {
    body?: DeleteLoggingConfigurationRequest;
  };

  export class DeleteLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatConflictException", IvschatConflictException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoggingConfigurationError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "ivschatConflictException",
        decode: { kind: "json", schema: ivschatConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type DeleteMessageRequestParams = {
    body?: DeleteMessageRequest;
  };

  export class DeleteMessageError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatThrottlingException", IvschatThrottlingException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMessageError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "ivschatThrottlingException",
        decode: { kind: "json", schema: ivschatThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type DeletePlaybackRestrictionPolicyRequestParams = {
    body?: DeletePlaybackRestrictionPolicyRequest;
  };

  export class DeletePlaybackRestrictionPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePlaybackRestrictionPolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeletePublicKeyRequestParams = {
    body?: DeletePublicKeyRequest;
  };

  export class DeletePublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePublicKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteRoomRequestParams = {
    body?: DeleteRoomRequest;
  };

  export class DeleteRoomError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoomError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type DeleteStageRequestParams = {
    body?: DeleteStageRequest;
  };

  export class DeleteStageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteStorageConfigurationRequestParams = {
    body?: DeleteStorageConfigurationRequest;
  };

  export class DeleteStorageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStorageConfigurationError> = [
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

  export type DisconnectParticipantRequestParams = {
    body?: DisconnectParticipantRequest;
  };

  export class DisconnectParticipantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectParticipantError> = [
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

  export type DisconnectUserRequestParams = {
    body?: DisconnectUserRequest;
  };

  export class DisconnectUserError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatThrottlingException", IvschatThrottlingException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectUserError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "ivschatThrottlingException",
        decode: { kind: "json", schema: ivschatThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type GetAdConfigurationRequestParams = {
    body?: GetAdConfigurationRequest;
  };

  export class GetAdConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAdConfigurationError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCompositionRequestParams = {
    body?: GetCompositionRequest;
  };

  export class GetCompositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompositionError> = [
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

  export type GetEncoderConfigurationRequestParams = {
    body?: GetEncoderConfigurationRequest;
  };

  export class GetEncoderConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEncoderConfigurationError> = [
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

  export type GetFailoverSlateConfigurationRequestParams = {
    body?: GetFailoverSlateConfigurationRequest;
  };

  export class GetFailoverSlateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFailoverSlateConfigurationError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetIngestConfigurationRequestParams = {
    body?: GetIngestConfigurationRequest;
  };

  export class GetIngestConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIngestConfigurationError> = [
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

  export type GetLoggingConfigurationRequestParams = {
    body?: GetLoggingConfigurationRequest;
  };

  export class GetLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoggingConfigurationError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type GetParticipantRequestParams = {
    body?: GetParticipantRequest;
  };

  export class GetParticipantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetParticipantError> = [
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

  export type GetPlaybackRestrictionPolicyRequestParams = {
    body?: GetPlaybackRestrictionPolicyRequest;
  };

  export class GetPlaybackRestrictionPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPlaybackRestrictionPolicyError> = [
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

  export type GetPublicKeyRequestParams = {
    body?: GetPublicKeyRequest;
  };

  export class GetPublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPublicKeyError> = [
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

  export type GetRoomRequestParams = {
    body?: GetRoomRequest;
  };

  export class GetRoomError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoomError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type GetStageRequestParams = {
    body?: GetStageRequest;
  };

  export class GetStageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStageError> = [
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

  export type GetStageSessionRequestParams = {
    body?: GetStageSessionRequest;
  };

  export class GetStageSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStageSessionError> = [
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

  export type GetStorageConfigurationRequestParams = {
    body?: GetStorageConfigurationRequest;
  };

  export class GetStorageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStorageConfigurationError> = [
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

  export type ImportPublicKeyRequestParams = {
    body?: ImportPublicKeyRequest;
  };

  export class ImportPublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportPublicKeyError> = [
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

  export type InsertAdBreakRequestParams = {
    body?: InsertAdBreakRequest;
  };

  export class InsertAdBreakError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"channelNotBroadcasting", ChannelNotBroadcasting>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InsertAdBreakError> = [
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
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAdConfigurationsRequestParams = {
    body?: ListAdConfigurationsRequest;
  };

  export class ListAdConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAdConfigurationsError> = [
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

  export type ListCompositionsRequestParams = {
    body?: ListCompositionsRequest;
  };

  export class ListCompositionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCompositionsError> = [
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

  export type ListEncoderConfigurationsRequestParams = {
    body?: ListEncoderConfigurationsRequest;
  };

  export class ListEncoderConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEncoderConfigurationsError> = [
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

  export type ListFailoverSlateConfigurationsRequestParams = {
    body?: ListFailoverSlateConfigurationsRequest;
  };

  export class ListFailoverSlateConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFailoverSlateConfigurationsError> = [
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

  export type ListIngestConfigurationsRequestParams = {
    body?: ListIngestConfigurationsRequest;
  };

  export class ListIngestConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIngestConfigurationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListLoggingConfigurationsRequestParams = {
    body?: ListLoggingConfigurationsRequest;
  };

  export class ListLoggingConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLoggingConfigurationsError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type ListParticipantEventsRequestParams = {
    body?: ListParticipantEventsRequest;
  };

  export class ListParticipantEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListParticipantEventsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListParticipantReplicasRequestParams = {
    body?: ListParticipantReplicasRequest;
  };

  export class ListParticipantReplicasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListParticipantReplicasError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListParticipantsRequestParams = {
    body?: ListParticipantsRequest;
  };

  export class ListParticipantsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListParticipantsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListPlaybackRestrictionPoliciesRequestParams = {
    body?: ListPlaybackRestrictionPoliciesRequest;
  };

  export class ListPlaybackRestrictionPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPlaybackRestrictionPoliciesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListPublicKeysRequestParams = {
    body?: ListPublicKeysRequest;
  };

  export class ListPublicKeysError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPublicKeysError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListRoomsRequestParams = {
    body?: ListRoomsRequest;
  };

  export class ListRoomsError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoomsError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type ListStageSessionsRequestParams = {
    body?: ListStageSessionsRequest;
  };

  export class ListStageSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStageSessionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListStagesRequestParams = {
    body?: ListStagesRequest;
  };

  export class ListStagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStagesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListStorageConfigurationsRequestParams = {
    body?: ListStorageConfigurationsRequest;
  };

  export class ListStorageConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStorageConfigurationsError> = [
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

  export type RevokeConnectionTokenRequestParams = {
    body?: RevokeConnectionTokenRequest;
  };

  export class RevokeConnectionTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeConnectionTokenError> = [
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

  export type SendEventRequestParams = {
    body?: SendEventRequest;
  };

  export class SendEventError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatThrottlingException", IvschatThrottlingException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendEventError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "ivschatThrottlingException",
        decode: { kind: "json", schema: ivschatThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type StartCompositionRequestParams = {
    body?: StartCompositionRequest;
  };

  export class StartCompositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCompositionError> = [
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

  export type StartParticipantReplicationRequestParams = {
    body?: StartParticipantReplicationRequest;
  };

  export class StartParticipantReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartParticipantReplicationError> = [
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

  export type StopCompositionRequestParams = {
    body?: StopCompositionRequest;
  };

  export class StopCompositionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopCompositionError> = [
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

  export type StopParticipantReplicationRequestParams = {
    body?: StopParticipantReplicationRequest;
  };

  export class StopParticipantReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopParticipantReplicationError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAdConfigurationRequestParams = {
    body?: UpdateAdConfigurationRequest;
  };

  export class UpdateAdConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAdConfigurationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateFailoverSlateConfigurationRequestParams = {
    body?: UpdateFailoverSlateConfigurationRequest;
  };

  export class UpdateFailoverSlateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFailoverSlateConfigurationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateIngestConfigurationRequestParams = {
    body?: UpdateIngestConfigurationRequest;
  };

  export class UpdateIngestConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIngestConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateLoggingConfigurationRequestParams = {
    body?: UpdateLoggingConfigurationRequest;
  };

  export class UpdateLoggingConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatConflictException", IvschatConflictException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLoggingConfigurationError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "ivschatConflictException",
        decode: { kind: "json", schema: ivschatConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type UpdatePlaybackRestrictionPolicyRequestParams = {
    body?: UpdatePlaybackRestrictionPolicyRequest;
  };

  export class UpdatePlaybackRestrictionPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePlaybackRestrictionPolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateRoomRequestParams = {
    body?: UpdateRoomRequest;
  };

  export class UpdateRoomError extends ApiError {
    declare readonly payload:
      | Declared<"ivschatAccessDeniedException", IvschatAccessDeniedException>
      | Declared<"ivschatResourceNotFoundException", IvschatResourceNotFoundException>
      | Declared<"ivschatValidationException", IvschatValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoomError> = [
      {
        on: 403,
        kind: "ivschatAccessDeniedException",
        decode: { kind: "json", schema: ivschatAccessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "ivschatResourceNotFoundException",
        decode: { kind: "json", schema: ivschatResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "ivschatValidationException",
        decode: { kind: "json", schema: ivschatValidationExceptionSchema },
      },
    ];
  }

  export type UpdateStageRequestParams = {
    body?: UpdateStageRequest;
  };

  export class UpdateStageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
