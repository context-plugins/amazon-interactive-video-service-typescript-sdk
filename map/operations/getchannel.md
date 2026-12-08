<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getchannel — operations

Accessor: `client.getchannel` · Source: `src/resources/getchannel.ts` · 1 operation · Request and error types: namespace `Getchannel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getChannel

- **Signature**: `getChannel(request?: Getchannel.GetChannelRequestParams, options?: RequestOptions): ApiPromise<GetChannelResponse, Getchannel.GetChannelError>`
- **Wire**: `POST /GetChannel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetChannelResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Getchannel.GetChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getchannel.GetChannelRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetChannelRequest` | `getChannelRequestSchema` | `src/models/get-channel-request.ts` |
| `GetChannelResponse` | `getChannelResponseSchema` | `src/models/get-channel-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

