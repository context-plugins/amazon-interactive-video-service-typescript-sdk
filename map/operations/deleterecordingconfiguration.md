<!-- Generated file — do not edit; regenerated with the SDK. -->

# Deleterecordingconfiguration — operations

Accessor: `client.deleterecordingconfiguration` · Source: `src/resources/deleterecordingconfiguration.ts` · 1 operation · Request and error types: namespace `Deleterecordingconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRecordingConfiguration

- **Signature**: `deleteRecordingConfiguration(request?: Deleterecordingconfiguration.DeleteRecordingConfigurationRequestParams, options?: RequestOptions): ApiPromise<string, Deleterecordingconfiguration.DeleteRecordingConfigurationError>`
- **Wire**: `POST /DeleteRecordingConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Deleterecordingconfiguration.DeleteRecordingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deleterecordingconfiguration.DeleteRecordingConfigurationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteRecordingConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRecordingConfigurationRequest` | `deleteRecordingConfigurationRequestSchema` | `src/models/delete-recording-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

