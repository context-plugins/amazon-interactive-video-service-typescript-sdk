<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getrecordingconfiguration — operations

Accessor: `client.getrecordingconfiguration` · Source: `src/resources/getrecordingconfiguration.ts` · 1 operation · Request and error types: namespace `Getrecordingconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRecordingConfiguration

- **Signature**: `getRecordingConfiguration(request?: Getrecordingconfiguration.GetRecordingConfigurationRequestParams, options?: RequestOptions): ApiPromise<GetRecordingConfigurationResponse, Getrecordingconfiguration.GetRecordingConfigurationError>`
- **Wire**: `POST /GetRecordingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetRecordingConfigurationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Getrecordingconfiguration.GetRecordingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getrecordingconfiguration.GetRecordingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetRecordingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRecordingConfigurationRequest` | `getRecordingConfigurationRequestSchema` | `src/models/get-recording-configuration-request.ts` |
| `GetRecordingConfigurationResponse` | `getRecordingConfigurationResponseSchema` | `src/models/get-recording-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

