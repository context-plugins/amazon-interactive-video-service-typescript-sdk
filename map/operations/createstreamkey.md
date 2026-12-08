<!-- Generated file — do not edit; regenerated with the SDK. -->

# Createstreamkey — operations

Accessor: `client.createstreamkey` · Source: `src/resources/createstreamkey.ts` · 1 operation · Request and error types: namespace `Createstreamkey`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStreamKey

- **Signature**: `createStreamKey(request?: Createstreamkey.CreateStreamKeyRequestParams, options?: RequestOptions): ApiPromise<CreateStreamKeyResponse, Createstreamkey.CreateStreamKeyError>`
- **Wire**: `POST /CreateStreamKey`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStreamKeyResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Createstreamkey.CreateStreamKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Createstreamkey.CreateStreamKeyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateStreamKeyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateStreamKeyRequest` | `createStreamKeyRequestSchema` | `src/models/create-stream-key-request.ts` |
| `CreateStreamKeyResponse` | `createStreamKeyResponseSchema` | `src/models/create-stream-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

