# Reference

> Source: [AmazonInteractiveVideoServiceClient](src/client.ts)

## Batchgetchannel

> Source: [Batchgetchannel](src/resources/batchgetchannel.ts)

<details>
<summary><code>batchGetChannel(request?: Batchgetchannel.BatchGetChannelRequestParams, options?: RequestOptions): ApiPromise&lt;BatchGetChannelResponse, Batchgetchannel.BatchGetChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs GetChannel on multiple ARNs simultaneously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.batchgetchannel.batchGetChannel();
  // TODO: Handle 'response' of type BatchGetChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Batchgetchannel.BatchGetChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchgetchannel.batchGetChannel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetChannelRequest](src/models/batch-get-channel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchgetchannel.batchGetChannel(request)`

- **OnSuccess**: <code>[BatchGetChannelResponse](src/models/batch-get-channel-response.ts)</code>
- **OnError**: throws <code>[Batchgetchannel.BatchGetChannelError](src/resources/batchgetchannel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchgetchannel.batchGetChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetChannelResponse, Batchgetchannel.BatchGetChannelError&gt;</code>, with `result.value` of type <code>[BatchGetChannelResponse](src/models/batch-get-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Batchgetstreamkey

> Source: [Batchgetstreamkey](src/resources/batchgetstreamkey.ts)

<details>
<summary><code>batchGetStreamKey(request?: Batchgetstreamkey.BatchGetStreamKeyRequestParams, options?: RequestOptions): ApiPromise&lt;BatchGetStreamKeyResponse, Batchgetstreamkey.BatchGetStreamKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs GetStreamKey on multiple ARNs simultaneously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.batchgetstreamkey.batchGetStreamKey();
  // TODO: Handle 'response' of type BatchGetStreamKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Batchgetstreamkey.BatchGetStreamKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchgetstreamkey.batchGetStreamKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetStreamKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetStreamKeyRequest](src/models/batch-get-stream-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchgetstreamkey.batchGetStreamKey(request)`

- **OnSuccess**: <code>[BatchGetStreamKeyResponse](src/models/batch-get-stream-key-response.ts)</code>
- **OnError**: throws <code>[Batchgetstreamkey.BatchGetStreamKeyError](src/resources/batchgetstreamkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchgetstreamkey.batchGetStreamKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetStreamKeyResponse, Batchgetstreamkey.BatchGetStreamKeyError&gt;</code>, with `result.value` of type <code>[BatchGetStreamKeyResponse](src/models/batch-get-stream-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Batchstartviewersessionrevocation

> Source: [Batchstartviewersessionrevocation](src/resources/batchstartviewersessionrevocation.ts)

<details>
<summary><code>batchStartViewerSessionRevocation(request?: Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationRequestParams, options?: RequestOptions): ApiPromise&lt;BatchStartViewerSessionRevocationResponse, Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs StartViewerSessionRevocation on multiple channel ARN and viewer ID pairs simultaneously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.batchstartviewersessionrevocation.batchStartViewerSessionRevocation();
  // TODO: Handle 'response' of type BatchStartViewerSessionRevocationResponse
} catch (err) {
  // TODO: Handle 'err' of type Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batchstartviewersessionrevocation
  .batchStartViewerSessionRevocation()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchStartViewerSessionRevocationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchStartViewerSessionRevocationRequest](src/models/batch-start-viewer-session-revocation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batchstartviewersessionrevocation.batchStartViewerSessionRevocation(request)`

- **OnSuccess**: <code>[BatchStartViewerSessionRevocationResponse](src/models/batch-start-viewer-session-revocation-response.ts)</code>
- **OnError**: throws <code>[Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError](src/resources/batchstartviewersessionrevocation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batchstartviewersessionrevocation.batchStartViewerSessionRevocation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchStartViewerSessionRevocationResponse, Batchstartviewersessionrevocation.BatchStartViewerSessionRevocationApiError&gt;</code>, with `result.value` of type <code>[BatchStartViewerSessionRevocationResponse](src/models/batch-start-viewer-session-revocation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createchannel

> Source: [Createchannel](src/resources/createchannel.ts)

<details>
<summary><code>createChannel(request?: Createchannel.CreateChannelRequestParams, options?: RequestOptions): ApiPromise&lt;CreateChannelResponse, Createchannel.CreateChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new channel and an associated stream key to start streaming.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createchannel.createChannel();
  // TODO: Handle 'response' of type CreateChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Createchannel.CreateChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createchannel.createChannel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateChannelRequest](src/models/create-channel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createchannel.createChannel(request)`

- **OnSuccess**: <code>[CreateChannelResponse](src/models/create-channel-response.ts)</code>
- **OnError**: throws <code>[Createchannel.CreateChannelError](src/resources/createchannel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createchannel.createChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateChannelResponse, Createchannel.CreateChannelError&gt;</code>, with `result.value` of type <code>[CreateChannelResponse](src/models/create-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createrecordingconfiguration

> Source: [Createrecordingconfiguration](src/resources/createrecordingconfiguration.ts)

<details>
<summary><code>createRecordingConfiguration(request?: Createrecordingconfiguration.CreateRecordingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateRecordingConfigurationResponse, Createrecordingconfiguration.CreateRecordingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new recording configuration, used to enable recording to Amazon S3. Known issue: In the us-east-1 region, if you use the Amazon Web Services CLI to create a recording configuration, it returns success even if the S3 bucket is in a different region. In this case, the state of the recording configuration is CREATE_FAILED (instead of ACTIVE). (In other regions, the CLI correctly returns failure if the bucket is in a different region.) Workaround: Ensure that your S3 bucket is in the same region as the recording configuration. If you create a recording configuration in a different region as your S3 bucket, delete that recording configuration and create a new one with an S3 bucket from the correct region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createrecordingconfiguration.createRecordingConfiguration();
  // TODO: Handle 'response' of type CreateRecordingConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Createrecordingconfiguration.CreateRecordingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createrecordingconfiguration.createRecordingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRecordingConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateRecordingConfigurationRequest](src/models/create-recording-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createrecordingconfiguration.createRecordingConfiguration(request)`

- **OnSuccess**: <code>[CreateRecordingConfigurationResponse](src/models/create-recording-configuration-response.ts)</code>
- **OnError**: throws <code>[Createrecordingconfiguration.CreateRecordingConfigurationError](src/resources/createrecordingconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createrecordingconfiguration.createRecordingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRecordingConfigurationResponse, Createrecordingconfiguration.CreateRecordingConfigurationError&gt;</code>, with `result.value` of type <code>[CreateRecordingConfigurationResponse](src/models/create-recording-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Createstreamkey

> Source: [Createstreamkey](src/resources/createstreamkey.ts)

<details>
<summary><code>createStreamKey(request?: Createstreamkey.CreateStreamKeyRequestParams, options?: RequestOptions): ApiPromise&lt;CreateStreamKeyResponse, Createstreamkey.CreateStreamKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a stream key, used to initiate a stream, for the specified channel ARN. Note that CreateChannel creates a stream key. If you subsequently use CreateStreamKey on the same channel, it will fail because a stream key already exists and there is a limit of 1 stream key per channel. To reset the stream key on a channel, use DeleteStreamKey and then CreateStreamKey.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createstreamkey.createStreamKey();
  // TODO: Handle 'response' of type CreateStreamKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Createstreamkey.CreateStreamKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createstreamkey.createStreamKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStreamKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateStreamKeyRequest](src/models/create-stream-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createstreamkey.createStreamKey(request)`

- **OnSuccess**: <code>[CreateStreamKeyResponse](src/models/create-stream-key-response.ts)</code>
- **OnError**: throws <code>[Createstreamkey.CreateStreamKeyError](src/resources/createstreamkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createstreamkey.createStreamKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStreamKeyResponse, Createstreamkey.CreateStreamKeyError&gt;</code>, with `result.value` of type <code>[CreateStreamKeyResponse](src/models/create-stream-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deletechannel

> Source: [Deletechannel](src/resources/deletechannel.ts)

<details>
<summary><code>deleteChannel(request?: Deletechannel.DeleteChannelRequestParams, options?: RequestOptions): ApiPromise&lt;string, Deletechannel.DeleteChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified channel and its associated stream keys. If you try to delete a live channel, you will get an error (409 ConflictException). To delete a channel that is live, call StopStream, wait for the Amazon EventBridge "Stream End" event (to verify that the stream's state is no longer Live), then call DeleteChannel. (See Using EventBridge with Amazon IVS.)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deletechannel.deleteChannel();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Deletechannel.DeleteChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deletechannel.deleteChannel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteChannelRequest](src/models/delete-channel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deletechannel.deleteChannel(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Deletechannel.DeleteChannelError](src/resources/deletechannel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deletechannel.deleteChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Deletechannel.DeleteChannelError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleteplaybackkeypair

> Source: [Deleteplaybackkeypair](src/resources/deleteplaybackkeypair.ts)

<details>
<summary><code>deletePlaybackKeyPair(request?: Deleteplaybackkeypair.DeletePlaybackKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Deleteplaybackkeypair.DeletePlaybackKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified authorization key pair. This invalidates future viewer tokens generated using the key pair’s privateKey. For more information, see Setting Up Private Channels in the Amazon IVS User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteplaybackkeypair.deletePlaybackKeyPair();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Deleteplaybackkeypair.DeletePlaybackKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteplaybackkeypair.deletePlaybackKeyPair().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeletePlaybackKeyPairRequest](src/models/delete-playback-key-pair-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteplaybackkeypair.deletePlaybackKeyPair(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Deleteplaybackkeypair.DeletePlaybackKeyPairError](src/resources/deleteplaybackkeypair.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteplaybackkeypair.deletePlaybackKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Deleteplaybackkeypair.DeletePlaybackKeyPairError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleterecordingconfiguration

> Source: [Deleterecordingconfiguration](src/resources/deleterecordingconfiguration.ts)

<details>
<summary><code>deleteRecordingConfiguration(request?: Deleterecordingconfiguration.DeleteRecordingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;string, Deleterecordingconfiguration.DeleteRecordingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the recording configuration for the specified ARN. If you try to delete a recording configuration that is associated with a channel, you will get an error (409 ConflictException). To avoid this, for all channels that reference the recording configuration, first use UpdateChannel to set the recordingConfigurationArn field to an empty string, then use DeleteRecordingConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleterecordingconfiguration.deleteRecordingConfiguration();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Deleterecordingconfiguration.DeleteRecordingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleterecordingconfiguration.deleteRecordingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteRecordingConfigurationRequest](src/models/delete-recording-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleterecordingconfiguration.deleteRecordingConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Deleterecordingconfiguration.DeleteRecordingConfigurationError](src/resources/deleterecordingconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleterecordingconfiguration.deleteRecordingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Deleterecordingconfiguration.DeleteRecordingConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deletestreamkey

> Source: [Deletestreamkey](src/resources/deletestreamkey.ts)

<details>
<summary><code>deleteStreamKey(request?: Deletestreamkey.DeleteStreamKeyRequestParams, options?: RequestOptions): ApiPromise&lt;string, Deletestreamkey.DeleteStreamKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the stream key for the specified ARN, so it can no longer be used to stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deletestreamkey.deleteStreamKey();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Deletestreamkey.DeleteStreamKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deletestreamkey.deleteStreamKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteStreamKeyRequest](src/models/delete-stream-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deletestreamkey.deleteStreamKey(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Deletestreamkey.DeleteStreamKeyError](src/resources/deletestreamkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deletestreamkey.deleteStreamKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Deletestreamkey.DeleteStreamKeyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getchannel

> Source: [Getchannel](src/resources/getchannel.ts)

<details>
<summary><code>getChannel(request?: Getchannel.GetChannelRequestParams, options?: RequestOptions): ApiPromise&lt;GetChannelResponse, Getchannel.GetChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the channel configuration for the specified channel ARN. See also BatchGetChannel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getchannel.getChannel();
  // TODO: Handle 'response' of type GetChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Getchannel.GetChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getchannel.getChannel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetChannelRequest](src/models/get-channel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getchannel.getChannel(request)`

- **OnSuccess**: <code>[GetChannelResponse](src/models/get-channel-response.ts)</code>
- **OnError**: throws <code>[Getchannel.GetChannelError](src/resources/getchannel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getchannel.getChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetChannelResponse, Getchannel.GetChannelError&gt;</code>, with `result.value` of type <code>[GetChannelResponse](src/models/get-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getplaybackkeypair

> Source: [Getplaybackkeypair](src/resources/getplaybackkeypair.ts)

<details>
<summary><code>getPlaybackKeyPair(request?: Getplaybackkeypair.GetPlaybackKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;GetPlaybackKeyPairResponse, Getplaybackkeypair.GetPlaybackKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a specified playback authorization key pair and returns the arn and fingerprint. The privateKey held by the caller can be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see Setting Up Private Channels in the Amazon IVS User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getplaybackkeypair.getPlaybackKeyPair();
  // TODO: Handle 'response' of type GetPlaybackKeyPairResponse
} catch (err) {
  // TODO: Handle 'err' of type Getplaybackkeypair.GetPlaybackKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getplaybackkeypair.getPlaybackKeyPair().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPlaybackKeyPairResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetPlaybackKeyPairRequest](src/models/get-playback-key-pair-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getplaybackkeypair.getPlaybackKeyPair(request)`

- **OnSuccess**: <code>[GetPlaybackKeyPairResponse](src/models/get-playback-key-pair-response.ts)</code>
- **OnError**: throws <code>[Getplaybackkeypair.GetPlaybackKeyPairError](src/resources/getplaybackkeypair.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getplaybackkeypair.getPlaybackKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPlaybackKeyPairResponse, Getplaybackkeypair.GetPlaybackKeyPairError&gt;</code>, with `result.value` of type <code>[GetPlaybackKeyPairResponse](src/models/get-playback-key-pair-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getrecordingconfiguration

> Source: [Getrecordingconfiguration](src/resources/getrecordingconfiguration.ts)

<details>
<summary><code>getRecordingConfiguration(request?: Getrecordingconfiguration.GetRecordingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetRecordingConfigurationResponse, Getrecordingconfiguration.GetRecordingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the recording configuration for the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getrecordingconfiguration.getRecordingConfiguration();
  // TODO: Handle 'response' of type GetRecordingConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Getrecordingconfiguration.GetRecordingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getrecordingconfiguration.getRecordingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRecordingConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetRecordingConfigurationRequest](src/models/get-recording-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getrecordingconfiguration.getRecordingConfiguration(request)`

- **OnSuccess**: <code>[GetRecordingConfigurationResponse](src/models/get-recording-configuration-response.ts)</code>
- **OnError**: throws <code>[Getrecordingconfiguration.GetRecordingConfigurationError](src/resources/getrecordingconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getrecordingconfiguration.getRecordingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRecordingConfigurationResponse, Getrecordingconfiguration.GetRecordingConfigurationError&gt;</code>, with `result.value` of type <code>[GetRecordingConfigurationResponse](src/models/get-recording-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getstream

> Source: [Getstream](src/resources/getstream.ts)

<details>
<summary><code>getStream(request?: Getstream.GetStreamRequestParams, options?: RequestOptions): ApiPromise&lt;GetStreamResponse, Getstream.GetStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the active (live) stream on a specified channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getstream.getStream();
  // TODO: Handle 'response' of type GetStreamResponse
} catch (err) {
  // TODO: Handle 'err' of type Getstream.GetStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getstream.getStream().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetStreamRequest](src/models/get-stream-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getstream.getStream(request)`

- **OnSuccess**: <code>[GetStreamResponse](src/models/get-stream-response.ts)</code>
- **OnError**: throws <code>[Getstream.GetStreamError](src/resources/getstream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getstream.getStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamResponse, Getstream.GetStreamError&gt;</code>, with `result.value` of type <code>[GetStreamResponse](src/models/get-stream-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getstreamkey

> Source: [Getstreamkey](src/resources/getstreamkey.ts)

<details>
<summary><code>getStreamKey(request?: Getstreamkey.GetStreamKeyRequestParams, options?: RequestOptions): ApiPromise&lt;GetStreamKeyResponse, Getstreamkey.GetStreamKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets stream-key information for a specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getstreamkey.getStreamKey();
  // TODO: Handle 'response' of type GetStreamKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Getstreamkey.GetStreamKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getstreamkey.getStreamKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetStreamKeyRequest](src/models/get-stream-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getstreamkey.getStreamKey(request)`

- **OnSuccess**: <code>[GetStreamKeyResponse](src/models/get-stream-key-response.ts)</code>
- **OnError**: throws <code>[Getstreamkey.GetStreamKeyError](src/resources/getstreamkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getstreamkey.getStreamKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamKeyResponse, Getstreamkey.GetStreamKeyError&gt;</code>, with `result.value` of type <code>[GetStreamKeyResponse](src/models/get-stream-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getstreamsession

> Source: [Getstreamsession](src/resources/getstreamsession.ts)

<details>
<summary><code>getStreamSession(request?: Getstreamsession.GetStreamSessionRequestParams, options?: RequestOptions): ApiPromise&lt;GetStreamSessionResponse, Getstreamsession.GetStreamSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets metadata on a specified stream.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getstreamsession.getStreamSession();
  // TODO: Handle 'response' of type GetStreamSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Getstreamsession.GetStreamSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getstreamsession.getStreamSession().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStreamSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetStreamSessionRequest](src/models/get-stream-session-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getstreamsession.getStreamSession(request)`

- **OnSuccess**: <code>[GetStreamSessionResponse](src/models/get-stream-session-response.ts)</code>
- **OnError**: throws <code>[Getstreamsession.GetStreamSessionError](src/resources/getstreamsession.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getstreamsession.getStreamSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStreamSessionResponse, Getstreamsession.GetStreamSessionError&gt;</code>, with `result.value` of type <code>[GetStreamSessionResponse](src/models/get-stream-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Importplaybackkeypair

> Source: [Importplaybackkeypair](src/resources/importplaybackkeypair.ts)

<details>
<summary><code>importPlaybackKeyPair(request?: Importplaybackkeypair.ImportPlaybackKeyPairRequestParams, options?: RequestOptions): ApiPromise&lt;ImportPlaybackKeyPairResponse, Importplaybackkeypair.ImportPlaybackKeyPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports the public portion of a new key pair and returns its arn and fingerprint. The privateKey can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see Setting Up Private Channels in the Amazon IVS User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.importplaybackkeypair.importPlaybackKeyPair();
  // TODO: Handle 'response' of type ImportPlaybackKeyPairResponse
} catch (err) {
  // TODO: Handle 'err' of type Importplaybackkeypair.ImportPlaybackKeyPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.importplaybackkeypair.importPlaybackKeyPair().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportPlaybackKeyPairResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportPlaybackKeyPairRequest](src/models/import-playback-key-pair-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.importplaybackkeypair.importPlaybackKeyPair(request)`

- **OnSuccess**: <code>[ImportPlaybackKeyPairResponse](src/models/import-playback-key-pair-response.ts)</code>
- **OnError**: throws <code>[Importplaybackkeypair.ImportPlaybackKeyPairError](src/resources/importplaybackkeypair.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.importplaybackkeypair.importPlaybackKeyPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportPlaybackKeyPairResponse, Importplaybackkeypair.ImportPlaybackKeyPairError&gt;</code>, with `result.value` of type <code>[ImportPlaybackKeyPairResponse](src/models/import-playback-key-pair-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listchannels

> Source: [Listchannels](src/resources/listchannels.ts)

<details>
<summary><code>listChannels(request?: Listchannels.ListChannelsRequestParams, options?: RequestOptions): ApiPromise&lt;ListChannelsResponse, Listchannels.ListChannelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listchannels.listChannels();
  // TODO: Handle 'response' of type ListChannelsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listchannels.ListChannelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listchannels.listChannels().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListChannelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListChannelsRequest](src/models/list-channels-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listchannels.listChannels(request)`

- **OnSuccess**: <code>[ListChannelsResponse](src/models/list-channels-response.ts)</code>
- **OnError**: throws <code>[Listchannels.ListChannelsError](src/resources/listchannels.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listchannels.listChannels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListChannelsResponse, Listchannels.ListChannelsError&gt;</code>, with `result.value` of type <code>[ListChannelsResponse](src/models/list-channels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listplaybackkeypairs

> Source: [Listplaybackkeypairs](src/resources/listplaybackkeypairs.ts)

<details>
<summary><code>listPlaybackKeyPairs(request?: Listplaybackkeypairs.ListPlaybackKeyPairsRequestParams, options?: RequestOptions): ApiPromise&lt;ListPlaybackKeyPairsResponse, Listplaybackkeypairs.ListPlaybackKeyPairsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about playback key pairs. For more information, see Setting Up Private Channels in the Amazon IVS User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listplaybackkeypairs.listPlaybackKeyPairs();
  // TODO: Handle 'response' of type ListPlaybackKeyPairsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listplaybackkeypairs.ListPlaybackKeyPairsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listplaybackkeypairs.listPlaybackKeyPairs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPlaybackKeyPairsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPlaybackKeyPairsRequest](src/models/list-playback-key-pairs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listplaybackkeypairs.listPlaybackKeyPairs(request)`

- **OnSuccess**: <code>[ListPlaybackKeyPairsResponse](src/models/list-playback-key-pairs-response.ts)</code>
- **OnError**: throws <code>[Listplaybackkeypairs.ListPlaybackKeyPairsError](src/resources/listplaybackkeypairs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listplaybackkeypairs.listPlaybackKeyPairs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPlaybackKeyPairsResponse, Listplaybackkeypairs.ListPlaybackKeyPairsError&gt;</code>, with `result.value` of type <code>[ListPlaybackKeyPairsResponse](src/models/list-playback-key-pairs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listrecordingconfigurations

> Source: [Listrecordingconfigurations](src/resources/listrecordingconfigurations.ts)

<details>
<summary><code>listRecordingConfigurations(request?: Listrecordingconfigurations.ListRecordingConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListRecordingConfigurationsResponse, Listrecordingconfigurations.ListRecordingConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listrecordingconfigurations.listRecordingConfigurations();
  // TODO: Handle 'response' of type ListRecordingConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Listrecordingconfigurations.ListRecordingConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listrecordingconfigurations.listRecordingConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRecordingConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListRecordingConfigurationsRequest](src/models/list-recording-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listrecordingconfigurations.listRecordingConfigurations(request)`

- **OnSuccess**: <code>[ListRecordingConfigurationsResponse](src/models/list-recording-configurations-response.ts)</code>
- **OnError**: throws <code>[Listrecordingconfigurations.ListRecordingConfigurationsError](src/resources/listrecordingconfigurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listrecordingconfigurations.listRecordingConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRecordingConfigurationsResponse, Listrecordingconfigurations.ListRecordingConfigurationsError&gt;</code>, with `result.value` of type <code>[ListRecordingConfigurationsResponse](src/models/list-recording-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Liststreamkeys

> Source: [Liststreamkeys](src/resources/liststreamkeys.ts)

<details>
<summary><code>listStreamKeys(request?: Liststreamkeys.ListStreamKeysRequestParams, options?: RequestOptions): ApiPromise&lt;ListStreamKeysResponse, Liststreamkeys.ListStreamKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about stream keys for the specified channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.liststreamkeys.listStreamKeys();
  // TODO: Handle 'response' of type ListStreamKeysResponse
} catch (err) {
  // TODO: Handle 'err' of type Liststreamkeys.ListStreamKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.liststreamkeys.listStreamKeys().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamKeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListStreamKeysRequest](src/models/list-stream-keys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.liststreamkeys.listStreamKeys(request)`

- **OnSuccess**: <code>[ListStreamKeysResponse](src/models/list-stream-keys-response.ts)</code>
- **OnError**: throws <code>[Liststreamkeys.ListStreamKeysError](src/resources/liststreamkeys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.liststreamkeys.listStreamKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamKeysResponse, Liststreamkeys.ListStreamKeysError&gt;</code>, with `result.value` of type <code>[ListStreamKeysResponse](src/models/list-stream-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Liststreams

> Source: [Liststreams](src/resources/liststreams.ts)

<details>
<summary><code>listStreams(request?: Liststreams.ListStreamsRequestParams, options?: RequestOptions): ApiPromise&lt;ListStreamsResponse, Liststreams.ListStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.liststreams.listStreams();
  // TODO: Handle 'response' of type ListStreamsResponse
} catch (err) {
  // TODO: Handle 'err' of type Liststreams.ListStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.liststreams.listStreams().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListStreamsRequest](src/models/list-streams-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.liststreams.listStreams(request)`

- **OnSuccess**: <code>[ListStreamsResponse](src/models/list-streams-response.ts)</code>
- **OnError**: throws <code>[Liststreams.ListStreamsError](src/resources/liststreams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.liststreams.listStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamsResponse, Liststreams.ListStreamsError&gt;</code>, with `result.value` of type <code>[ListStreamsResponse](src/models/list-streams-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Liststreamsessions

> Source: [Liststreamsessions](src/resources/liststreamsessions.ts)

<details>
<summary><code>listStreamSessions(request?: Liststreamsessions.ListStreamSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListStreamSessionsResponse, Liststreamsessions.ListStreamSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.liststreamsessions.listStreamSessions();
  // TODO: Handle 'response' of type ListStreamSessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Liststreamsessions.ListStreamSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.liststreamsessions.listStreamSessions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStreamSessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListStreamSessionsRequest](src/models/list-stream-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.liststreamsessions.listStreamSessions(request)`

- **OnSuccess**: <code>[ListStreamSessionsResponse](src/models/list-stream-sessions-response.ts)</code>
- **OnError**: throws <code>[Liststreamsessions.ListStreamSessionsError](src/resources/liststreamsessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.liststreamsessions.listStreamSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStreamSessionsResponse, Liststreamsessions.ListStreamSessionsError&gt;</code>, with `result.value` of type <code>[ListStreamSessionsResponse](src/models/list-stream-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createAdConfiguration(request?: Operations.CreateAdConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateAdConfigurationResponse, Operations.CreateAdConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new ad configuration to be used for server-side ad insertion.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createAdConfiguration();
  // TODO: Handle 'response' of type CreateAdConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateAdConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createAdConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAdConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateAdConfigurationRequest](src/models/create-ad-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createAdConfiguration(request)`

- **OnSuccess**: <code>[CreateAdConfigurationResponse](src/models/create-ad-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateAdConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createAdConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAdConfigurationResponse, Operations.CreateAdConfigurationError&gt;</code>, with `result.value` of type <code>[CreateAdConfigurationResponse](src/models/create-ad-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createChatToken(request?: Operations.CreateChatTokenRequestParams, options?: RequestOptions): ApiPromise&lt;CreateChatTokenResponse, Operations.CreateChatTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an encrypted token that is used by a chat participant to establish an individual WebSocket chat connection to a room. When the token is used to connect to chat, the connection is valid for the session duration specified in the request. The token becomes invalid at the token-expiration timestamp included in the response. Use the capabilities field to permit an end user to send messages or moderate a room. The attributes field securely attaches structured data to the chat session; the data is included within each message sent by the end user and received by other participants in the room. Common use cases for attributes include passing end-user profile data like an icon, display name, colors, badges, and other display features. Encryption keys are owned by Amazon IVS Chat and never used directly by your application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createChatToken();
  // TODO: Handle 'response' of type CreateChatTokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateChatTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createChatToken().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateChatTokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateChatTokenRequest](src/models/create-chat-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createChatToken(request)`

- **OnSuccess**: <code>[CreateChatTokenResponse](src/models/create-chat-token-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateChatTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createChatToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateChatTokenResponse, Operations.CreateChatTokenError&gt;</code>, with `result.value` of type <code>[CreateChatTokenResponse](src/models/create-chat-token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createEncoderConfiguration(request?: Operations.CreateEncoderConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateEncoderConfigurationResponse, Operations.CreateEncoderConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an EncoderConfiguration object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createEncoderConfiguration();
  // TODO: Handle 'response' of type CreateEncoderConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateEncoderConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createEncoderConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEncoderConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateEncoderConfigurationRequest](src/models/create-encoder-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createEncoderConfiguration(request)`

- **OnSuccess**: <code>[CreateEncoderConfigurationResponse](src/models/create-encoder-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateEncoderConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createEncoderConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEncoderConfigurationResponse, Operations.CreateEncoderConfigurationError&gt;</code>, with `result.value` of type <code>[CreateEncoderConfigurationResponse](src/models/create-encoder-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFailoverSlateConfiguration(request?: Operations.CreateFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateFailoverSlateConfigurationResponse, Operations.CreateFailoverSlateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new failover slate configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createFailoverSlateConfiguration();
  // TODO: Handle 'response' of type CreateFailoverSlateConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateFailoverSlateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createFailoverSlateConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFailoverSlateConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateFailoverSlateConfigurationRequest](src/models/create-failover-slate-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createFailoverSlateConfiguration(request)`

- **OnSuccess**: <code>[CreateFailoverSlateConfigurationResponse](src/models/create-failover-slate-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateFailoverSlateConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createFailoverSlateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFailoverSlateConfigurationResponse, Operations.CreateFailoverSlateConfigurationError&gt;</code>, with `result.value` of type <code>[CreateFailoverSlateConfigurationResponse](src/models/create-failover-slate-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createIngestConfiguration(request?: Operations.CreateIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateIngestConfigurationResponse, Operations.CreateIngestConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new IngestConfiguration resource, used to specify the ingest protocol for a stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createIngestConfiguration();
  // TODO: Handle 'response' of type CreateIngestConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateIngestConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createIngestConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIngestConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateIngestConfigurationRequest](src/models/create-ingest-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createIngestConfiguration(request)`

- **OnSuccess**: <code>[CreateIngestConfigurationResponse](src/models/create-ingest-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateIngestConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createIngestConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIngestConfigurationResponse, Operations.CreateIngestConfigurationError&gt;</code>, with `result.value` of type <code>[CreateIngestConfigurationResponse](src/models/create-ingest-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoggingConfiguration(request?: Operations.CreateLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateLoggingConfigurationResponse, Operations.CreateLoggingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a logging configuration that allows clients to store and record sent messages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createLoggingConfiguration();
  // TODO: Handle 'response' of type CreateLoggingConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateLoggingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createLoggingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLoggingConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateLoggingConfigurationRequest](src/models/create-logging-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createLoggingConfiguration(request)`

- **OnSuccess**: <code>[CreateLoggingConfigurationResponse](src/models/create-logging-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateLoggingConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createLoggingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLoggingConfigurationResponse, Operations.CreateLoggingConfigurationError&gt;</code>, with `result.value` of type <code>[CreateLoggingConfigurationResponse](src/models/create-logging-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createParticipantToken(request?: Operations.CreateParticipantTokenRequestParams, options?: RequestOptions): ApiPromise&lt;CreateParticipantTokenResponse, Operations.CreateParticipantTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an additional token for a specified stage. This can be done after stage creation or when tokens expire. Tokens always are scoped to the stage for which they are created. Encryption keys are owned by Amazon IVS and never used directly by your application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createParticipantToken();
  // TODO: Handle 'response' of type CreateParticipantTokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateParticipantTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createParticipantToken().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateParticipantTokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateParticipantTokenRequest](src/models/create-participant-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createParticipantToken(request)`

- **OnSuccess**: <code>[CreateParticipantTokenResponse](src/models/create-participant-token-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateParticipantTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createParticipantToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateParticipantTokenResponse, Operations.CreateParticipantTokenError&gt;</code>, with `result.value` of type <code>[CreateParticipantTokenResponse](src/models/create-participant-token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPlaybackRestrictionPolicy(request?: Operations.CreatePlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;CreatePlaybackRestrictionPolicyResponse, Operations.CreatePlaybackRestrictionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new playback restriction policy, for constraining playback by countries and/or origins.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createPlaybackRestrictionPolicy();
  // TODO: Handle 'response' of type CreatePlaybackRestrictionPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePlaybackRestrictionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createPlaybackRestrictionPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePlaybackRestrictionPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreatePlaybackRestrictionPolicyRequest](src/models/create-playback-restriction-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPlaybackRestrictionPolicy(request)`

- **OnSuccess**: <code>[CreatePlaybackRestrictionPolicyResponse](src/models/create-playback-restriction-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.CreatePlaybackRestrictionPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPlaybackRestrictionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePlaybackRestrictionPolicyResponse, Operations.CreatePlaybackRestrictionPolicyError&gt;</code>, with `result.value` of type <code>[CreatePlaybackRestrictionPolicyResponse](src/models/create-playback-restriction-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRoom(request?: Operations.CreateRoomRequestParams, options?: RequestOptions): ApiPromise&lt;CreateRoomResponse, Operations.CreateRoomError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a room that allows clients to connect and pass messages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createRoom();
  // TODO: Handle 'response' of type CreateRoomResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateRoomError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createRoom().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRoomResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateRoomRequest](src/models/create-room-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createRoom(request)`

- **OnSuccess**: <code>[CreateRoomResponse](src/models/create-room-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateRoomError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createRoom(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRoomResponse, Operations.CreateRoomError&gt;</code>, with `result.value` of type <code>[CreateRoomResponse](src/models/create-room-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createStage(request?: Operations.CreateStageRequestParams, options?: RequestOptions): ApiPromise&lt;CreateStageResponse, Operations.CreateStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new stage (and optionally participant tokens).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createStage();
  // TODO: Handle 'response' of type CreateStageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createStage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateStageRequest](src/models/create-stage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createStage(request)`

- **OnSuccess**: <code>[CreateStageResponse](src/models/create-stage-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateStageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStageResponse, Operations.CreateStageError&gt;</code>, with `result.value` of type <code>[CreateStageResponse](src/models/create-stage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createStorageConfiguration(request?: Operations.CreateStorageConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;CreateStorageConfigurationResponse, Operations.CreateStorageConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new storage configuration, used to enable recording to Amazon S3. When a StorageConfiguration is created, IVS will modify the S3 bucketPolicy of the provided bucket. This will ensure that IVS has sufficient permissions to write content to the provided bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createStorageConfiguration();
  // TODO: Handle 'response' of type CreateStorageConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateStorageConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createStorageConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStorageConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateStorageConfigurationRequest](src/models/create-storage-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createStorageConfiguration(request)`

- **OnSuccess**: <code>[CreateStorageConfigurationResponse](src/models/create-storage-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateStorageConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createStorageConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStorageConfigurationResponse, Operations.CreateStorageConfigurationError&gt;</code>, with `result.value` of type <code>[CreateStorageConfigurationResponse](src/models/create-storage-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAdConfiguration(request?: Operations.DeleteAdConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteAdConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified ad configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteAdConfiguration();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteAdConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteAdConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteAdConfigurationRequest](src/models/delete-ad-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteAdConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteAdConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteAdConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteAdConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEncoderConfiguration(request?: Operations.DeleteEncoderConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteEncoderConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an EncoderConfiguration resource. Ensures that no Compositions are using this template; otherwise, returns an error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteEncoderConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteEncoderConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteEncoderConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteEncoderConfigurationRequest](src/models/delete-encoder-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteEncoderConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteEncoderConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteEncoderConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteEncoderConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFailoverSlateConfiguration(request?: Operations.DeleteFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteFailoverSlateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified failover slate configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteFailoverSlateConfiguration();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteFailoverSlateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteFailoverSlateConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteFailoverSlateConfigurationRequest](src/models/delete-failover-slate-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteFailoverSlateConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteFailoverSlateConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteFailoverSlateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteFailoverSlateConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIngestConfiguration(request?: Operations.DeleteIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteIngestConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified IngestConfiguration, so it can no longer be used to broadcast. An IngestConfiguration cannot be deleted if the publisher is actively streaming to a stage, unless force is set to true.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteIngestConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteIngestConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteIngestConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteIngestConfigurationRequest](src/models/delete-ingest-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteIngestConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteIngestConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteIngestConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteIngestConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoggingConfiguration(request?: Operations.DeleteLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteLoggingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified logging configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteLoggingConfiguration();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteLoggingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteLoggingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteLoggingConfigurationRequest](src/models/delete-logging-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteLoggingConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteLoggingConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteLoggingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteLoggingConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMessage(request?: Operations.DeleteMessageRequestParams, options?: RequestOptions): ApiPromise&lt;DeleteMessageResponse, Operations.DeleteMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an event to a specific room which directs clients to delete a specific message; that is, unrender it from view and delete it from the client’s chat history. This event’s EventName is aws:DELETE_MESSAGE. This replicates the DeleteMessage WebSocket operation in the Amazon IVS Chat Messaging API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteMessage();
  // TODO: Handle 'response' of type DeleteMessageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteMessage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMessageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteMessageRequest](src/models/delete-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteMessage(request)`

- **OnSuccess**: <code>[DeleteMessageResponse](src/models/delete-message-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteMessageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMessageResponse, Operations.DeleteMessageError&gt;</code>, with `result.value` of type <code>[DeleteMessageResponse](src/models/delete-message-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePlaybackRestrictionPolicy(request?: Operations.DeletePlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeletePlaybackRestrictionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified playback restriction policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deletePlaybackRestrictionPolicy();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePlaybackRestrictionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deletePlaybackRestrictionPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeletePlaybackRestrictionPolicyRequest](src/models/delete-playback-restriction-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePlaybackRestrictionPolicy(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeletePlaybackRestrictionPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePlaybackRestrictionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeletePlaybackRestrictionPolicyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePublicKey(request?: Operations.DeletePublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeletePublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified public key used to sign stage participant tokens. This invalidates future participant tokens generated using the key pair’s private key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deletePublicKey();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deletePublicKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeletePublicKeyRequest](src/models/delete-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePublicKey(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeletePublicKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeletePublicKeyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRoom(request?: Operations.DeleteRoomRequestParams, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteRoomError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified room.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteRoom();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteRoomError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteRoom().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteRoomRequest](src/models/delete-room-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteRoom(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteRoomError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteRoom(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteRoomError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStage(request?: Operations.DeleteStageRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shuts down and deletes the specified stage (disconnecting all participants). This operation also removes the stageArn from the associated IngestConfiguration, if there are participants using the IngestConfiguration to publish to the stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteStage();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteStage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteStageRequest](src/models/delete-stage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteStage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteStageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteStageError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStorageConfiguration(request?: Operations.DeleteStorageConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteStorageConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the storage configuration for the specified ARN. If you try to delete a storage configuration that is used by a Composition, you will get an error (409 ConflictException). To avoid this, for all Compositions that reference the storage configuration, first use StopComposition and wait for it to complete, then use DeleteStorageConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteStorageConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteStorageConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteStorageConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteStorageConfigurationRequest](src/models/delete-storage-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteStorageConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteStorageConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteStorageConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteStorageConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disconnectParticipant(request?: Operations.DisconnectParticipantRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisconnectParticipantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disconnects a specified participant from a specified stage. If the participant is publishing using an IngestConfiguration, DisconnectParticipant also updates the stageArn in the IngestConfiguration to be an empty string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disconnectParticipant();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisconnectParticipantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disconnectParticipant().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisconnectParticipantRequest](src/models/disconnect-participant-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disconnectParticipant(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisconnectParticipantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disconnectParticipant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisconnectParticipantError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disconnectUser(request?: Operations.DisconnectUserRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisconnectUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disconnects all connections using a specified user ID from a room. This replicates the DisconnectUser WebSocket operation in the Amazon IVS Chat Messaging API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disconnectUser();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisconnectUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disconnectUser().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisconnectUserRequest](src/models/disconnect-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disconnectUser(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisconnectUserError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disconnectUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisconnectUserError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdConfiguration(request?: Operations.GetAdConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetAdConfigurationResponse, Operations.GetAdConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the ad configuration represented by the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getAdConfiguration();
  // TODO: Handle 'response' of type GetAdConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAdConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getAdConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAdConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetAdConfigurationRequest](src/models/get-ad-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAdConfiguration(request)`

- **OnSuccess**: <code>[GetAdConfigurationResponse](src/models/get-ad-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetAdConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAdConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAdConfigurationResponse, Operations.GetAdConfigurationError&gt;</code>, with `result.value` of type <code>[GetAdConfigurationResponse](src/models/get-ad-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComposition(request?: Operations.GetCompositionRequestParams, options?: RequestOptions): ApiPromise&lt;GetCompositionResponse, Operations.GetCompositionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get information about the specified Composition resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getComposition();
  // TODO: Handle 'response' of type GetCompositionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCompositionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getComposition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCompositionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetCompositionRequest](src/models/get-composition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getComposition(request)`

- **OnSuccess**: <code>[GetCompositionResponse](src/models/get-composition-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCompositionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getComposition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCompositionResponse, Operations.GetCompositionError&gt;</code>, with `result.value` of type <code>[GetCompositionResponse](src/models/get-composition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEncoderConfiguration(request?: Operations.GetEncoderConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetEncoderConfigurationResponse, Operations.GetEncoderConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified EncoderConfiguration resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getEncoderConfiguration();
  // TODO: Handle 'response' of type GetEncoderConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEncoderConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getEncoderConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEncoderConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetEncoderConfigurationRequest](src/models/get-encoder-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEncoderConfiguration(request)`

- **OnSuccess**: <code>[GetEncoderConfigurationResponse](src/models/get-encoder-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetEncoderConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEncoderConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEncoderConfigurationResponse, Operations.GetEncoderConfigurationError&gt;</code>, with `result.value` of type <code>[GetEncoderConfigurationResponse](src/models/get-encoder-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFailoverSlateConfiguration(request?: Operations.GetFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetFailoverSlateConfigurationResponse, Operations.GetFailoverSlateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the failover slate configuration for the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getFailoverSlateConfiguration();
  // TODO: Handle 'response' of type GetFailoverSlateConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetFailoverSlateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getFailoverSlateConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFailoverSlateConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetFailoverSlateConfigurationRequest](src/models/get-failover-slate-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getFailoverSlateConfiguration(request)`

- **OnSuccess**: <code>[GetFailoverSlateConfigurationResponse](src/models/get-failover-slate-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetFailoverSlateConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getFailoverSlateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFailoverSlateConfigurationResponse, Operations.GetFailoverSlateConfigurationError&gt;</code>, with `result.value` of type <code>[GetFailoverSlateConfigurationResponse](src/models/get-failover-slate-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIngestConfiguration(request?: Operations.GetIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetIngestConfigurationResponse, Operations.GetIngestConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified IngestConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getIngestConfiguration();
  // TODO: Handle 'response' of type GetIngestConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetIngestConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getIngestConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIngestConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetIngestConfigurationRequest](src/models/get-ingest-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getIngestConfiguration(request)`

- **OnSuccess**: <code>[GetIngestConfigurationResponse](src/models/get-ingest-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetIngestConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getIngestConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIngestConfigurationResponse, Operations.GetIngestConfigurationError&gt;</code>, with `result.value` of type <code>[GetIngestConfigurationResponse](src/models/get-ingest-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoggingConfiguration(request?: Operations.GetLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetLoggingConfigurationResponse, Operations.GetLoggingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the specified logging configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getLoggingConfiguration();
  // TODO: Handle 'response' of type GetLoggingConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLoggingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getLoggingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLoggingConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetLoggingConfigurationRequest](src/models/get-logging-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLoggingConfiguration(request)`

- **OnSuccess**: <code>[GetLoggingConfigurationResponse](src/models/get-logging-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetLoggingConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLoggingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLoggingConfigurationResponse, Operations.GetLoggingConfigurationError&gt;</code>, with `result.value` of type <code>[GetLoggingConfigurationResponse](src/models/get-logging-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getParticipant(request?: Operations.GetParticipantRequestParams, options?: RequestOptions): ApiPromise&lt;GetParticipantResponse, Operations.GetParticipantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified participant token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getParticipant();
  // TODO: Handle 'response' of type GetParticipantResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetParticipantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getParticipant().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetParticipantResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetParticipantRequest](src/models/get-participant-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getParticipant(request)`

- **OnSuccess**: <code>[GetParticipantResponse](src/models/get-participant-response.ts)</code>
- **OnError**: throws <code>[Operations.GetParticipantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getParticipant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetParticipantResponse, Operations.GetParticipantError&gt;</code>, with `result.value` of type <code>[GetParticipantResponse](src/models/get-participant-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPlaybackRestrictionPolicy(request?: Operations.GetPlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;GetPlaybackRestrictionPolicyResponse, Operations.GetPlaybackRestrictionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the specified playback restriction policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPlaybackRestrictionPolicy();
  // TODO: Handle 'response' of type GetPlaybackRestrictionPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPlaybackRestrictionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getPlaybackRestrictionPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPlaybackRestrictionPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetPlaybackRestrictionPolicyRequest](src/models/get-playback-restriction-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPlaybackRestrictionPolicy(request)`

- **OnSuccess**: <code>[GetPlaybackRestrictionPolicyResponse](src/models/get-playback-restriction-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.GetPlaybackRestrictionPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPlaybackRestrictionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPlaybackRestrictionPolicyResponse, Operations.GetPlaybackRestrictionPolicyError&gt;</code>, with `result.value` of type <code>[GetPlaybackRestrictionPolicyResponse](src/models/get-playback-restriction-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPublicKey(request?: Operations.GetPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;GetPublicKeyResponse, Operations.GetPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information for the specified public key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPublicKey();
  // TODO: Handle 'response' of type GetPublicKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getPublicKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPublicKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetPublicKeyRequest](src/models/get-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPublicKey(request)`

- **OnSuccess**: <code>[GetPublicKeyResponse](src/models/get-public-key-response.ts)</code>
- **OnError**: throws <code>[Operations.GetPublicKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPublicKeyResponse, Operations.GetPublicKeyError&gt;</code>, with `result.value` of type <code>[GetPublicKeyResponse](src/models/get-public-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoom(request?: Operations.GetRoomRequestParams, options?: RequestOptions): ApiPromise&lt;GetRoomResponse, Operations.GetRoomError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the specified room.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRoom();
  // TODO: Handle 'response' of type GetRoomResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRoomError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getRoom().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRoomResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetRoomRequest](src/models/get-room-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRoom(request)`

- **OnSuccess**: <code>[GetRoomResponse](src/models/get-room-response.ts)</code>
- **OnError**: throws <code>[Operations.GetRoomError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRoom(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRoomResponse, Operations.GetRoomError&gt;</code>, with `result.value` of type <code>[GetRoomResponse](src/models/get-room-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStage(request?: Operations.GetStageRequestParams, options?: RequestOptions): ApiPromise&lt;GetStageResponse, Operations.GetStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information for the specified stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getStage();
  // TODO: Handle 'response' of type GetStageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getStage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetStageRequest](src/models/get-stage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getStage(request)`

- **OnSuccess**: <code>[GetStageResponse](src/models/get-stage-response.ts)</code>
- **OnError**: throws <code>[Operations.GetStageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStageResponse, Operations.GetStageError&gt;</code>, with `result.value` of type <code>[GetStageResponse](src/models/get-stage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStageSession(request?: Operations.GetStageSessionRequestParams, options?: RequestOptions): ApiPromise&lt;GetStageSessionResponse, Operations.GetStageSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information for the specified stage session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getStageSession();
  // TODO: Handle 'response' of type GetStageSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetStageSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getStageSession().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStageSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetStageSessionRequest](src/models/get-stage-session-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getStageSession(request)`

- **OnSuccess**: <code>[GetStageSessionResponse](src/models/get-stage-session-response.ts)</code>
- **OnError**: throws <code>[Operations.GetStageSessionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getStageSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStageSessionResponse, Operations.GetStageSessionError&gt;</code>, with `result.value` of type <code>[GetStageSessionResponse](src/models/get-stage-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStorageConfiguration(request?: Operations.GetStorageConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;GetStorageConfigurationResponse, Operations.GetStorageConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the storage configuration for the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getStorageConfiguration();
  // TODO: Handle 'response' of type GetStorageConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetStorageConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getStorageConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStorageConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetStorageConfigurationRequest](src/models/get-storage-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getStorageConfiguration(request)`

- **OnSuccess**: <code>[GetStorageConfigurationResponse](src/models/get-storage-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetStorageConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getStorageConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStorageConfigurationResponse, Operations.GetStorageConfigurationError&gt;</code>, with `result.value` of type <code>[GetStorageConfigurationResponse](src/models/get-storage-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importPublicKey(request?: Operations.ImportPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;ImportPublicKeyResponse, Operations.ImportPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Import a public key to be used for signing stage participant tokens.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.importPublicKey();
  // TODO: Handle 'response' of type ImportPublicKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ImportPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.importPublicKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ImportPublicKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ImportPublicKeyRequest](src/models/import-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.importPublicKey(request)`

- **OnSuccess**: <code>[ImportPublicKeyResponse](src/models/import-public-key-response.ts)</code>
- **OnError**: throws <code>[Operations.ImportPublicKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.importPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ImportPublicKeyResponse, Operations.ImportPublicKeyError&gt;</code>, with `result.value` of type <code>[ImportPublicKeyResponse](src/models/import-public-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>insertAdBreak(request?: Operations.InsertAdBreakRequestParams, options?: RequestOptions): ApiPromise&lt;InsertAdBreakResponse, Operations.InsertAdBreakError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Inserts an ad marker in the playlist for the specified channel and duration using the ad configuration associated with the channel. Note: AWS Elemental MediaTailor (EMT), the service that handles ad requests, provides CloudWatch metrics to help you monitor the success or failure of each InsertAdBreak operation. See Monitoring AWS Elemental MediaTailor with Amazon CloudWatch metrics in the AWS Elemental MediaTailor User Guide for details on available metrics.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.insertAdBreak();
  // TODO: Handle 'response' of type InsertAdBreakResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.InsertAdBreakError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.insertAdBreak().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InsertAdBreakResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InsertAdBreakRequest](src/models/insert-ad-break-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.insertAdBreak(request)`

- **OnSuccess**: <code>[InsertAdBreakResponse](src/models/insert-ad-break-response.ts)</code>
- **OnError**: throws <code>[Operations.InsertAdBreakError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.insertAdBreak(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InsertAdBreakResponse, Operations.InsertAdBreakError&gt;</code>, with `result.value` of type <code>[InsertAdBreakResponse](src/models/insert-ad-break-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAdConfigurations(request?: Operations.ListAdConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListAdConfigurationsResponse, Operations.ListAdConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all ad configurations in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAdConfigurations();
  // TODO: Handle 'response' of type ListAdConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAdConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAdConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAdConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListAdConfigurationsRequest](src/models/list-ad-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAdConfigurations(request)`

- **OnSuccess**: <code>[ListAdConfigurationsResponse](src/models/list-ad-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAdConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAdConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAdConfigurationsResponse, Operations.ListAdConfigurationsError&gt;</code>, with `result.value` of type <code>[ListAdConfigurationsResponse](src/models/list-ad-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCompositions(request?: Operations.ListCompositionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListCompositionsResponse, Operations.ListCompositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all Compositions in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCompositions();
  // TODO: Handle 'response' of type ListCompositionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCompositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listCompositions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCompositionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListCompositionsRequest](src/models/list-compositions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCompositions(request)`

- **OnSuccess**: <code>[ListCompositionsResponse](src/models/list-compositions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCompositionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCompositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCompositionsResponse, Operations.ListCompositionsError&gt;</code>, with `result.value` of type <code>[ListCompositionsResponse](src/models/list-compositions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEncoderConfigurations(request?: Operations.ListEncoderConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListEncoderConfigurationsResponse, Operations.ListEncoderConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all EncoderConfigurations in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listEncoderConfigurations();
  // TODO: Handle 'response' of type ListEncoderConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEncoderConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listEncoderConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEncoderConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListEncoderConfigurationsRequest](src/models/list-encoder-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEncoderConfigurations(request)`

- **OnSuccess**: <code>[ListEncoderConfigurationsResponse](src/models/list-encoder-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListEncoderConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEncoderConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEncoderConfigurationsResponse, Operations.ListEncoderConfigurationsError&gt;</code>, with `result.value` of type <code>[ListEncoderConfigurationsResponse](src/models/list-encoder-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFailoverSlateConfigurations(request?: Operations.ListFailoverSlateConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListFailoverSlateConfigurationsResponse, Operations.ListFailoverSlateConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all failover slate configurations in your account, in the Amazon Web Services region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listFailoverSlateConfigurations();
  // TODO: Handle 'response' of type ListFailoverSlateConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFailoverSlateConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listFailoverSlateConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFailoverSlateConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListFailoverSlateConfigurationsRequest](src/models/list-failover-slate-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFailoverSlateConfigurations(request)`

- **OnSuccess**: <code>[ListFailoverSlateConfigurationsResponse](src/models/list-failover-slate-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListFailoverSlateConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFailoverSlateConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFailoverSlateConfigurationsResponse, Operations.ListFailoverSlateConfigurationsError&gt;</code>, with `result.value` of type <code>[ListFailoverSlateConfigurationsResponse](src/models/list-failover-slate-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIngestConfigurations(request?: Operations.ListIngestConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListIngestConfigurationsResponse, Operations.ListIngestConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all IngestConfigurations in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listIngestConfigurations();
  // TODO: Handle 'response' of type ListIngestConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListIngestConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listIngestConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIngestConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListIngestConfigurationsRequest](src/models/list-ingest-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listIngestConfigurations(request)`

- **OnSuccess**: <code>[ListIngestConfigurationsResponse](src/models/list-ingest-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListIngestConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listIngestConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIngestConfigurationsResponse, Operations.ListIngestConfigurationsError&gt;</code>, with `result.value` of type <code>[ListIngestConfigurationsResponse](src/models/list-ingest-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLoggingConfigurations(request?: Operations.ListLoggingConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListLoggingConfigurationsResponse, Operations.ListLoggingConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all your logging configurations in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listLoggingConfigurations();
  // TODO: Handle 'response' of type ListLoggingConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLoggingConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listLoggingConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLoggingConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLoggingConfigurationsRequest](src/models/list-logging-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLoggingConfigurations(request)`

- **OnSuccess**: <code>[ListLoggingConfigurationsResponse](src/models/list-logging-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListLoggingConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLoggingConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLoggingConfigurationsResponse, Operations.ListLoggingConfigurationsError&gt;</code>, with `result.value` of type <code>[ListLoggingConfigurationsResponse](src/models/list-logging-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listParticipantEvents(request?: Operations.ListParticipantEventsRequestParams, options?: RequestOptions): ApiPromise&lt;ListParticipantEventsResponse, Operations.ListParticipantEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists events for a specified participant that occurred during a specified stage session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listParticipantEvents();
  // TODO: Handle 'response' of type ListParticipantEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListParticipantEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listParticipantEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListParticipantEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListParticipantEventsRequest](src/models/list-participant-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listParticipantEvents(request)`

- **OnSuccess**: <code>[ListParticipantEventsResponse](src/models/list-participant-events-response.ts)</code>
- **OnError**: throws <code>[Operations.ListParticipantEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listParticipantEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListParticipantEventsResponse, Operations.ListParticipantEventsError&gt;</code>, with `result.value` of type <code>[ListParticipantEventsResponse](src/models/list-participant-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listParticipantReplicas(request?: Operations.ListParticipantReplicasRequestParams, options?: RequestOptions): ApiPromise&lt;ListParticipantReplicasResponse, Operations.ListParticipantReplicasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the replicas for a participant from a source stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listParticipantReplicas();
  // TODO: Handle 'response' of type ListParticipantReplicasResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListParticipantReplicasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listParticipantReplicas().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListParticipantReplicasResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListParticipantReplicasRequest](src/models/list-participant-replicas-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listParticipantReplicas(request)`

- **OnSuccess**: <code>[ListParticipantReplicasResponse](src/models/list-participant-replicas-response.ts)</code>
- **OnError**: throws <code>[Operations.ListParticipantReplicasError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listParticipantReplicas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListParticipantReplicasResponse, Operations.ListParticipantReplicasError&gt;</code>, with `result.value` of type <code>[ListParticipantReplicasResponse](src/models/list-participant-replicas-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listParticipants(request?: Operations.ListParticipantsRequestParams, options?: RequestOptions): ApiPromise&lt;ListParticipantsResponse, Operations.ListParticipantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all participants in a specified stage session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listParticipants();
  // TODO: Handle 'response' of type ListParticipantsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListParticipantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listParticipants().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListParticipantsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListParticipantsRequest](src/models/list-participants-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listParticipants(request)`

- **OnSuccess**: <code>[ListParticipantsResponse](src/models/list-participants-response.ts)</code>
- **OnError**: throws <code>[Operations.ListParticipantsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listParticipants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListParticipantsResponse, Operations.ListParticipantsError&gt;</code>, with `result.value` of type <code>[ListParticipantsResponse](src/models/list-participants-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPlaybackRestrictionPolicies(request?: Operations.ListPlaybackRestrictionPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;ListPlaybackRestrictionPoliciesResponse, Operations.ListPlaybackRestrictionPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about playback restriction policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPlaybackRestrictionPolicies();
  // TODO: Handle 'response' of type ListPlaybackRestrictionPoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPlaybackRestrictionPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPlaybackRestrictionPolicies().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPlaybackRestrictionPoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPlaybackRestrictionPoliciesRequest](src/models/list-playback-restriction-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPlaybackRestrictionPolicies(request)`

- **OnSuccess**: <code>[ListPlaybackRestrictionPoliciesResponse](src/models/list-playback-restriction-policies-response.ts)</code>
- **OnError**: throws <code>[Operations.ListPlaybackRestrictionPoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPlaybackRestrictionPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPlaybackRestrictionPoliciesResponse, Operations.ListPlaybackRestrictionPoliciesError&gt;</code>, with `result.value` of type <code>[ListPlaybackRestrictionPoliciesResponse](src/models/list-playback-restriction-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPublicKeys(request?: Operations.ListPublicKeysRequestParams, options?: RequestOptions): ApiPromise&lt;ListPublicKeysResponse, Operations.ListPublicKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all public keys in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPublicKeys();
  // TODO: Handle 'response' of type ListPublicKeysResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPublicKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPublicKeys().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPublicKeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPublicKeysRequest](src/models/list-public-keys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPublicKeys(request)`

- **OnSuccess**: <code>[ListPublicKeysResponse](src/models/list-public-keys-response.ts)</code>
- **OnError**: throws <code>[Operations.ListPublicKeysError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPublicKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPublicKeysResponse, Operations.ListPublicKeysError&gt;</code>, with `result.value` of type <code>[ListPublicKeysResponse](src/models/list-public-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRooms(request?: Operations.ListRoomsRequestParams, options?: RequestOptions): ApiPromise&lt;ListRoomsResponse, Operations.ListRoomsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all your rooms in the AWS region where the API request is processed. Results are sorted in descending order of updateTime.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listRooms();
  // TODO: Handle 'response' of type ListRoomsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRoomsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listRooms().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRoomsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListRoomsRequest](src/models/list-rooms-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRooms(request)`

- **OnSuccess**: <code>[ListRoomsResponse](src/models/list-rooms-response.ts)</code>
- **OnError**: throws <code>[Operations.ListRoomsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRooms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRoomsResponse, Operations.ListRoomsError&gt;</code>, with `result.value` of type <code>[ListRoomsResponse](src/models/list-rooms-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStageSessions(request?: Operations.ListStageSessionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListStageSessionsResponse, Operations.ListStageSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all sessions for a specified stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listStageSessions();
  // TODO: Handle 'response' of type ListStageSessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStageSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listStageSessions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStageSessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListStageSessionsRequest](src/models/list-stage-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStageSessions(request)`

- **OnSuccess**: <code>[ListStageSessionsResponse](src/models/list-stage-sessions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListStageSessionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStageSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStageSessionsResponse, Operations.ListStageSessionsError&gt;</code>, with `result.value` of type <code>[ListStageSessionsResponse](src/models/list-stage-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStages(request?: Operations.ListStagesRequestParams, options?: RequestOptions): ApiPromise&lt;ListStagesResponse, Operations.ListStagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all stages in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listStages();
  // TODO: Handle 'response' of type ListStagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listStages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListStagesRequest](src/models/list-stages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStages(request)`

- **OnSuccess**: <code>[ListStagesResponse](src/models/list-stages-response.ts)</code>
- **OnError**: throws <code>[Operations.ListStagesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStagesResponse, Operations.ListStagesError&gt;</code>, with `result.value` of type <code>[ListStagesResponse](src/models/list-stages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStorageConfigurations(request?: Operations.ListStorageConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListStorageConfigurationsResponse, Operations.ListStorageConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets summary information about all storage configurations in your account, in the AWS region where the API request is processed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listStorageConfigurations();
  // TODO: Handle 'response' of type ListStorageConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStorageConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listStorageConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStorageConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListStorageConfigurationsRequest](src/models/list-storage-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStorageConfigurations(request)`

- **OnSuccess**: <code>[ListStorageConfigurationsResponse](src/models/list-storage-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListStorageConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStorageConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStorageConfigurationsResponse, Operations.ListStorageConfigurationsError&gt;</code>, with `result.value` of type <code>[ListStorageConfigurationsResponse](src/models/list-storage-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeConnectionToken(request?: Operations.RevokeConnectionTokenRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.RevokeConnectionTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes the specified connection token so that it can no longer connect to a stage. This operation disconnects any participant currently connected with the revoked token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.revokeConnectionToken();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.RevokeConnectionTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.revokeConnectionToken().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RevokeConnectionTokenRequest](src/models/revoke-connection-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.revokeConnectionToken(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.RevokeConnectionTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.revokeConnectionToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.RevokeConnectionTokenError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendEvent(request?: Operations.SendEventRequestParams, options?: RequestOptions): ApiPromise&lt;SendEventResponse, Operations.SendEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an event to a room. Use this within your application’s business logic to send events to clients of a room; e.g., to notify clients to change the way the chat UI is rendered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.sendEvent();
  // TODO: Handle 'response' of type SendEventResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.sendEvent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SendEventResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SendEventRequest](src/models/send-event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendEvent(request)`

- **OnSuccess**: <code>[SendEventResponse](src/models/send-event-response.ts)</code>
- **OnError**: throws <code>[Operations.SendEventError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SendEventResponse, Operations.SendEventError&gt;</code>, with `result.value` of type <code>[SendEventResponse](src/models/send-event-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startComposition(request?: Operations.StartCompositionRequestParams, options?: RequestOptions): ApiPromise&lt;StartCompositionResponse, Operations.StartCompositionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a Composition from a stage based on the configuration provided in the request. A Composition is an ephemeral resource that exists after this operation returns successfully. Composition stops and the resource is deleted: When StopComposition is called. After a 1-minute timeout, when all participants are disconnected from the stage. After a 1-minute timeout, if there are no participants in the stage when StartComposition is called. When broadcasting to the IVS channel fails and all retries are exhausted. When broadcasting is disconnected and all attempts to reconnect are exhausted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startComposition();
  // TODO: Handle 'response' of type StartCompositionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartCompositionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startComposition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartCompositionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartCompositionRequest](src/models/start-composition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startComposition(request)`

- **OnSuccess**: <code>[StartCompositionResponse](src/models/start-composition-response.ts)</code>
- **OnError**: throws <code>[Operations.StartCompositionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startComposition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartCompositionResponse, Operations.StartCompositionError&gt;</code>, with `result.value` of type <code>[StartCompositionResponse](src/models/start-composition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startParticipantReplication(request?: Operations.StartParticipantReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;StartParticipantReplicationResponse, Operations.StartParticipantReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts replicating a publishing participant from a source stage to a destination stage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startParticipantReplication();
  // TODO: Handle 'response' of type StartParticipantReplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartParticipantReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startParticipantReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartParticipantReplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartParticipantReplicationRequest](src/models/start-participant-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startParticipantReplication(request)`

- **OnSuccess**: <code>[StartParticipantReplicationResponse](src/models/start-participant-replication-response.ts)</code>
- **OnError**: throws <code>[Operations.StartParticipantReplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startParticipantReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartParticipantReplicationResponse, Operations.StartParticipantReplicationError&gt;</code>, with `result.value` of type <code>[StartParticipantReplicationResponse](src/models/start-participant-replication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopComposition(request?: Operations.StopCompositionRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StopCompositionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops and deletes a Composition resource. Any broadcast from the Composition resource is stopped.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopComposition();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopCompositionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.stopComposition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StopCompositionRequest](src/models/stop-composition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopComposition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StopCompositionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopComposition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StopCompositionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopParticipantReplication(request?: Operations.StopParticipantReplicationRequestParams, options?: RequestOptions): ApiPromise&lt;StopParticipantReplicationResponse, Operations.StopParticipantReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a replicated participant session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopParticipantReplication();
  // TODO: Handle 'response' of type StopParticipantReplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopParticipantReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.stopParticipantReplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopParticipantReplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StopParticipantReplicationRequest](src/models/stop-participant-replication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopParticipantReplication(request)`

- **OnSuccess**: <code>[StopParticipantReplicationResponse](src/models/stop-participant-replication-response.ts)</code>
- **OnError**: throws <code>[Operations.StopParticipantReplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopParticipantReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopParticipantReplicationResponse, Operations.StopParticipantReplicationError&gt;</code>, with `result.value` of type <code>[StopParticipantReplicationResponse](src/models/stop-participant-replication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAdConfiguration(request?: Operations.UpdateAdConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateAdConfigurationResponse, Operations.UpdateAdConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified ad configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateAdConfiguration();
  // TODO: Handle 'response' of type UpdateAdConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAdConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateAdConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAdConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateAdConfigurationRequest](src/models/update-ad-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAdConfiguration(request)`

- **OnSuccess**: <code>[UpdateAdConfigurationResponse](src/models/update-ad-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateAdConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAdConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAdConfigurationResponse, Operations.UpdateAdConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateAdConfigurationResponse](src/models/update-ad-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFailoverSlateConfiguration(request?: Operations.UpdateFailoverSlateConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateFailoverSlateConfigurationResponse, Operations.UpdateFailoverSlateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified failover slate configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateFailoverSlateConfiguration();
  // TODO: Handle 'response' of type UpdateFailoverSlateConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateFailoverSlateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateFailoverSlateConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFailoverSlateConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateFailoverSlateConfigurationRequest](src/models/update-failover-slate-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateFailoverSlateConfiguration(request)`

- **OnSuccess**: <code>[UpdateFailoverSlateConfigurationResponse](src/models/update-failover-slate-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateFailoverSlateConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateFailoverSlateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFailoverSlateConfigurationResponse, Operations.UpdateFailoverSlateConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateFailoverSlateConfigurationResponse](src/models/update-failover-slate-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIngestConfiguration(request?: Operations.UpdateIngestConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateIngestConfigurationResponse, Operations.UpdateIngestConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified IngestConfiguration. Only the stage ARN attached to the IngestConfiguration can be updated. An IngestConfiguration that is active cannot be updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateIngestConfiguration();
  // TODO: Handle 'response' of type UpdateIngestConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateIngestConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateIngestConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIngestConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateIngestConfigurationRequest](src/models/update-ingest-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateIngestConfiguration(request)`

- **OnSuccess**: <code>[UpdateIngestConfigurationResponse](src/models/update-ingest-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateIngestConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateIngestConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIngestConfigurationResponse, Operations.UpdateIngestConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateIngestConfigurationResponse](src/models/update-ingest-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLoggingConfiguration(request?: Operations.UpdateLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateLoggingConfigurationResponse, Operations.UpdateLoggingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified logging configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateLoggingConfiguration();
  // TODO: Handle 'response' of type UpdateLoggingConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateLoggingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateLoggingConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateLoggingConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateLoggingConfigurationRequest](src/models/update-logging-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateLoggingConfiguration(request)`

- **OnSuccess**: <code>[UpdateLoggingConfigurationResponse](src/models/update-logging-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateLoggingConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateLoggingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateLoggingConfigurationResponse, Operations.UpdateLoggingConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateLoggingConfigurationResponse](src/models/update-logging-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePlaybackRestrictionPolicy(request?: Operations.UpdatePlaybackRestrictionPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;UpdatePlaybackRestrictionPolicyResponse, Operations.UpdatePlaybackRestrictionPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified playback restriction policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updatePlaybackRestrictionPolicy();
  // TODO: Handle 'response' of type UpdatePlaybackRestrictionPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePlaybackRestrictionPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updatePlaybackRestrictionPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePlaybackRestrictionPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdatePlaybackRestrictionPolicyRequest](src/models/update-playback-restriction-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePlaybackRestrictionPolicy(request)`

- **OnSuccess**: <code>[UpdatePlaybackRestrictionPolicyResponse](src/models/update-playback-restriction-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdatePlaybackRestrictionPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePlaybackRestrictionPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePlaybackRestrictionPolicyResponse, Operations.UpdatePlaybackRestrictionPolicyError&gt;</code>, with `result.value` of type <code>[UpdatePlaybackRestrictionPolicyResponse](src/models/update-playback-restriction-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRoom(request?: Operations.UpdateRoomRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateRoomResponse, Operations.UpdateRoomError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a room’s configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateRoom();
  // TODO: Handle 'response' of type UpdateRoomResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRoomError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateRoom().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRoomResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateRoomRequest](src/models/update-room-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRoom(request)`

- **OnSuccess**: <code>[UpdateRoomResponse](src/models/update-room-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateRoomError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRoom(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRoomResponse, Operations.UpdateRoomError&gt;</code>, with `result.value` of type <code>[UpdateRoomResponse](src/models/update-room-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStage(request?: Operations.UpdateStageRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateStageResponse, Operations.UpdateStageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a stage’s configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateStage();
  // TODO: Handle 'response' of type UpdateStageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateStageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateStage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateStageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateStageRequest](src/models/update-stage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateStage(request)`

- **OnSuccess**: <code>[UpdateStageResponse](src/models/update-stage-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateStageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateStage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateStageResponse, Operations.UpdateStageError&gt;</code>, with `result.value` of type <code>[UpdateStageResponse](src/models/update-stage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Putmetadata

> Source: [Putmetadata](src/resources/putmetadata.ts)

<details>
<summary><code>putMetadata(request?: Putmetadata.PutMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;string, Putmetadata.PutMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Inserts metadata into the active stream of the specified channel. At most 5 requests per second per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests per second per account are allowed. Also see Embedding Metadata within a Video Stream in the Amazon IVS User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.putmetadata.putMetadata();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Putmetadata.PutMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.putmetadata.putMetadata().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutMetadataRequest](src/models/put-metadata-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.putmetadata.putMetadata(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Putmetadata.PutMetadataError](src/resources/putmetadata.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.putmetadata.putMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Putmetadata.PutMetadataError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Startviewersessionrevocation

> Source: [Startviewersessionrevocation](src/resources/startviewersessionrevocation.ts)

<details>
<summary><code>startViewerSessionRevocation(request?: Startviewersessionrevocation.StartViewerSessionRevocationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Startviewersessionrevocation.StartViewerSessionRevocationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the process of revoking the viewer session associated with a specified channel ARN and viewer ID. Optionally, you can provide a version to revoke viewer sessions less than and including that version. For instructions on associating a viewer ID with a viewer session, see Setting Up Private Channels.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.startviewersessionrevocation.startViewerSessionRevocation();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Startviewersessionrevocation.StartViewerSessionRevocationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.startviewersessionrevocation.startViewerSessionRevocation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartViewerSessionRevocationRequest](src/models/start-viewer-session-revocation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.startviewersessionrevocation.startViewerSessionRevocation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Startviewersessionrevocation.StartViewerSessionRevocationError](src/resources/startviewersessionrevocation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.startviewersessionrevocation.startViewerSessionRevocation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Startviewersessionrevocation.StartViewerSessionRevocationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Stopstream

> Source: [Stopstream](src/resources/stopstream.ts)

<details>
<summary><code>stopStream(request?: Stopstream.StopStreamRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Stopstream.StopStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction with DeleteStreamKey to prevent further streaming to a channel. Many streaming client-software libraries automatically reconnect a dropped RTMPS session, so to stop the stream permanently, you may want to first revoke the streamKey attached to the channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.stopstream.stopStream();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Stopstream.StopStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stopstream.stopStream().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StopStreamRequest](src/models/stop-stream-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stopstream.stopStream(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Stopstream.StopStreamError](src/resources/stopstream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stopstream.stopStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Stopstream.StopStreamError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about Amazon Web Services tags for the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to be retrieved. The ARN must be URL-encoded. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates tags for the Amazon Web Services resource with the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of the resource for which tags are to be added or updated. The ARN must be URL-encoded. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from the resource with the specified ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of the resource for which tags are to be removed. The ARN must be URL-encoded. |
| <code>tagKeys</code> | <code>string[]</code> | Array of tag keys (strings) for the tags to be removed. See Best practices and strategies in Tagging Amazon Web Services Resources and Tag Editor for details, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Updatechannel

> Source: [Updatechannel](src/resources/updatechannel.ts)

<details>
<summary><code>updateChannel(request?: Updatechannel.UpdateChannelRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateChannelResponse, Updatechannel.UpdateChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a channel's configuration. Live channels cannot be updated. You must stop the ongoing stream, update the channel, and restart the stream for the changes to take effect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updatechannel.updateChannel();
  // TODO: Handle 'response' of type UpdateChannelResponse
} catch (err) {
  // TODO: Handle 'err' of type Updatechannel.UpdateChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updatechannel.updateChannel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateChannelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateChannelRequest](src/models/update-channel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updatechannel.updateChannel(request)`

- **OnSuccess**: <code>[UpdateChannelResponse](src/models/update-channel-response.ts)</code>
- **OnError**: throws <code>[Updatechannel.UpdateChannelError](src/resources/updatechannel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updatechannel.updateChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateChannelResponse, Updatechannel.UpdateChannelError&gt;</code>, with `result.value` of type <code>[UpdateChannelResponse](src/models/update-channel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInteractiveVideoServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

