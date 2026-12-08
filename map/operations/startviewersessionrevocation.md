<!-- Generated file — do not edit; regenerated with the SDK. -->

# Startviewersessionrevocation — operations

Accessor: `client.startviewersessionrevocation` · Source: `src/resources/startviewersessionrevocation.ts` · 1 operation · Request and error types: namespace `Startviewersessionrevocation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### startViewerSessionRevocation

- **Signature**: `startViewerSessionRevocation(request?: Startviewersessionrevocation.StartViewerSessionRevocationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Startviewersessionrevocation.StartViewerSessionRevocationError>`
- **Wire**: `POST /StartViewerSessionRevocation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Startviewersessionrevocation.StartViewerSessionRevocationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Startviewersessionrevocation.StartViewerSessionRevocationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartViewerSessionRevocationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartViewerSessionRevocationRequest` | `startViewerSessionRevocationRequestSchema` | `src/models/start-viewer-session-revocation-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

