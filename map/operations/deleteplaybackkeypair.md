<!-- Generated file — do not edit; regenerated with the SDK. -->

# Deleteplaybackkeypair — operations

Accessor: `client.deleteplaybackkeypair` · Source: `src/resources/deleteplaybackkeypair.ts` · 1 operation · Request and error types: namespace `Deleteplaybackkeypair`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deletePlaybackKeyPair

- **Signature**: `deletePlaybackKeyPair(request?: Deleteplaybackkeypair.DeletePlaybackKeyPairRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Deleteplaybackkeypair.DeletePlaybackKeyPairError>`
- **Wire**: `POST /DeletePlaybackKeyPair`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Deleteplaybackkeypair.DeletePlaybackKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deleteplaybackkeypair.DeletePlaybackKeyPairRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeletePlaybackKeyPairRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePlaybackKeyPairRequest` | `deletePlaybackKeyPairRequestSchema` | `src/models/delete-playback-key-pair-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

