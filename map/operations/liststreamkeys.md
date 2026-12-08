<!-- Generated file — do not edit; regenerated with the SDK. -->

# Liststreamkeys — operations

Accessor: `client.liststreamkeys` · Source: `src/resources/liststreamkeys.ts` · 1 operation · Request and error types: namespace `Liststreamkeys`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listStreamKeys

- **Signature**: `listStreamKeys(request?: Liststreamkeys.ListStreamKeysRequestParams, options?: RequestOptions): ApiPromise<ListStreamKeysResponse, Liststreamkeys.ListStreamKeysError>`
- **Wire**: `POST /ListStreamKeys`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListStreamKeysResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Liststreamkeys.ListStreamKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Liststreamkeys.ListStreamKeysRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListStreamKeysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStreamKeysRequest` | `listStreamKeysRequestSchema` | `src/models/list-stream-keys-request.ts` |
| `ListStreamKeysResponse` | `listStreamKeysResponseSchema` | `src/models/list-stream-keys-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

