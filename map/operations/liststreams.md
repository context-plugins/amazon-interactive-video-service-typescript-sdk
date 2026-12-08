<!-- Generated file — do not edit; regenerated with the SDK. -->

# Liststreams — operations

Accessor: `client.liststreams` · Source: `src/resources/liststreams.ts` · 1 operation · Request and error types: namespace `Liststreams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listStreams

- **Signature**: `listStreams(request?: Liststreams.ListStreamsRequestParams, options?: RequestOptions): ApiPromise<ListStreamsResponse, Liststreams.ListStreamsError>`
- **Wire**: `POST /ListStreams`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListStreamsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Liststreams.ListStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Liststreams.ListStreamsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStreamsRequest` | `listStreamsRequestSchema` | `src/models/list-streams-request.ts` |
| `ListStreamsResponse` | `listStreamsResponseSchema` | `src/models/list-streams-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

