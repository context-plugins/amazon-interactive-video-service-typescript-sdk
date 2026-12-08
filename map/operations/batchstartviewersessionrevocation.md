<!-- Generated file — do not edit; regenerated with the SDK. -->

# Batchstartviewersessionrevocation — operations

Accessor: `client.batchstartviewersessionrevocation` · Source: `src/resources/batchstartviewersessionrevocation.ts` · 1 operation · Request and error types: namespace `Batchstartviewersessionrevocation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchStartViewerSessionRevocation

- **Signature**: `batchStartViewerSessionRevocation(request?: Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationRequestParams, options?: RequestOptions): ApiPromise<BatchStartViewerSessionRevocationResponse, Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError>`
- **Wire**: `POST /BatchStartViewerSessionRevocation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchStartViewerSessionRevocationResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchStartViewerSessionRevocationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchStartViewerSessionRevocationRequest` | `batchStartViewerSessionRevocationRequestSchema` | `src/models/batch-start-viewer-session-revocation-request.ts` |
| `BatchStartViewerSessionRevocationResponse` | `batchStartViewerSessionRevocationResponseSchema` | `src/models/batch-start-viewer-session-revocation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

