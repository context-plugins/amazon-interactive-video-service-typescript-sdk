<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listplaybackkeypairs — operations

Accessor: `client.listplaybackkeypairs` · Source: `src/resources/listplaybackkeypairs.ts` · 1 operation · Request and error types: namespace `Listplaybackkeypairs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPlaybackKeyPairs

- **Signature**: `listPlaybackKeyPairs(request?: Listplaybackkeypairs.ListPlaybackKeyPairsRequestParams, options?: RequestOptions): ApiPromise<ListPlaybackKeyPairsResponse, Listplaybackkeypairs.ListPlaybackKeyPairsError>`
- **Wire**: `POST /ListPlaybackKeyPairs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPlaybackKeyPairsResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Listplaybackkeypairs.ListPlaybackKeyPairsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listplaybackkeypairs.ListPlaybackKeyPairsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPlaybackKeyPairsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPlaybackKeyPairsRequest` | `listPlaybackKeyPairsRequestSchema` | `src/models/list-playback-key-pairs-request.ts` |
| `ListPlaybackKeyPairsResponse` | `listPlaybackKeyPairsResponseSchema` | `src/models/list-playback-key-pairs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

