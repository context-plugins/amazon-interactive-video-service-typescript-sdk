<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listrecordingconfigurations — operations

Accessor: `client.listrecordingconfigurations` · Source: `src/resources/listrecordingconfigurations.ts` · 1 operation · Request and error types: namespace `Listrecordingconfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listRecordingConfigurations

- **Signature**: `listRecordingConfigurations(request?: Listrecordingconfigurations.ListRecordingConfigurationsRequestParams, options?: RequestOptions): ApiPromise<ListRecordingConfigurationsResponse, Listrecordingconfigurations.ListRecordingConfigurationsError>`
- **Wire**: `POST /ListRecordingConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRecordingConfigurationsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Listrecordingconfigurations.ListRecordingConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listrecordingconfigurations.ListRecordingConfigurationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListRecordingConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRecordingConfigurationsRequest` | `listRecordingConfigurationsRequestSchema` | `src/models/list-recording-configurations-request.ts` |
| `ListRecordingConfigurationsResponse` | `listRecordingConfigurationsResponseSchema` | `src/models/list-recording-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

