<!-- Generated file — do not edit; regenerated with the SDK. -->

# Liststreamsessions — operations

Accessor: `client.liststreamsessions` · Source: `src/resources/liststreamsessions.ts` · 1 operation · Request and error types: namespace `Liststreamsessions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listStreamSessions

- **Signature**: `listStreamSessions(request?: Liststreamsessions.ListStreamSessionsRequestParams, options?: RequestOptions): ApiPromise<ListStreamSessionsResponse, Liststreamsessions.ListStreamSessionsError>`
- **Wire**: `POST /ListStreamSessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListStreamSessionsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Liststreamsessions.ListStreamSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Liststreamsessions.ListStreamSessionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListStreamSessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStreamSessionsRequest` | `listStreamSessionsRequestSchema` | `src/models/list-stream-sessions-request.ts` |
| `ListStreamSessionsResponse` | `listStreamSessionsResponseSchema` | `src/models/list-stream-sessions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

