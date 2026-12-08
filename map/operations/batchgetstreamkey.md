<!-- Generated file — do not edit; regenerated with the SDK. -->

# Batchgetstreamkey — operations

Accessor: `client.batchgetstreamkey` · Source: `src/resources/batchgetstreamkey.ts` · 1 operation · Request and error types: namespace `Batchgetstreamkey`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetStreamKey

- **Signature**: `batchGetStreamKey(request?: Batchgetstreamkey.BatchGetStreamKeyRequestParams, options?: RequestOptions): ApiPromise<BatchGetStreamKeyResponse, Batchgetstreamkey.BatchGetStreamKeyError>`
- **Wire**: `POST /BatchGetStreamKey`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetStreamKeyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Batchgetstreamkey.BatchGetStreamKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailable"` [503] `ServiceUnavailable` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batchgetstreamkey.BatchGetStreamKeyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetStreamKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetStreamKeyRequest` | `batchGetStreamKeyRequestSchema` | `src/models/batch-get-stream-key-request.ts` |
| `BatchGetStreamKeyResponse` | `batchGetStreamKeyResponseSchema` | `src/models/batch-get-stream-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailable` | `serviceUnavailableSchema` | `src/models/service-unavailable.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

