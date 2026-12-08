<!-- Generated file — do not edit; regenerated with the SDK. -->

# Putmetadata — operations

Accessor: `client.putmetadata` · Source: `src/resources/putmetadata.ts` · 1 operation · Request and error types: namespace `Putmetadata`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### putMetadata

- **Signature**: `putMetadata(request?: Putmetadata.PutMetadataRequestParams, options?: RequestOptions): ApiPromise<string, Putmetadata.PutMetadataError>`
- **Wire**: `POST /PutMetadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Putmetadata.PutMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"channelNotBroadcasting"` [404] `ChannelNotBroadcasting` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Putmetadata.PutMetadataRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutMetadataRequest` | `putMetadataRequestSchema` | `src/models/put-metadata-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ChannelNotBroadcasting` | `channelNotBroadcastingSchema` | `src/models/channel-not-broadcasting.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

