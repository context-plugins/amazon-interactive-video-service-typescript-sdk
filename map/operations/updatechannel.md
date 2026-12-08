<!-- Generated file — do not edit; regenerated with the SDK. -->

# Updatechannel — operations

Accessor: `client.updatechannel` · Source: `src/resources/updatechannel.ts` · 1 operation · Request and error types: namespace `Updatechannel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### updateChannel

- **Signature**: `updateChannel(request?: Updatechannel.UpdateChannelRequestParams, options?: RequestOptions): ApiPromise<UpdateChannelResponse, Updatechannel.UpdateChannelError>`
- **Wire**: `POST /UpdateChannel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateChannelResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Updatechannel.UpdateChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Updatechannel.UpdateChannelRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateChannelRequest` | `updateChannelRequestSchema` | `src/models/update-channel-request.ts` |
| `UpdateChannelResponse` | `updateChannelResponseSchema` | `src/models/update-channel-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

