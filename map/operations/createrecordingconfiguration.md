<!-- Generated file — do not edit; regenerated with the SDK. -->

# Createrecordingconfiguration — operations

Accessor: `client.createrecordingconfiguration` · Source: `src/resources/createrecordingconfiguration.ts` · 1 operation · Request and error types: namespace `Createrecordingconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRecordingConfiguration

- **Signature**: `createRecordingConfiguration(request?: Createrecordingconfiguration.CreateRecordingConfigurationRequestParams, options?: RequestOptions): ApiPromise<CreateRecordingConfigurationResponse, Createrecordingconfiguration.CreateRecordingConfigurationError>`
- **Wire**: `POST /CreateRecordingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRecordingConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Createrecordingconfiguration.CreateRecordingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Createrecordingconfiguration.CreateRecordingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateRecordingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateRecordingConfigurationRequest` | `createRecordingConfigurationRequestSchema` | `src/models/create-recording-configuration-request.ts` |
| `CreateRecordingConfigurationResponse` | `createRecordingConfigurationResponseSchema` | `src/models/create-recording-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

