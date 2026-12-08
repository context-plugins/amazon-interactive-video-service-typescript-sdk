<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getstreamsession — operations

Accessor: `client.getstreamsession` · Source: `src/resources/getstreamsession.ts` · 1 operation · Request and error types: namespace `Getstreamsession`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-interactive-video-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStreamSession

- **Signature**: `getStreamSession(request?: Getstreamsession.GetStreamSessionRequestParams, options?: RequestOptions): ApiPromise<GetStreamSessionResponse, Getstreamsession.GetStreamSessionError>`
- **Wire**: `POST /GetStreamSession`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetStreamSessionResponse`
- **Error**: `AmazonInteractiveVideoServiceError` with `kind: "api"`, an instance of `Getstreamsession.GetStreamSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getstreamsession.GetStreamSessionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetStreamSessionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamSessionRequest` | `getStreamSessionRequestSchema` | `src/models/get-stream-session-request.ts` |
| `GetStreamSessionResponse` | `getStreamSessionResponseSchema` | `src/models/get-stream-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

