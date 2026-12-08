<!-- Generated file — do not edit; regenerated with the SDK. -->

# Createchannel — operations

Accessor: `client.createchannel` · Source: `src/resources/createchannel.ts` · 1 operation · Request and error types: namespace `Createchannel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createChannel

- **Signature**: `createChannel(request?: Createchannel.CreateChannelRequestParams, options?: RequestOptions): ApiPromise<CreateChannelResponse, Createchannel.CreateChannelError>`
- **Wire**: `POST /CreateChannel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateChannelResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Createchannel.CreateChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Createchannel.CreateChannelRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateChannelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateChannelRequest` | `createChannelRequestSchema` | `src/models/create-channel-request.ts` |
| `CreateChannelResponse` | `createChannelResponseSchema` | `src/models/create-channel-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

