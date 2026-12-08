<!-- Generated file — do not edit; regenerated with the SDK. -->

# Deletechannel — operations

Accessor: `client.deletechannel` · Source: `src/resources/deletechannel.ts` · 1 operation · Request and error types: namespace `Deletechannel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteChannel

- **Signature**: `deleteChannel(request?: Deletechannel.DeleteChannelRequestParams, options?: RequestOptions): ApiPromise<string, Deletechannel.DeleteChannelError>`
- **Wire**: `POST /DeleteChannel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Deletechannel.DeleteChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Deletechannel.DeleteChannelRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteChannelRequest` | `deleteChannelRequestSchema` | `src/models/delete-channel-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

