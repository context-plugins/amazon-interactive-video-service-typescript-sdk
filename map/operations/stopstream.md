<!-- Generated file — do not edit; regenerated with the SDK. -->

# Stopstream — operations

Accessor: `client.stopstream` · Source: `src/resources/stopstream.ts` · 1 operation · Request and error types: namespace `Stopstream`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### stopStream

- **Signature**: `stopStream(request?: Stopstream.StopStreamRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Stopstream.StopStreamError>`
- **Wire**: `POST /StopStream`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Stopstream.StopStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"channelNotBroadcasting"` [404] `ChannelNotBroadcasting` · `"streamUnavailable"` [503] `StreamUnavailable` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stopstream.StopStreamRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StopStreamRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopStreamRequest` | `stopStreamRequestSchema` | `src/models/stop-stream-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ChannelNotBroadcasting` | `channelNotBroadcastingSchema` | `src/models/channel-not-broadcasting.ts` |
| `StreamUnavailable` | `streamUnavailableSchema` | `src/models/stream-unavailable.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

