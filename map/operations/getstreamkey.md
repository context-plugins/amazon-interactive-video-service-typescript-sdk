<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getstreamkey — operations

Accessor: `client.getstreamkey` · Source: `src/resources/getstreamkey.ts` · 1 operation · Request and error types: namespace `Getstreamkey`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStreamKey

- **Signature**: `getStreamKey(request?: Getstreamkey.GetStreamKeyRequestParams, options?: RequestOptions): ApiPromise<GetStreamKeyResponse, Getstreamkey.GetStreamKeyError>`
- **Wire**: `POST /GetStreamKey`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStreamKeyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Getstreamkey.GetStreamKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getstreamkey.GetStreamKeyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetStreamKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamKeyRequest` | `getStreamKeyRequestSchema` | `src/models/get-stream-key-request.ts` |
| `GetStreamKeyResponse` | `getStreamKeyResponseSchema` | `src/models/get-stream-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

