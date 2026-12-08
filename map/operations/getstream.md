<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getstream — operations

Accessor: `client.getstream` · Source: `src/resources/getstream.ts` · 1 operation · Request and error types: namespace `Getstream`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStream

- **Signature**: `getStream(request?: Getstream.GetStreamRequestParams, options?: RequestOptions): ApiPromise<GetStreamResponse, Getstream.GetStreamError>`
- **Wire**: `POST /GetStream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStreamResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Getstream.GetStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"channelNotBroadcasting"` [404] `ChannelNotBroadcasting` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getstream.GetStreamRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetStreamRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamRequest` | `getStreamRequestSchema` | `src/models/get-stream-request.ts` |
| `GetStreamResponse` | `getStreamResponseSchema` | `src/models/get-stream-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ChannelNotBroadcasting` | `channelNotBroadcastingSchema` | `src/models/channel-not-broadcasting.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

