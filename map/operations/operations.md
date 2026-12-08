<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 67 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAdConfiguration

- **Signature**: `createAdConfiguration(request?: Operations.CreateAdConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateAdConfigurationResponse, Operations.CreateAdConfigurationError>`
- **Wire**: `POST /CreateAdConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAdConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateAdConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateAdConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateAdConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateAdConfigurationRequest` | `createAdConfigurationRequestSchema` | `src/models/create-ad-configuration-request.ts` |
| `CreateAdConfigurationResponse` | `createAdConfigurationResponseSchema` | `src/models/create-ad-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createChatToken

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createChatToken(request?: Operations.CreateChatTokenRequestParams, options?: RequestOptions): ApiPromise<CreateChatTokenResponse, Operations.CreateChatTokenError>`
- **Wire**: `POST /CreateChatToken`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateChatTokenResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateChatTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateChatTokenRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateChatTokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateChatTokenRequest` | `createChatTokenRequestSchema` | `src/models/create-chat-token-request.ts` |
| `CreateChatTokenResponse` | `createChatTokenResponseSchema` | `src/models/create-chat-token-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### createEncoderConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEncoderConfiguration(request?: Operations.CreateEncoderConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateEncoderConfigurationResponse, Operations.CreateEncoderConfigurationError>`
- **Wire**: `POST /CreateEncoderConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEncoderConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateEncoderConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateEncoderConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateEncoderConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateEncoderConfigurationRequest` | `createEncoderConfigurationRequestSchema` | `src/models/create-encoder-configuration-request.ts` |
| `CreateEncoderConfigurationResponse` | `createEncoderConfigurationResponseSchema` | `src/models/create-encoder-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createFailoverSlateConfiguration

- **Signature**: `createFailoverSlateConfiguration(request?: Operations.CreateFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateFailoverSlateConfigurationResponse, Operations.CreateFailoverSlateConfigurationError>`
- **Wire**: `POST /CreateFailoverSlateConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFailoverSlateConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateFailoverSlateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateFailoverSlateConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateFailoverSlateConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateFailoverSlateConfigurationRequest` | `createFailoverSlateConfigurationRequestSchema` | `src/models/create-failover-slate-configuration-request.ts` |
| `CreateFailoverSlateConfigurationResponse` | `createFailoverSlateConfigurationResponseSchema` | `src/models/create-failover-slate-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createIngestConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createIngestConfiguration(request?: Operations.CreateIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateIngestConfigurationResponse, Operations.CreateIngestConfigurationError>`
- **Wire**: `POST /CreateIngestConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIngestConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateIngestConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateIngestConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateIngestConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateIngestConfigurationRequest` | `createIngestConfigurationRequestSchema` | `src/models/create-ingest-configuration-request.ts` |
| `CreateIngestConfigurationResponse` | `createIngestConfigurationResponseSchema` | `src/models/create-ingest-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createLoggingConfiguration

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createLoggingConfiguration(request?: Operations.CreateLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateLoggingConfigurationResponse, Operations.CreateLoggingConfigurationError>`
- **Wire**: `POST /CreateLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLoggingConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateLoggingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatConflictException"` [409] `IvschatConflictException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatServiceQuotaExceededException"` [402] `IvschatServiceQuotaExceededException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateLoggingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateLoggingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateLoggingConfigurationRequest` | `createLoggingConfigurationRequestSchema` | `src/models/create-logging-configuration-request.ts` |
| `CreateLoggingConfigurationResponse` | `createLoggingConfigurationResponseSchema` | `src/models/create-logging-configuration-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatConflictException` | `ivschatConflictExceptionSchema` | `src/models/ivschat-conflict-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatServiceQuotaExceededException` | `ivschatServiceQuotaExceededExceptionSchema` | `src/models/ivschat-service-quota-exceeded-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### createParticipantToken

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createParticipantToken(request?: Operations.CreateParticipantTokenRequestParams, options?: RequestOptions): ApiPromise<CreateParticipantTokenResponse, Operations.CreateParticipantTokenError>`
- **Wire**: `POST /CreateParticipantToken`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateParticipantTokenResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateParticipantTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateParticipantTokenRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateParticipantTokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateParticipantTokenRequest` | `createParticipantTokenRequestSchema` | `src/models/create-participant-token-request.ts` |
| `CreateParticipantTokenResponse` | `createParticipantTokenResponseSchema` | `src/models/create-participant-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createPlaybackRestrictionPolicy

- **Signature**: `createPlaybackRestrictionPolicy(request?: Operations.CreatePlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise<CreatePlaybackRestrictionPolicyResponse, Operations.CreatePlaybackRestrictionPolicyError>`
- **Wire**: `POST /CreatePlaybackRestrictionPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePlaybackRestrictionPolicyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreatePlaybackRestrictionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePlaybackRestrictionPolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreatePlaybackRestrictionPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePlaybackRestrictionPolicyRequest` | `createPlaybackRestrictionPolicyRequestSchema` | `src/models/create-playback-restriction-policy-request.ts` |
| `CreatePlaybackRestrictionPolicyResponse` | `createPlaybackRestrictionPolicyResponseSchema` | `src/models/create-playback-restriction-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createRoom

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createRoom(request?: Operations.CreateRoomRequestParams, options?: RequestOptions): ApiPromise<CreateRoomResponse, Operations.CreateRoomError>`
- **Wire**: `POST /CreateRoom`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoomResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateRoomError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatConflictException"` [409] `IvschatConflictException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatServiceQuotaExceededException"` [402] `IvschatServiceQuotaExceededException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateRoomRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateRoomRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateRoomRequest` | `createRoomRequestSchema` | `src/models/create-room-request.ts` |
| `CreateRoomResponse` | `createRoomResponseSchema` | `src/models/create-room-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatConflictException` | `ivschatConflictExceptionSchema` | `src/models/ivschat-conflict-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatServiceQuotaExceededException` | `ivschatServiceQuotaExceededExceptionSchema` | `src/models/ivschat-service-quota-exceeded-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### createStage

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStage(request?: Operations.CreateStageRequestParams, options?: RequestOptions): ApiPromise<CreateStageResponse, Operations.CreateStageError>`
- **Wire**: `POST /CreateStage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStageResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateStageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateStageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateStageRequest` | `createStageRequestSchema` | `src/models/create-stage-request.ts` |
| `CreateStageResponse` | `createStageResponseSchema` | `src/models/create-stage-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createStorageConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStorageConfiguration(request?: Operations.CreateStorageConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateStorageConfigurationResponse, Operations.CreateStorageConfigurationError>`
- **Wire**: `POST /CreateStorageConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStorageConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.CreateStorageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateStorageConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateStorageConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateStorageConfigurationRequest` | `createStorageConfigurationRequestSchema` | `src/models/create-storage-configuration-request.ts` |
| `CreateStorageConfigurationResponse` | `createStorageConfigurationResponseSchema` | `src/models/create-storage-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAdConfiguration

- **Signature**: `deleteAdConfiguration(request?: Operations.DeleteAdConfigurationRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeleteAdConfigurationError>`
- **Wire**: `POST /DeleteAdConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteAdConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteAdConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteAdConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAdConfigurationRequest` | `deleteAdConfigurationRequestSchema` | `src/models/delete-ad-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteEncoderConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEncoderConfiguration(request?: Operations.DeleteEncoderConfigurationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteEncoderConfigurationError>`
- **Wire**: `POST /DeleteEncoderConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteEncoderConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteEncoderConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteEncoderConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteEncoderConfigurationRequest` | `deleteEncoderConfigurationRequestSchema` | `src/models/delete-encoder-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteFailoverSlateConfiguration

- **Signature**: `deleteFailoverSlateConfiguration(request?: Operations.DeleteFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeleteFailoverSlateConfigurationError>`
- **Wire**: `POST /DeleteFailoverSlateConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteFailoverSlateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteFailoverSlateConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteFailoverSlateConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteFailoverSlateConfigurationRequest` | `deleteFailoverSlateConfigurationRequestSchema` | `src/models/delete-failover-slate-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteIngestConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteIngestConfiguration(request?: Operations.DeleteIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteIngestConfigurationError>`
- **Wire**: `POST /DeleteIngestConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteIngestConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteIngestConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteIngestConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteIngestConfigurationRequest` | `deleteIngestConfigurationRequestSchema` | `src/models/delete-ingest-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteLoggingConfiguration

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteLoggingConfiguration(request?: Operations.DeleteLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeleteLoggingConfigurationError>`
- **Wire**: `POST /DeleteLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteLoggingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatConflictException"` [409] `IvschatConflictException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteLoggingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteLoggingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteLoggingConfigurationRequest` | `deleteLoggingConfigurationRequestSchema` | `src/models/delete-logging-configuration-request.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatConflictException` | `ivschatConflictExceptionSchema` | `src/models/ivschat-conflict-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### deleteMessage

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteMessage(request?: Operations.DeleteMessageRequestParams, options?: RequestOptions): ApiPromise<DeleteMessageResponse, Operations.DeleteMessageError>`
- **Wire**: `POST /DeleteMessage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteMessageResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatThrottlingException"` [429] `IvschatThrottlingException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteMessageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteMessageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteMessageRequest` | `deleteMessageRequestSchema` | `src/models/delete-message-request.ts` |
| `DeleteMessageResponse` | `deleteMessageResponseSchema` | `src/models/delete-message-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatThrottlingException` | `ivschatThrottlingExceptionSchema` | `src/models/ivschat-throttling-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### deletePlaybackRestrictionPolicy

- **Signature**: `deletePlaybackRestrictionPolicy(request?: Operations.DeletePlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeletePlaybackRestrictionPolicyError>`
- **Wire**: `POST /DeletePlaybackRestrictionPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeletePlaybackRestrictionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePlaybackRestrictionPolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeletePlaybackRestrictionPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePlaybackRestrictionPolicyRequest` | `deletePlaybackRestrictionPolicyRequestSchema` | `src/models/delete-playback-restriction-policy-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deletePublicKey

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePublicKey(request?: Operations.DeletePublicKeyRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeletePublicKeyError>`
- **Wire**: `POST /DeletePublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeletePublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePublicKeyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeletePublicKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePublicKeyRequest` | `deletePublicKeyRequestSchema` | `src/models/delete-public-key-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRoom

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRoom(request?: Operations.DeleteRoomRequestParams, options?: RequestOptions): ApiPromise<string, Operations.DeleteRoomError>`
- **Wire**: `POST /DeleteRoom`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteRoomError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteRoomRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteRoomRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRoomRequest` | `deleteRoomRequestSchema` | `src/models/delete-room-request.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### deleteStage

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteStage(request?: Operations.DeleteStageRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteStageError>`
- **Wire**: `POST /DeleteStage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteStageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteStageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteStageRequest` | `deleteStageRequestSchema` | `src/models/delete-stage-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteStorageConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteStorageConfiguration(request?: Operations.DeleteStorageConfigurationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteStorageConfigurationError>`
- **Wire**: `POST /DeleteStorageConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DeleteStorageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteStorageConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteStorageConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteStorageConfigurationRequest` | `deleteStorageConfigurationRequestSchema` | `src/models/delete-storage-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disconnectParticipant

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disconnectParticipant(request?: Operations.DisconnectParticipantRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisconnectParticipantError>`
- **Wire**: `POST /DisconnectParticipant`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DisconnectParticipantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisconnectParticipantRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisconnectParticipantRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisconnectParticipantRequest` | `disconnectParticipantRequestSchema` | `src/models/disconnect-participant-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disconnectUser

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disconnectUser(request?: Operations.DisconnectUserRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisconnectUserError>`
- **Wire**: `POST /DisconnectUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.DisconnectUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatThrottlingException"` [429] `IvschatThrottlingException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisconnectUserRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisconnectUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisconnectUserRequest` | `disconnectUserRequestSchema` | `src/models/disconnect-user-request.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatThrottlingException` | `ivschatThrottlingExceptionSchema` | `src/models/ivschat-throttling-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### getAdConfiguration

- **Signature**: `getAdConfiguration(request?: Operations.GetAdConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetAdConfigurationResponse, Operations.GetAdConfigurationError>`
- **Wire**: `POST /GetAdConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetAdConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetAdConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAdConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetAdConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAdConfigurationRequest` | `getAdConfigurationRequestSchema` | `src/models/get-ad-configuration-request.ts` |
| `GetAdConfigurationResponse` | `getAdConfigurationResponseSchema` | `src/models/get-ad-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getComposition

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getComposition(request?: Operations.GetCompositionRequestParams, options?: RequestOptions): ApiPromise<GetCompositionResponse, Operations.GetCompositionError>`
- **Wire**: `POST /GetComposition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCompositionResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetCompositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCompositionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetCompositionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCompositionRequest` | `getCompositionRequestSchema` | `src/models/get-composition-request.ts` |
| `GetCompositionResponse` | `getCompositionResponseSchema` | `src/models/get-composition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEncoderConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEncoderConfiguration(request?: Operations.GetEncoderConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetEncoderConfigurationResponse, Operations.GetEncoderConfigurationError>`
- **Wire**: `POST /GetEncoderConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetEncoderConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetEncoderConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEncoderConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetEncoderConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEncoderConfigurationRequest` | `getEncoderConfigurationRequestSchema` | `src/models/get-encoder-configuration-request.ts` |
| `GetEncoderConfigurationResponse` | `getEncoderConfigurationResponseSchema` | `src/models/get-encoder-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFailoverSlateConfiguration

- **Signature**: `getFailoverSlateConfiguration(request?: Operations.GetFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetFailoverSlateConfigurationResponse, Operations.GetFailoverSlateConfigurationError>`
- **Wire**: `POST /GetFailoverSlateConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFailoverSlateConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetFailoverSlateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetFailoverSlateConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetFailoverSlateConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFailoverSlateConfigurationRequest` | `getFailoverSlateConfigurationRequestSchema` | `src/models/get-failover-slate-configuration-request.ts` |
| `GetFailoverSlateConfigurationResponse` | `getFailoverSlateConfigurationResponseSchema` | `src/models/get-failover-slate-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIngestConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIngestConfiguration(request?: Operations.GetIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetIngestConfigurationResponse, Operations.GetIngestConfigurationError>`
- **Wire**: `POST /GetIngestConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetIngestConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetIngestConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetIngestConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetIngestConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIngestConfigurationRequest` | `getIngestConfigurationRequestSchema` | `src/models/get-ingest-configuration-request.ts` |
| `GetIngestConfigurationResponse` | `getIngestConfigurationResponseSchema` | `src/models/get-ingest-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getLoggingConfiguration

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLoggingConfiguration(request?: Operations.GetLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetLoggingConfigurationResponse, Operations.GetLoggingConfigurationError>`
- **Wire**: `POST /GetLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetLoggingConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetLoggingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLoggingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetLoggingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLoggingConfigurationRequest` | `getLoggingConfigurationRequestSchema` | `src/models/get-logging-configuration-request.ts` |
| `GetLoggingConfigurationResponse` | `getLoggingConfigurationResponseSchema` | `src/models/get-logging-configuration-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### getParticipant

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getParticipant(request?: Operations.GetParticipantRequestParams, options?: RequestOptions): ApiPromise<GetParticipantResponse, Operations.GetParticipantError>`
- **Wire**: `POST /GetParticipant`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetParticipantResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetParticipantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetParticipantRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetParticipantRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetParticipantRequest` | `getParticipantRequestSchema` | `src/models/get-participant-request.ts` |
| `GetParticipantResponse` | `getParticipantResponseSchema` | `src/models/get-participant-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPlaybackRestrictionPolicy

- **Signature**: `getPlaybackRestrictionPolicy(request?: Operations.GetPlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise<GetPlaybackRestrictionPolicyResponse, Operations.GetPlaybackRestrictionPolicyError>`
- **Wire**: `POST /GetPlaybackRestrictionPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPlaybackRestrictionPolicyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetPlaybackRestrictionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPlaybackRestrictionPolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetPlaybackRestrictionPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPlaybackRestrictionPolicyRequest` | `getPlaybackRestrictionPolicyRequestSchema` | `src/models/get-playback-restriction-policy-request.ts` |
| `GetPlaybackRestrictionPolicyResponse` | `getPlaybackRestrictionPolicyResponseSchema` | `src/models/get-playback-restriction-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPublicKey

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPublicKey(request?: Operations.GetPublicKeyRequestParams, options?: RequestOptions): ApiPromise<GetPublicKeyResponse, Operations.GetPublicKeyError>`
- **Wire**: `POST /GetPublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPublicKeyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPublicKeyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetPublicKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPublicKeyRequest` | `getPublicKeyRequestSchema` | `src/models/get-public-key-request.ts` |
| `GetPublicKeyResponse` | `getPublicKeyResponseSchema` | `src/models/get-public-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getRoom

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRoom(request?: Operations.GetRoomRequestParams, options?: RequestOptions): ApiPromise<GetRoomResponse, Operations.GetRoomError>`
- **Wire**: `POST /GetRoom`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetRoomResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetRoomError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRoomRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetRoomRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRoomRequest` | `getRoomRequestSchema` | `src/models/get-room-request.ts` |
| `GetRoomResponse` | `getRoomResponseSchema` | `src/models/get-room-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### getStage

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStage(request?: Operations.GetStageRequestParams, options?: RequestOptions): ApiPromise<GetStageResponse, Operations.GetStageError>`
- **Wire**: `POST /GetStage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStageResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetStageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetStageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStageRequest` | `getStageRequestSchema` | `src/models/get-stage-request.ts` |
| `GetStageResponse` | `getStageResponseSchema` | `src/models/get-stage-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getStageSession

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStageSession(request?: Operations.GetStageSessionRequestParams, options?: RequestOptions): ApiPromise<GetStageSessionResponse, Operations.GetStageSessionError>`
- **Wire**: `POST /GetStageSession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStageSessionResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetStageSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetStageSessionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetStageSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStageSessionRequest` | `getStageSessionRequestSchema` | `src/models/get-stage-session-request.ts` |
| `GetStageSessionResponse` | `getStageSessionResponseSchema` | `src/models/get-stage-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getStorageConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStorageConfiguration(request?: Operations.GetStorageConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetStorageConfigurationResponse, Operations.GetStorageConfigurationError>`
- **Wire**: `POST /GetStorageConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStorageConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.GetStorageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetStorageConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetStorageConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStorageConfigurationRequest` | `getStorageConfigurationRequestSchema` | `src/models/get-storage-configuration-request.ts` |
| `GetStorageConfigurationResponse` | `getStorageConfigurationResponseSchema` | `src/models/get-storage-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### importPublicKey

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `importPublicKey(request?: Operations.ImportPublicKeyRequestParams, options?: RequestOptions): ApiPromise<ImportPublicKeyResponse, Operations.ImportPublicKeyError>`
- **Wire**: `POST /ImportPublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportPublicKeyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ImportPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ImportPublicKeyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ImportPublicKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportPublicKeyRequest` | `importPublicKeyRequestSchema` | `src/models/import-public-key-request.ts` |
| `ImportPublicKeyResponse` | `importPublicKeyResponseSchema` | `src/models/import-public-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### insertAdBreak

- **Signature**: `insertAdBreak(request?: Operations.InsertAdBreakRequestParams, options?: RequestOptions): ApiPromise<InsertAdBreakResponse, Operations.InsertAdBreakError>`
- **Wire**: `POST /InsertAdBreak`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InsertAdBreakResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.InsertAdBreakError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"channelNotBroadcasting"` [404] `ChannelNotBroadcasting` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InsertAdBreakRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InsertAdBreakRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InsertAdBreakRequest` | `insertAdBreakRequestSchema` | `src/models/insert-ad-break-request.ts` |
| `InsertAdBreakResponse` | `insertAdBreakResponseSchema` | `src/models/insert-ad-break-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ChannelNotBroadcasting` | `channelNotBroadcastingSchema` | `src/models/channel-not-broadcasting.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAdConfigurations

- **Signature**: `listAdConfigurations(request?: Operations.ListAdConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListAdConfigurationsResponse, Operations.ListAdConfigurationsError>`
- **Wire**: `POST /ListAdConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAdConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListAdConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAdConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListAdConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAdConfigurationsRequest` | `listAdConfigurationsRequestSchema` | `src/models/list-ad-configurations-request.ts` |
| `ListAdConfigurationsResponse` | `listAdConfigurationsResponseSchema` | `src/models/list-ad-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCompositions

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCompositions(request?: Operations.ListCompositionsRequestParams, options?: RequestOptions): ApiPromise<ListCompositionsResponse, Operations.ListCompositionsError>`
- **Wire**: `POST /ListCompositions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCompositionsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListCompositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCompositionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListCompositionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCompositionsRequest` | `listCompositionsRequestSchema` | `src/models/list-compositions-request.ts` |
| `ListCompositionsResponse` | `listCompositionsResponseSchema` | `src/models/list-compositions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEncoderConfigurations

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEncoderConfigurations(request?: Operations.ListEncoderConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListEncoderConfigurationsResponse, Operations.ListEncoderConfigurationsError>`
- **Wire**: `POST /ListEncoderConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEncoderConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListEncoderConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEncoderConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListEncoderConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEncoderConfigurationsRequest` | `listEncoderConfigurationsRequestSchema` | `src/models/list-encoder-configurations-request.ts` |
| `ListEncoderConfigurationsResponse` | `listEncoderConfigurationsResponseSchema` | `src/models/list-encoder-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFailoverSlateConfigurations

- **Signature**: `listFailoverSlateConfigurations(request?: Operations.ListFailoverSlateConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListFailoverSlateConfigurationsResponse, Operations.ListFailoverSlateConfigurationsError>`
- **Wire**: `POST /ListFailoverSlateConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFailoverSlateConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListFailoverSlateConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFailoverSlateConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListFailoverSlateConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFailoverSlateConfigurationsRequest` | `listFailoverSlateConfigurationsRequestSchema` | `src/models/list-failover-slate-configurations-request.ts` |
| `ListFailoverSlateConfigurationsResponse` | `listFailoverSlateConfigurationsResponseSchema` | `src/models/list-failover-slate-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIngestConfigurations

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIngestConfigurations(request?: Operations.ListIngestConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListIngestConfigurationsResponse, Operations.ListIngestConfigurationsError>`
- **Wire**: `POST /ListIngestConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListIngestConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListIngestConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListIngestConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListIngestConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIngestConfigurationsRequest` | `listIngestConfigurationsRequestSchema` | `src/models/list-ingest-configurations-request.ts` |
| `ListIngestConfigurationsResponse` | `listIngestConfigurationsResponseSchema` | `src/models/list-ingest-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLoggingConfigurations

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLoggingConfigurations(request?: Operations.ListLoggingConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListLoggingConfigurationsResponse, Operations.ListLoggingConfigurationsError>`
- **Wire**: `POST /ListLoggingConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLoggingConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListLoggingConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLoggingConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLoggingConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLoggingConfigurationsRequest` | `listLoggingConfigurationsRequestSchema` | `src/models/list-logging-configurations-request.ts` |
| `ListLoggingConfigurationsResponse` | `listLoggingConfigurationsResponseSchema` | `src/models/list-logging-configurations-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### listParticipantEvents

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listParticipantEvents(request?: Operations.ListParticipantEventsRequestParams, options?: RequestOptions): ApiPromise<ListParticipantEventsResponse, Operations.ListParticipantEventsError>`
- **Wire**: `POST /ListParticipantEvents`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListParticipantEventsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListParticipantEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListParticipantEventsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListParticipantEventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListParticipantEventsRequest` | `listParticipantEventsRequestSchema` | `src/models/list-participant-events-request.ts` |
| `ListParticipantEventsResponse` | `listParticipantEventsResponseSchema` | `src/models/list-participant-events-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listParticipantReplicas

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listParticipantReplicas(request?: Operations.ListParticipantReplicasRequestParams, options?: RequestOptions): ApiPromise<ListParticipantReplicasResponse, Operations.ListParticipantReplicasError>`
- **Wire**: `POST /ListParticipantReplicas`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListParticipantReplicasResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListParticipantReplicasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListParticipantReplicasRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListParticipantReplicasRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListParticipantReplicasRequest` | `listParticipantReplicasRequestSchema` | `src/models/list-participant-replicas-request.ts` |
| `ListParticipantReplicasResponse` | `listParticipantReplicasResponseSchema` | `src/models/list-participant-replicas-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listParticipants

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listParticipants(request?: Operations.ListParticipantsRequestParams, options?: RequestOptions): ApiPromise<ListParticipantsResponse, Operations.ListParticipantsError>`
- **Wire**: `POST /ListParticipants`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListParticipantsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListParticipantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListParticipantsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListParticipantsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListParticipantsRequest` | `listParticipantsRequestSchema` | `src/models/list-participants-request.ts` |
| `ListParticipantsResponse` | `listParticipantsResponseSchema` | `src/models/list-participants-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPlaybackRestrictionPolicies

- **Signature**: `listPlaybackRestrictionPolicies(request?: Operations.ListPlaybackRestrictionPoliciesRequestParams, options?: RequestOptions): ApiPromise<ListPlaybackRestrictionPoliciesResponse, Operations.ListPlaybackRestrictionPoliciesError>`
- **Wire**: `POST /ListPlaybackRestrictionPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPlaybackRestrictionPoliciesResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListPlaybackRestrictionPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPlaybackRestrictionPoliciesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPlaybackRestrictionPoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPlaybackRestrictionPoliciesRequest` | `listPlaybackRestrictionPoliciesRequestSchema` | `src/models/list-playback-restriction-policies-request.ts` |
| `ListPlaybackRestrictionPoliciesResponse` | `listPlaybackRestrictionPoliciesResponseSchema` | `src/models/list-playback-restriction-policies-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPublicKeys

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPublicKeys(request?: Operations.ListPublicKeysRequestParams, options?: RequestOptions): ApiPromise<ListPublicKeysResponse, Operations.ListPublicKeysError>`
- **Wire**: `POST /ListPublicKeys`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPublicKeysResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListPublicKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPublicKeysRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPublicKeysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPublicKeysRequest` | `listPublicKeysRequestSchema` | `src/models/list-public-keys-request.ts` |
| `ListPublicKeysResponse` | `listPublicKeysResponseSchema` | `src/models/list-public-keys-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listRooms

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRooms(request?: Operations.ListRoomsRequestParams, options?: RequestOptions): ApiPromise<ListRoomsResponse, Operations.ListRoomsError>`
- **Wire**: `POST /ListRooms`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRoomsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListRoomsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRoomsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListRoomsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRoomsRequest` | `listRoomsRequestSchema` | `src/models/list-rooms-request.ts` |
| `ListRoomsResponse` | `listRoomsResponseSchema` | `src/models/list-rooms-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### listStageSessions

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStageSessions(request?: Operations.ListStageSessionsRequestParams, options?: RequestOptions): ApiPromise<ListStageSessionsResponse, Operations.ListStageSessionsError>`
- **Wire**: `POST /ListStageSessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListStageSessionsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListStageSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStageSessionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListStageSessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStageSessionsRequest` | `listStageSessionsRequestSchema` | `src/models/list-stage-sessions-request.ts` |
| `ListStageSessionsResponse` | `listStageSessionsResponseSchema` | `src/models/list-stage-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStages

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStages(request?: Operations.ListStagesRequestParams, options?: RequestOptions): ApiPromise<ListStagesResponse, Operations.ListStagesError>`
- **Wire**: `POST /ListStages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListStagesResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListStagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStagesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListStagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStagesRequest` | `listStagesRequestSchema` | `src/models/list-stages-request.ts` |
| `ListStagesResponse` | `listStagesResponseSchema` | `src/models/list-stages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStorageConfigurations

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStorageConfigurations(request?: Operations.ListStorageConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListStorageConfigurationsResponse, Operations.ListStorageConfigurationsError>`
- **Wire**: `POST /ListStorageConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListStorageConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.ListStorageConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStorageConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListStorageConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStorageConfigurationsRequest` | `listStorageConfigurationsRequestSchema` | `src/models/list-storage-configurations-request.ts` |
| `ListStorageConfigurationsResponse` | `listStorageConfigurationsResponseSchema` | `src/models/list-storage-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### revokeConnectionToken

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokeConnectionToken(request?: Operations.RevokeConnectionTokenRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.RevokeConnectionTokenError>`
- **Wire**: `POST /RevokeConnectionToken`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.RevokeConnectionTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RevokeConnectionTokenRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RevokeConnectionTokenRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RevokeConnectionTokenRequest` | `revokeConnectionTokenRequestSchema` | `src/models/revoke-connection-token-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### sendEvent

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendEvent(request?: Operations.SendEventRequestParams, options?: RequestOptions): ApiPromise<SendEventResponse, Operations.SendEventError>`
- **Wire**: `POST /SendEvent`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendEventResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.SendEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatThrottlingException"` [429] `IvschatThrottlingException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendEventRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SendEventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SendEventRequest` | `sendEventRequestSchema` | `src/models/send-event-request.ts` |
| `SendEventResponse` | `sendEventResponseSchema` | `src/models/send-event-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatThrottlingException` | `ivschatThrottlingExceptionSchema` | `src/models/ivschat-throttling-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### startComposition

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startComposition(request?: Operations.StartCompositionRequestParams, options?: RequestOptions): ApiPromise<StartCompositionResponse, Operations.StartCompositionError>`
- **Wire**: `POST /StartComposition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartCompositionResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.StartCompositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartCompositionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartCompositionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartCompositionRequest` | `startCompositionRequestSchema` | `src/models/start-composition-request.ts` |
| `StartCompositionResponse` | `startCompositionResponseSchema` | `src/models/start-composition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startParticipantReplication

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startParticipantReplication(request?: Operations.StartParticipantReplicationRequestParams, options?: RequestOptions): ApiPromise<StartParticipantReplicationResponse, Operations.StartParticipantReplicationError>`
- **Wire**: `POST /StartParticipantReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartParticipantReplicationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.StartParticipantReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartParticipantReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartParticipantReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartParticipantReplicationRequest` | `startParticipantReplicationRequestSchema` | `src/models/start-participant-replication-request.ts` |
| `StartParticipantReplicationResponse` | `startParticipantReplicationResponseSchema` | `src/models/start-participant-replication-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopComposition

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopComposition(request?: Operations.StopCompositionRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopCompositionError>`
- **Wire**: `POST /StopComposition`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.StopCompositionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopCompositionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StopCompositionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopCompositionRequest` | `stopCompositionRequestSchema` | `src/models/stop-composition-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopParticipantReplication

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopParticipantReplication(request?: Operations.StopParticipantReplicationRequestParams, options?: RequestOptions): ApiPromise<StopParticipantReplicationResponse, Operations.StopParticipantReplicationError>`
- **Wire**: `POST /StopParticipantReplication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopParticipantReplicationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.StopParticipantReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopParticipantReplicationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StopParticipantReplicationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopParticipantReplicationRequest` | `stopParticipantReplicationRequestSchema` | `src/models/stop-participant-replication-request.ts` |
| `StopParticipantReplicationResponse` | `stopParticipantReplicationResponseSchema` | `src/models/stop-participant-replication-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAdConfiguration

- **Signature**: `updateAdConfiguration(request?: Operations.UpdateAdConfigurationRequestParams, options?: RequestOptions): ApiPromise<UpdateAdConfigurationResponse, Operations.UpdateAdConfigurationError>`
- **Wire**: `POST /UpdateAdConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAdConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdateAdConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAdConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateAdConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateAdConfigurationRequest` | `updateAdConfigurationRequestSchema` | `src/models/update-ad-configuration-request.ts` |
| `UpdateAdConfigurationResponse` | `updateAdConfigurationResponseSchema` | `src/models/update-ad-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateFailoverSlateConfiguration

- **Signature**: `updateFailoverSlateConfiguration(request?: Operations.UpdateFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise<UpdateFailoverSlateConfigurationResponse, Operations.UpdateFailoverSlateConfigurationError>`
- **Wire**: `POST /UpdateFailoverSlateConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFailoverSlateConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdateFailoverSlateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateFailoverSlateConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateFailoverSlateConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateFailoverSlateConfigurationRequest` | `updateFailoverSlateConfigurationRequestSchema` | `src/models/update-failover-slate-configuration-request.ts` |
| `UpdateFailoverSlateConfigurationResponse` | `updateFailoverSlateConfigurationResponseSchema` | `src/models/update-failover-slate-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIngestConfiguration

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateIngestConfiguration(request?: Operations.UpdateIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise<UpdateIngestConfigurationResponse, Operations.UpdateIngestConfigurationError>`
- **Wire**: `POST /UpdateIngestConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIngestConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdateIngestConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateIngestConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateIngestConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateIngestConfigurationRequest` | `updateIngestConfigurationRequestSchema` | `src/models/update-ingest-configuration-request.ts` |
| `UpdateIngestConfigurationResponse` | `updateIngestConfigurationResponseSchema` | `src/models/update-ingest-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateLoggingConfiguration

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateLoggingConfiguration(request?: Operations.UpdateLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<UpdateLoggingConfigurationResponse, Operations.UpdateLoggingConfigurationError>`
- **Wire**: `POST /UpdateLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateLoggingConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdateLoggingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatConflictException"` [409] `IvschatConflictException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateLoggingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateLoggingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateLoggingConfigurationRequest` | `updateLoggingConfigurationRequestSchema` | `src/models/update-logging-configuration-request.ts` |
| `UpdateLoggingConfigurationResponse` | `updateLoggingConfigurationResponseSchema` | `src/models/update-logging-configuration-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatConflictException` | `ivschatConflictExceptionSchema` | `src/models/ivschat-conflict-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### updatePlaybackRestrictionPolicy

- **Signature**: `updatePlaybackRestrictionPolicy(request?: Operations.UpdatePlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise<UpdatePlaybackRestrictionPolicyResponse, Operations.UpdatePlaybackRestrictionPolicyError>`
- **Wire**: `POST /UpdatePlaybackRestrictionPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePlaybackRestrictionPolicyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdatePlaybackRestrictionPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePlaybackRestrictionPolicyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdatePlaybackRestrictionPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdatePlaybackRestrictionPolicyRequest` | `updatePlaybackRestrictionPolicyRequestSchema` | `src/models/update-playback-restriction-policy-request.ts` |
| `UpdatePlaybackRestrictionPolicyResponse` | `updatePlaybackRestrictionPolicyResponseSchema` | `src/models/update-playback-restriction-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateRoom

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateRoom(request?: Operations.UpdateRoomRequestParams, options?: RequestOptions): ApiPromise<UpdateRoomResponse, Operations.UpdateRoomError>`
- **Wire**: `POST /UpdateRoom`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRoomResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdateRoomError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"ivschatAccessDeniedException"` [403] `IvschatAccessDeniedException` · `"ivschatResourceNotFoundException"` [404] `IvschatResourceNotFoundException` · `"ivschatValidationException"` [400] `IvschatValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRoomRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateRoomRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateRoomRequest` | `updateRoomRequestSchema` | `src/models/update-room-request.ts` |
| `UpdateRoomResponse` | `updateRoomResponseSchema` | `src/models/update-room-response.ts` |
| `IvschatAccessDeniedException` | `ivschatAccessDeniedExceptionSchema` | `src/models/ivschat-access-denied-exception.ts` |
| `IvschatResourceNotFoundException` | `ivschatResourceNotFoundExceptionSchema` | `src/models/ivschat-resource-not-found-exception.ts` |
| `IvschatValidationException` | `ivschatValidationExceptionSchema` | `src/models/ivschat-validation-exception.ts` |

### updateStage

- **Server**: `defaultAmazonInteractiveVideoServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateStage(request?: Operations.UpdateStageRequestParams, options?: RequestOptions): ApiPromise<UpdateStageResponse, Operations.UpdateStageError>`
- **Wire**: `POST /UpdateStage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateStageResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Operations.UpdateStageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateStageRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateStageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateStageRequest` | `updateStageRequestSchema` | `src/models/update-stage-request.ts` |
| `UpdateStageResponse` | `updateStageResponseSchema` | `src/models/update-stage-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

