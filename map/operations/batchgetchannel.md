<!-- Generated file — do not edit; regenerated with the SDK. -->

# Batchgetchannel — operations

Accessor: `client.batchgetchannel` · Source: `src/resources/batchgetchannel.ts` · 1 operation · Request and error types: namespace `Batchgetchannel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetChannel

- **Signature**: `batchGetChannel(request?: Batchgetchannel.BatchGetChannelRequestParams, options?: RequestOptions): ApiPromise<BatchGetChannelResponse, Batchgetchannel.BatchGetChannelError>`
- **Wire**: `POST /BatchGetChannel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetChannelResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Batchgetchannel.BatchGetChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailable"` [503] `ServiceUnavailable` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batchgetchannel.BatchGetChannelRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetChannelRequest` | `batchGetChannelRequestSchema` | `src/models/batch-get-channel-request.ts` |
| `BatchGetChannelResponse` | `batchGetChannelResponseSchema` | `src/models/batch-get-channel-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailable` | `serviceUnavailableSchema` | `src/models/service-unavailable.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

