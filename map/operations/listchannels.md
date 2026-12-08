<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listchannels — operations

Accessor: `client.listchannels` · Source: `src/resources/listchannels.ts` · 1 operation · Request and error types: namespace `Listchannels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listChannels

- **Signature**: `listChannels(request?: Listchannels.ListChannelsRequestParams, options?: RequestOptions): ApiPromise<ListChannelsResponse, Listchannels.ListChannelsError>`
- **Wire**: `POST /ListChannels`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListChannelsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Listchannels.ListChannelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listchannels.ListChannelsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListChannelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListChannelsRequest` | `listChannelsRequestSchema` | `src/models/list-channels-request.ts` |
| `ListChannelsResponse` | `listChannelsResponseSchema` | `src/models/list-channels-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

