<!-- Generated file — do not edit; regenerated with the SDK. -->

# Importplaybackkeypair — operations

Accessor: `client.importplaybackkeypair` · Source: `src/resources/importplaybackkeypair.ts` · 1 operation · Request and error types: namespace `Importplaybackkeypair`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### importPlaybackKeyPair

- **Signature**: `importPlaybackKeyPair(request?: Importplaybackkeypair.ImportPlaybackKeyPairRequestParams, options?: RequestOptions): ApiPromise<ImportPlaybackKeyPairResponse, Importplaybackkeypair.ImportPlaybackKeyPairError>`
- **Wire**: `POST /ImportPlaybackKeyPair`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ImportPlaybackKeyPairResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Importplaybackkeypair.ImportPlaybackKeyPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Importplaybackkeypair.ImportPlaybackKeyPairRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ImportPlaybackKeyPairRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportPlaybackKeyPairRequest` | `importPlaybackKeyPairRequestSchema` | `src/models/import-playback-key-pair-request.ts` |
| `ImportPlaybackKeyPairResponse` | `importPlaybackKeyPairResponseSchema` | `src/models/import-playback-key-pair-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

