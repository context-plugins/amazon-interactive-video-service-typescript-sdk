<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getplaybackkeypair — operations

Accessor: `client.getplaybackkeypair` · Source: `src/resources/getplaybackkeypair.ts` · 1 operation · Request and error types: namespace `Getplaybackkeypair`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPlaybackKeyPair

- **Signature**: `getPlaybackKeyPair(request?: Getplaybackkeypair.GetPlaybackKeyPairRequestParams, options?: RequestOptions): ApiPromise<GetPlaybackKeyPairResponse, Getplaybackkeypair.GetPlaybackKeyPairError>`
- **Wire**: `POST /GetPlaybackKeyPair`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPlaybackKeyPairResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Getplaybackkeypair.GetPlaybackKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getplaybackkeypair.GetPlaybackKeyPairRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetPlaybackKeyPairRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPlaybackKeyPairRequest` | `getPlaybackKeyPairRequestSchema` | `src/models/get-playback-key-pair-request.ts` |
| `GetPlaybackKeyPairResponse` | `getPlaybackKeyPairResponseSchema` | `src/models/get-playback-key-pair-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

