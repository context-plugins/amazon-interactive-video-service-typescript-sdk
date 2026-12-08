export { AmazonInteractiveVideoServiceClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Batchgetchannel } from "./resources/batchgetchannel.js";
export { Batchgetstreamkey } from "./resources/batchgetstreamkey.js";
export { Batchstartviewersessionrevocation } from "./resources/batchstartviewersessionrevocation.js";
export { Createchannel } from "./resources/createchannel.js";
export { Createrecordingconfiguration } from "./resources/createrecordingconfiguration.js";
export { Createstreamkey } from "./resources/createstreamkey.js";
export { Deletechannel } from "./resources/deletechannel.js";
export { Deleteplaybackkeypair } from "./resources/deleteplaybackkeypair.js";
export { Deleterecordingconfiguration } from "./resources/deleterecordingconfiguration.js";
export { Deletestreamkey } from "./resources/deletestreamkey.js";
export { Getchannel } from "./resources/getchannel.js";
export { Getplaybackkeypair } from "./resources/getplaybackkeypair.js";
export { Getrecordingconfiguration } from "./resources/getrecordingconfiguration.js";
export { Getstream } from "./resources/getstream.js";
export { Getstreamkey } from "./resources/getstreamkey.js";
export { Getstreamsession } from "./resources/getstreamsession.js";
export { Importplaybackkeypair } from "./resources/importplaybackkeypair.js";
export { Listchannels } from "./resources/listchannels.js";
export { Listplaybackkeypairs } from "./resources/listplaybackkeypairs.js";
export { Listrecordingconfigurations } from "./resources/listrecordingconfigurations.js";
export { Liststreamkeys } from "./resources/liststreamkeys.js";
export { Liststreams } from "./resources/liststreams.js";
export { Liststreamsessions } from "./resources/liststreamsessions.js";
export { Operations } from "./resources/operations.js";
export { Putmetadata } from "./resources/putmetadata.js";
export { Startviewersessionrevocation } from "./resources/startviewersessionrevocation.js";
export { Stopstream } from "./resources/stopstream.js";
export { Tags } from "./resources/tags.js";
export { Updatechannel } from "./resources/updatechannel.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { adConfigurationSchema, type AdConfiguration } from "./models/ad-configuration.js";
export {
  adConfigurationSummarySchema,
  type AdConfigurationSummary,
} from "./models/ad-configuration-summary.js";
export { audioConfigurationSchema, type AudioConfiguration } from "./models/audio-configuration.js";
export {
  autoParticipantRecordingConfigurationSchema,
  type AutoParticipantRecordingConfiguration,
} from "./models/auto-participant-recording-configuration.js";
export { batchErrorSchema, type BatchError } from "./models/batch-error.js";
export {
  batchGetChannelRequestSchema,
  type BatchGetChannelRequest,
} from "./models/batch-get-channel-request.js";
export {
  batchGetChannelResponseSchema,
  type BatchGetChannelResponse,
} from "./models/batch-get-channel-response.js";
export {
  batchGetStreamKeyRequestSchema,
  type BatchGetStreamKeyRequest,
} from "./models/batch-get-stream-key-request.js";
export {
  batchGetStreamKeyResponseSchema,
  type BatchGetStreamKeyResponse,
} from "./models/batch-get-stream-key-response.js";
export {
  batchStartViewerSessionRevocationRequestSchema,
  type BatchStartViewerSessionRevocationRequest,
} from "./models/batch-start-viewer-session-revocation-request.js";
export {
  batchStartViewerSessionRevocationErrorSchema,
  type BatchStartViewerSessionRevocationError,
} from "./models/batch-start-viewer-session-revocation-error.js";
export {
  batchStartViewerSessionRevocationResponseSchema,
  type BatchStartViewerSessionRevocationResponse,
} from "./models/batch-start-viewer-session-revocation-response.js";
export {
  batchStartViewerSessionRevocationViewerSessionSchema,
  type BatchStartViewerSessionRevocationViewerSession,
} from "./models/batch-start-viewer-session-revocation-viewer-session.js";
export { channelSchema, type Channel } from "./models/channel.js";
export {
  channelDestinationConfigurationSchema,
  type ChannelDestinationConfiguration,
} from "./models/channel-destination-configuration.js";
export {
  channelNotBroadcastingSchema,
  type ChannelNotBroadcasting,
} from "./models/channel-not-broadcasting.js";
export {
  channelNotBroadcastingErrorSchema,
  type ChannelNotBroadcastingError,
} from "./models/channel-not-broadcasting-error.js";
export { channelSummarySchema, type ChannelSummary } from "./models/channel-summary.js";
export {
  cloudWatchLogsDestinationConfigurationSchema,
  type CloudWatchLogsDestinationConfiguration,
} from "./models/cloud-watch-logs-destination-configuration.js";
export { compositionSchema, type Composition } from "./models/composition.js";
export {
  compositionRecordingHlsConfigurationSchema,
  type CompositionRecordingHlsConfiguration,
} from "./models/composition-recording-hls-configuration.js";
export { compositionSummarySchema, type CompositionSummary } from "./models/composition-summary.js";
export {
  compositionThumbnailConfigurationSchema,
  type CompositionThumbnailConfiguration,
} from "./models/composition-thumbnail-configuration.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createAdConfigurationRequestSchema,
  type CreateAdConfigurationRequest,
} from "./models/create-ad-configuration-request.js";
export {
  createAdConfigurationResponseSchema,
  type CreateAdConfigurationResponse,
} from "./models/create-ad-configuration-response.js";
export { createChannelRequestSchema, type CreateChannelRequest } from "./models/create-channel-request.js";
export { createChannelResponseSchema, type CreateChannelResponse } from "./models/create-channel-response.js";
export {
  createChatTokenRequestSchema,
  type CreateChatTokenRequest,
} from "./models/create-chat-token-request.js";
export {
  createChatTokenResponseSchema,
  type CreateChatTokenResponse,
} from "./models/create-chat-token-response.js";
export {
  createEncoderConfigurationRequestSchema,
  type CreateEncoderConfigurationRequest,
} from "./models/create-encoder-configuration-request.js";
export {
  createEncoderConfigurationResponseSchema,
  type CreateEncoderConfigurationResponse,
} from "./models/create-encoder-configuration-response.js";
export {
  createFailoverSlateConfigurationRequestSchema,
  type CreateFailoverSlateConfigurationRequest,
} from "./models/create-failover-slate-configuration-request.js";
export {
  createFailoverSlateConfigurationResponseSchema,
  type CreateFailoverSlateConfigurationResponse,
} from "./models/create-failover-slate-configuration-response.js";
export {
  createIngestConfigurationRequestSchema,
  type CreateIngestConfigurationRequest,
} from "./models/create-ingest-configuration-request.js";
export {
  createIngestConfigurationResponseSchema,
  type CreateIngestConfigurationResponse,
} from "./models/create-ingest-configuration-response.js";
export {
  createLoggingConfigurationRequestSchema,
  type CreateLoggingConfigurationRequest,
} from "./models/create-logging-configuration-request.js";
export {
  createLoggingConfigurationResponseSchema,
  type CreateLoggingConfigurationResponse,
} from "./models/create-logging-configuration-response.js";
export {
  createParticipantTokenRequestSchema,
  type CreateParticipantTokenRequest,
} from "./models/create-participant-token-request.js";
export {
  createParticipantTokenResponseSchema,
  type CreateParticipantTokenResponse,
} from "./models/create-participant-token-response.js";
export {
  createPlaybackRestrictionPolicyRequestSchema,
  type CreatePlaybackRestrictionPolicyRequest,
} from "./models/create-playback-restriction-policy-request.js";
export {
  createPlaybackRestrictionPolicyResponseSchema,
  type CreatePlaybackRestrictionPolicyResponse,
} from "./models/create-playback-restriction-policy-response.js";
export {
  createRecordingConfigurationRequestSchema,
  type CreateRecordingConfigurationRequest,
} from "./models/create-recording-configuration-request.js";
export {
  createRecordingConfigurationResponseSchema,
  type CreateRecordingConfigurationResponse,
} from "./models/create-recording-configuration-response.js";
export { createRoomRequestSchema, type CreateRoomRequest } from "./models/create-room-request.js";
export { createRoomResponseSchema, type CreateRoomResponse } from "./models/create-room-response.js";
export { createStageRequestSchema, type CreateStageRequest } from "./models/create-stage-request.js";
export { createStageResponseSchema, type CreateStageResponse } from "./models/create-stage-response.js";
export {
  createStorageConfigurationRequestSchema,
  type CreateStorageConfigurationRequest,
} from "./models/create-storage-configuration-request.js";
export {
  createStorageConfigurationResponseSchema,
  type CreateStorageConfigurationResponse,
} from "./models/create-storage-configuration-response.js";
export {
  createStreamKeyRequestSchema,
  type CreateStreamKeyRequest,
} from "./models/create-stream-key-request.js";
export {
  createStreamKeyResponseSchema,
  type CreateStreamKeyResponse,
} from "./models/create-stream-key-response.js";
export {
  deleteAdConfigurationRequestSchema,
  type DeleteAdConfigurationRequest,
} from "./models/delete-ad-configuration-request.js";
export { deleteChannelRequestSchema, type DeleteChannelRequest } from "./models/delete-channel-request.js";
export {
  deleteEncoderConfigurationRequestSchema,
  type DeleteEncoderConfigurationRequest,
} from "./models/delete-encoder-configuration-request.js";
export {
  deleteFailoverSlateConfigurationRequestSchema,
  type DeleteFailoverSlateConfigurationRequest,
} from "./models/delete-failover-slate-configuration-request.js";
export {
  deleteIngestConfigurationRequestSchema,
  type DeleteIngestConfigurationRequest,
} from "./models/delete-ingest-configuration-request.js";
export {
  deleteLoggingConfigurationRequestSchema,
  type DeleteLoggingConfigurationRequest,
} from "./models/delete-logging-configuration-request.js";
export { deleteMessageRequestSchema, type DeleteMessageRequest } from "./models/delete-message-request.js";
export { deleteMessageResponseSchema, type DeleteMessageResponse } from "./models/delete-message-response.js";
export {
  deletePlaybackKeyPairRequestSchema,
  type DeletePlaybackKeyPairRequest,
} from "./models/delete-playback-key-pair-request.js";
export {
  deletePlaybackRestrictionPolicyRequestSchema,
  type DeletePlaybackRestrictionPolicyRequest,
} from "./models/delete-playback-restriction-policy-request.js";
export {
  deletePublicKeyRequestSchema,
  type DeletePublicKeyRequest,
} from "./models/delete-public-key-request.js";
export {
  deleteRecordingConfigurationRequestSchema,
  type DeleteRecordingConfigurationRequest,
} from "./models/delete-recording-configuration-request.js";
export { deleteRoomRequestSchema, type DeleteRoomRequest } from "./models/delete-room-request.js";
export { deleteStageRequestSchema, type DeleteStageRequest } from "./models/delete-stage-request.js";
export {
  deleteStorageConfigurationRequestSchema,
  type DeleteStorageConfigurationRequest,
} from "./models/delete-storage-configuration-request.js";
export {
  deleteStreamKeyRequestSchema,
  type DeleteStreamKeyRequest,
} from "./models/delete-stream-key-request.js";
export { destinationSchema, type Destination } from "./models/destination.js";
export {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./models/destination-configuration.js";
export { destinationDetailSchema, type DestinationDetail } from "./models/destination-detail.js";
export { destinationSummarySchema, type DestinationSummary } from "./models/destination-summary.js";
export {
  disconnectParticipantRequestSchema,
  type DisconnectParticipantRequest,
} from "./models/disconnect-participant-request.js";
export { disconnectUserRequestSchema, type DisconnectUserRequest } from "./models/disconnect-user-request.js";
export { encoderConfigurationSchema, type EncoderConfiguration } from "./models/encoder-configuration.js";
export {
  encoderConfigurationSummarySchema,
  type EncoderConfigurationSummary,
} from "./models/encoder-configuration-summary.js";
export { ErrorCode, errorCodeSchema } from "./models/error-code.js";
export { eventSchema, type Event } from "./models/event.js";
export {
  exchangedParticipantTokenSchema,
  type ExchangedParticipantToken,
} from "./models/exchanged-participant-token.js";
export {
  failoverSlateConfigurationSchema,
  type FailoverSlateConfiguration,
} from "./models/failover-slate-configuration.js";
export {
  failoverSlateConfigurationSummarySchema,
  type FailoverSlateConfigurationSummary,
} from "./models/failover-slate-configuration-summary.js";
export {
  firehoseDestinationConfigurationSchema,
  type FirehoseDestinationConfiguration,
} from "./models/firehose-destination-configuration.js";
export {
  getAdConfigurationRequestSchema,
  type GetAdConfigurationRequest,
} from "./models/get-ad-configuration-request.js";
export {
  getAdConfigurationResponseSchema,
  type GetAdConfigurationResponse,
} from "./models/get-ad-configuration-response.js";
export { getChannelRequestSchema, type GetChannelRequest } from "./models/get-channel-request.js";
export { getChannelResponseSchema, type GetChannelResponse } from "./models/get-channel-response.js";
export { getCompositionRequestSchema, type GetCompositionRequest } from "./models/get-composition-request.js";
export {
  getCompositionResponseSchema,
  type GetCompositionResponse,
} from "./models/get-composition-response.js";
export {
  getEncoderConfigurationRequestSchema,
  type GetEncoderConfigurationRequest,
} from "./models/get-encoder-configuration-request.js";
export {
  getEncoderConfigurationResponseSchema,
  type GetEncoderConfigurationResponse,
} from "./models/get-encoder-configuration-response.js";
export {
  getFailoverSlateConfigurationRequestSchema,
  type GetFailoverSlateConfigurationRequest,
} from "./models/get-failover-slate-configuration-request.js";
export {
  getFailoverSlateConfigurationResponseSchema,
  type GetFailoverSlateConfigurationResponse,
} from "./models/get-failover-slate-configuration-response.js";
export {
  getIngestConfigurationRequestSchema,
  type GetIngestConfigurationRequest,
} from "./models/get-ingest-configuration-request.js";
export {
  getIngestConfigurationResponseSchema,
  type GetIngestConfigurationResponse,
} from "./models/get-ingest-configuration-response.js";
export {
  getLoggingConfigurationRequestSchema,
  type GetLoggingConfigurationRequest,
} from "./models/get-logging-configuration-request.js";
export {
  getLoggingConfigurationResponseSchema,
  type GetLoggingConfigurationResponse,
} from "./models/get-logging-configuration-response.js";
export { getParticipantRequestSchema, type GetParticipantRequest } from "./models/get-participant-request.js";
export {
  getParticipantResponseSchema,
  type GetParticipantResponse,
} from "./models/get-participant-response.js";
export {
  getPlaybackKeyPairRequestSchema,
  type GetPlaybackKeyPairRequest,
} from "./models/get-playback-key-pair-request.js";
export {
  getPlaybackKeyPairResponseSchema,
  type GetPlaybackKeyPairResponse,
} from "./models/get-playback-key-pair-response.js";
export {
  getPlaybackRestrictionPolicyRequestSchema,
  type GetPlaybackRestrictionPolicyRequest,
} from "./models/get-playback-restriction-policy-request.js";
export {
  getPlaybackRestrictionPolicyResponseSchema,
  type GetPlaybackRestrictionPolicyResponse,
} from "./models/get-playback-restriction-policy-response.js";
export { getPublicKeyRequestSchema, type GetPublicKeyRequest } from "./models/get-public-key-request.js";
export { getPublicKeyResponseSchema, type GetPublicKeyResponse } from "./models/get-public-key-response.js";
export {
  getRecordingConfigurationRequestSchema,
  type GetRecordingConfigurationRequest,
} from "./models/get-recording-configuration-request.js";
export {
  getRecordingConfigurationResponseSchema,
  type GetRecordingConfigurationResponse,
} from "./models/get-recording-configuration-response.js";
export { getRoomRequestSchema, type GetRoomRequest } from "./models/get-room-request.js";
export { getRoomResponseSchema, type GetRoomResponse } from "./models/get-room-response.js";
export { getStageRequestSchema, type GetStageRequest } from "./models/get-stage-request.js";
export { getStageResponseSchema, type GetStageResponse } from "./models/get-stage-response.js";
export {
  getStageSessionRequestSchema,
  type GetStageSessionRequest,
} from "./models/get-stage-session-request.js";
export {
  getStageSessionResponseSchema,
  type GetStageSessionResponse,
} from "./models/get-stage-session-response.js";
export {
  getStorageConfigurationRequestSchema,
  type GetStorageConfigurationRequest,
} from "./models/get-storage-configuration-request.js";
export {
  getStorageConfigurationResponseSchema,
  type GetStorageConfigurationResponse,
} from "./models/get-storage-configuration-response.js";
export { getStreamRequestSchema, type GetStreamRequest } from "./models/get-stream-request.js";
export { getStreamKeyRequestSchema, type GetStreamKeyRequest } from "./models/get-stream-key-request.js";
export { getStreamKeyResponseSchema, type GetStreamKeyResponse } from "./models/get-stream-key-response.js";
export { getStreamResponseSchema, type GetStreamResponse } from "./models/get-stream-response.js";
export {
  getStreamSessionRequestSchema,
  type GetStreamSessionRequest,
} from "./models/get-stream-session-request.js";
export {
  getStreamSessionResponseSchema,
  type GetStreamSessionResponse,
} from "./models/get-stream-session-response.js";
export { gridConfigurationSchema, type GridConfiguration } from "./models/grid-configuration.js";
export {
  importPlaybackKeyPairRequestSchema,
  type ImportPlaybackKeyPairRequest,
} from "./models/import-playback-key-pair-request.js";
export {
  importPlaybackKeyPairResponseSchema,
  type ImportPlaybackKeyPairResponse,
} from "./models/import-playback-key-pair-response.js";
export {
  importPublicKeyRequestSchema,
  type ImportPublicKeyRequest,
} from "./models/import-public-key-request.js";
export {
  importPublicKeyResponseSchema,
  type ImportPublicKeyResponse,
} from "./models/import-public-key-response.js";
export { ingestConfigurationSchema, type IngestConfiguration } from "./models/ingest-configuration.js";
export {
  ingestConfigurationSummarySchema,
  type IngestConfigurationSummary,
} from "./models/ingest-configuration-summary.js";
export { ingestConfigurationsSchema, type IngestConfigurations } from "./models/ingest-configurations.js";
export { IngestProtocol, ingestProtocolSchema } from "./models/ingest-protocol.js";
export {
  IngestProtocolCreateIngestConfigurationRequest,
  ingestProtocolCreateIngestConfigurationRequestSchema,
} from "./models/ingest-protocol-create-ingest-configuration-request.js";
export { insertAdBreakRequestSchema, type InsertAdBreakRequest } from "./models/insert-ad-break-request.js";
export {
  insertAdBreakResponseSchema,
  type InsertAdBreakResponse,
} from "./models/insert-ad-break-response.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  ivschatAccessDeniedExceptionSchema,
  type IvschatAccessDeniedException,
} from "./models/ivschat-access-denied-exception.js";
export {
  ivschatAccessDeniedExceptionErrorSchema,
  type IvschatAccessDeniedExceptionError,
} from "./models/ivschat-access-denied-exception-error.js";
export {
  ivschatConflictExceptionSchema,
  type IvschatConflictException,
} from "./models/ivschat-conflict-exception.js";
export {
  ivschatConflictExceptionErrorSchema,
  type IvschatConflictExceptionError,
} from "./models/ivschat-conflict-exception-error.js";
export {
  ivschatDestinationConfigurationSchema,
  type IvschatDestinationConfiguration,
} from "./models/ivschat-destination-configuration.js";
export {
  ivschatResourceNotFoundExceptionSchema,
  type IvschatResourceNotFoundException,
} from "./models/ivschat-resource-not-found-exception.js";
export {
  ivschatResourceNotFoundExceptionErrorSchema,
  type IvschatResourceNotFoundExceptionError,
} from "./models/ivschat-resource-not-found-exception-error.js";
export {
  ivschatS3DestinationConfigurationSchema,
  type IvschatS3DestinationConfiguration,
} from "./models/ivschat-s3-destination-configuration.js";
export {
  ivschatServiceQuotaExceededExceptionSchema,
  type IvschatServiceQuotaExceededException,
} from "./models/ivschat-service-quota-exceeded-exception.js";
export {
  ivschatServiceQuotaExceededExceptionErrorSchema,
  type IvschatServiceQuotaExceededExceptionError,
} from "./models/ivschat-service-quota-exceeded-exception-error.js";
export {
  ivschatThrottlingExceptionSchema,
  type IvschatThrottlingException,
} from "./models/ivschat-throttling-exception.js";
export {
  ivschatThrottlingExceptionErrorSchema,
  type IvschatThrottlingExceptionError,
} from "./models/ivschat-throttling-exception-error.js";
export {
  ivschatValidationExceptionSchema,
  type IvschatValidationException,
} from "./models/ivschat-validation-exception.js";
export {
  ivschatValidationExceptionErrorSchema,
  type IvschatValidationExceptionError,
} from "./models/ivschat-validation-exception-error.js";
export {
  ivsrealtimeDestinationConfigurationSchema,
  type IvsrealtimeDestinationConfiguration,
} from "./models/ivsrealtime-destination-configuration.js";
export {
  ivsrealtimeIngestConfigurationSchema,
  type IvsrealtimeIngestConfiguration,
} from "./models/ivsrealtime-ingest-configuration.js";
export {
  ivsrealtimeRecordingConfigurationSchema,
  type IvsrealtimeRecordingConfiguration,
} from "./models/ivsrealtime-recording-configuration.js";
export {
  ivsrealtimeS3DestinationConfigurationSchema,
  type IvsrealtimeS3DestinationConfiguration,
} from "./models/ivsrealtime-s3-destination-configuration.js";
export { layoutConfigurationSchema, type LayoutConfiguration } from "./models/layout-configuration.js";
export {
  listAdConfigurationsRequestSchema,
  type ListAdConfigurationsRequest,
} from "./models/list-ad-configurations-request.js";
export {
  listAdConfigurationsResponseSchema,
  type ListAdConfigurationsResponse,
} from "./models/list-ad-configurations-response.js";
export { listChannelsRequestSchema, type ListChannelsRequest } from "./models/list-channels-request.js";
export { listChannelsResponseSchema, type ListChannelsResponse } from "./models/list-channels-response.js";
export {
  listCompositionsRequestSchema,
  type ListCompositionsRequest,
} from "./models/list-compositions-request.js";
export {
  listCompositionsResponseSchema,
  type ListCompositionsResponse,
} from "./models/list-compositions-response.js";
export {
  listEncoderConfigurationsRequestSchema,
  type ListEncoderConfigurationsRequest,
} from "./models/list-encoder-configurations-request.js";
export {
  listEncoderConfigurationsResponseSchema,
  type ListEncoderConfigurationsResponse,
} from "./models/list-encoder-configurations-response.js";
export {
  listFailoverSlateConfigurationsRequestSchema,
  type ListFailoverSlateConfigurationsRequest,
} from "./models/list-failover-slate-configurations-request.js";
export {
  listFailoverSlateConfigurationsResponseSchema,
  type ListFailoverSlateConfigurationsResponse,
} from "./models/list-failover-slate-configurations-response.js";
export {
  listIngestConfigurationsRequestSchema,
  type ListIngestConfigurationsRequest,
} from "./models/list-ingest-configurations-request.js";
export {
  listIngestConfigurationsResponseSchema,
  type ListIngestConfigurationsResponse,
} from "./models/list-ingest-configurations-response.js";
export {
  listLoggingConfigurationsRequestSchema,
  type ListLoggingConfigurationsRequest,
} from "./models/list-logging-configurations-request.js";
export {
  listLoggingConfigurationsResponseSchema,
  type ListLoggingConfigurationsResponse,
} from "./models/list-logging-configurations-response.js";
export {
  listParticipantEventsRequestSchema,
  type ListParticipantEventsRequest,
} from "./models/list-participant-events-request.js";
export {
  listParticipantEventsResponseSchema,
  type ListParticipantEventsResponse,
} from "./models/list-participant-events-response.js";
export {
  listParticipantReplicasRequestSchema,
  type ListParticipantReplicasRequest,
} from "./models/list-participant-replicas-request.js";
export {
  listParticipantReplicasResponseSchema,
  type ListParticipantReplicasResponse,
} from "./models/list-participant-replicas-response.js";
export {
  listParticipantsRequestSchema,
  type ListParticipantsRequest,
} from "./models/list-participants-request.js";
export {
  listParticipantsResponseSchema,
  type ListParticipantsResponse,
} from "./models/list-participants-response.js";
export {
  listPlaybackKeyPairsRequestSchema,
  type ListPlaybackKeyPairsRequest,
} from "./models/list-playback-key-pairs-request.js";
export {
  listPlaybackKeyPairsResponseSchema,
  type ListPlaybackKeyPairsResponse,
} from "./models/list-playback-key-pairs-response.js";
export {
  listPlaybackRestrictionPoliciesRequestSchema,
  type ListPlaybackRestrictionPoliciesRequest,
} from "./models/list-playback-restriction-policies-request.js";
export {
  listPlaybackRestrictionPoliciesResponseSchema,
  type ListPlaybackRestrictionPoliciesResponse,
} from "./models/list-playback-restriction-policies-response.js";
export {
  listPublicKeysRequestSchema,
  type ListPublicKeysRequest,
} from "./models/list-public-keys-request.js";
export {
  listPublicKeysResponseSchema,
  type ListPublicKeysResponse,
} from "./models/list-public-keys-response.js";
export {
  listRecordingConfigurationsRequestSchema,
  type ListRecordingConfigurationsRequest,
} from "./models/list-recording-configurations-request.js";
export {
  listRecordingConfigurationsResponseSchema,
  type ListRecordingConfigurationsResponse,
} from "./models/list-recording-configurations-response.js";
export { listRoomsRequestSchema, type ListRoomsRequest } from "./models/list-rooms-request.js";
export { listRoomsResponseSchema, type ListRoomsResponse } from "./models/list-rooms-response.js";
export {
  listStageSessionsRequestSchema,
  type ListStageSessionsRequest,
} from "./models/list-stage-sessions-request.js";
export {
  listStageSessionsResponseSchema,
  type ListStageSessionsResponse,
} from "./models/list-stage-sessions-response.js";
export { listStagesRequestSchema, type ListStagesRequest } from "./models/list-stages-request.js";
export { listStagesResponseSchema, type ListStagesResponse } from "./models/list-stages-response.js";
export {
  listStorageConfigurationsRequestSchema,
  type ListStorageConfigurationsRequest,
} from "./models/list-storage-configurations-request.js";
export {
  listStorageConfigurationsResponseSchema,
  type ListStorageConfigurationsResponse,
} from "./models/list-storage-configurations-response.js";
export {
  listStreamKeysRequestSchema,
  type ListStreamKeysRequest,
} from "./models/list-stream-keys-request.js";
export {
  listStreamKeysResponseSchema,
  type ListStreamKeysResponse,
} from "./models/list-stream-keys-response.js";
export {
  listStreamSessionsRequestSchema,
  type ListStreamSessionsRequest,
} from "./models/list-stream-sessions-request.js";
export {
  listStreamSessionsResponseSchema,
  type ListStreamSessionsResponse,
} from "./models/list-stream-sessions-response.js";
export { listStreamsRequestSchema, type ListStreamsRequest } from "./models/list-streams-request.js";
export { listStreamsResponseSchema, type ListStreamsResponse } from "./models/list-streams-response.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  loggingConfigurationSummarySchema,
  type LoggingConfigurationSummary,
} from "./models/logging-configuration-summary.js";
export { MaximumResolution, maximumResolutionSchema } from "./models/maximum-resolution.js";
export {
  mediaTailorPlaybackConfigurationSchema,
  type MediaTailorPlaybackConfiguration,
} from "./models/media-tailor-playback-configuration.js";
export { MediaType, mediaTypeSchema } from "./models/media-type.js";
export { messageReviewHandlerSchema, type MessageReviewHandler } from "./models/message-review-handler.js";
export {
  multitrackInputConfigurationSchema,
  type MultitrackInputConfiguration,
} from "./models/multitrack-input-configuration.js";
export { participantSchema, type Participant } from "./models/participant.js";
export {
  participantRecordingHlsConfigurationSchema,
  type ParticipantRecordingHlsConfiguration,
} from "./models/participant-recording-hls-configuration.js";
export { participantReplicaSchema, type ParticipantReplica } from "./models/participant-replica.js";
export { participantSummarySchema, type ParticipantSummary } from "./models/participant-summary.js";
export {
  participantThumbnailConfigurationSchema,
  type ParticipantThumbnailConfiguration,
} from "./models/participant-thumbnail-configuration.js";
export { participantTokenSchema, type ParticipantToken } from "./models/participant-token.js";
export {
  participantTokenConfigurationSchema,
  type ParticipantTokenConfiguration,
} from "./models/participant-token-configuration.js";
export { PipBehavior, pipBehaviorSchema } from "./models/pip-behavior.js";
export { pipConfigurationSchema, type PipConfiguration } from "./models/pip-configuration.js";
export { PipPosition, pipPositionSchema } from "./models/pip-position.js";
export { playbackKeyPairSchema, type PlaybackKeyPair } from "./models/playback-key-pair.js";
export {
  playbackKeyPairSummarySchema,
  type PlaybackKeyPairSummary,
} from "./models/playback-key-pair-summary.js";
export {
  playbackRestrictionPolicySchema,
  type PlaybackRestrictionPolicy,
} from "./models/playback-restriction-policy.js";
export {
  playbackRestrictionPolicySummarySchema,
  type PlaybackRestrictionPolicySummary,
} from "./models/playback-restriction-policy-summary.js";
export { Policy, policySchema } from "./models/policy.js";
export { postRollConfigurationSchema, type PostRollConfiguration } from "./models/post-roll-configuration.js";
export { Preset, presetSchema } from "./models/preset.js";
export { Protocol, protocolSchema } from "./models/protocol.js";
export { publicKeySchema, type PublicKey } from "./models/public-key.js";
export { publicKeySummarySchema, type PublicKeySummary } from "./models/public-key-summary.js";
export { putMetadataRequestSchema, type PutMetadataRequest } from "./models/put-metadata-request.js";
export {
  recordingConfigurationSchema,
  type RecordingConfiguration,
} from "./models/recording-configuration.js";
export {
  recordingConfigurationSummarySchema,
  type RecordingConfigurationSummary,
} from "./models/recording-configuration-summary.js";
export { RecordingMode, recordingModeSchema } from "./models/recording-mode.js";
export {
  redundantIngestCredentialSchema,
  type RedundantIngestCredential,
} from "./models/redundant-ingest-credential.js";
export { Rendition, renditionSchema } from "./models/rendition.js";
export {
  renditionConfigurationSchema,
  type RenditionConfiguration,
} from "./models/rendition-configuration.js";
export { Resolution, resolutionSchema } from "./models/resolution.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  revokeConnectionTokenRequestSchema,
  type RevokeConnectionTokenRequest,
} from "./models/revoke-connection-token-request.js";
export { roomSummarySchema, type RoomSummary } from "./models/room-summary.js";
export {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./models/s3-destination-configuration.js";
export { s3DetailSchema, type S3Detail } from "./models/s3-detail.js";
export {
  s3StorageConfigurationSchema,
  type S3StorageConfiguration,
} from "./models/s3-storage-configuration.js";
export { sendEventRequestSchema, type SendEventRequest } from "./models/send-event-request.js";
export { sendEventResponseSchema, type SendEventResponse } from "./models/send-event-response.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { serviceUnavailableSchema, type ServiceUnavailable } from "./models/service-unavailable.js";
export {
  serviceUnavailableErrorSchema,
  type ServiceUnavailableError,
} from "./models/service-unavailable-error.js";
export { srtSchema, type Srt } from "./models/srt.js";
export { stageSchema, type Stage } from "./models/stage.js";
export { stageEndpointsSchema, type StageEndpoints } from "./models/stage-endpoints.js";
export { stageSessionSchema, type StageSession } from "./models/stage-session.js";
export { stageSessionSummarySchema, type StageSessionSummary } from "./models/stage-session-summary.js";
export { stageSummarySchema, type StageSummary } from "./models/stage-summary.js";
export {
  startCompositionRequestSchema,
  type StartCompositionRequest,
} from "./models/start-composition-request.js";
export {
  startCompositionResponseSchema,
  type StartCompositionResponse,
} from "./models/start-composition-response.js";
export {
  startParticipantReplicationRequestSchema,
  type StartParticipantReplicationRequest,
} from "./models/start-participant-replication-request.js";
export {
  startParticipantReplicationResponseSchema,
  type StartParticipantReplicationResponse,
} from "./models/start-participant-replication-response.js";
export {
  startViewerSessionRevocationRequestSchema,
  type StartViewerSessionRevocationRequest,
} from "./models/start-viewer-session-revocation-request.js";
export {
  stopCompositionRequestSchema,
  type StopCompositionRequest,
} from "./models/stop-composition-request.js";
export {
  stopParticipantReplicationRequestSchema,
  type StopParticipantReplicationRequest,
} from "./models/stop-participant-replication-request.js";
export {
  stopParticipantReplicationResponseSchema,
  type StopParticipantReplicationResponse,
} from "./models/stop-participant-replication-response.js";
export { stopStreamRequestSchema, type StopStreamRequest } from "./models/stop-stream-request.js";
export { Storage, storageSchema } from "./models/storage.js";
export { storageConfigurationSchema, type StorageConfiguration } from "./models/storage-configuration.js";
export {
  storageConfigurationSummarySchema,
  type StorageConfigurationSummary,
} from "./models/storage-configuration-summary.js";
export { streamSchema, type Stream } from "./models/stream.js";
export { streamEventSchema, type StreamEvent } from "./models/stream-event.js";
export { streamFiltersSchema, type StreamFilters } from "./models/stream-filters.js";
export { streamKeySchema, type StreamKey } from "./models/stream-key.js";
export { streamKeySummarySchema, type StreamKeySummary } from "./models/stream-key-summary.js";
export { streamSessionSchema, type StreamSession } from "./models/stream-session.js";
export { streamSessionSummarySchema, type StreamSessionSummary } from "./models/stream-session-summary.js";
export { streamSummarySchema, type StreamSummary } from "./models/stream-summary.js";
export { streamUnavailableSchema, type StreamUnavailable } from "./models/stream-unavailable.js";
export {
  streamUnavailableErrorSchema,
  type StreamUnavailableError,
} from "./models/stream-unavailable-error.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export {
  thumbnailConfigurationSchema,
  type ThumbnailConfiguration,
} from "./models/thumbnail-configuration.js";
export { Type, typeSchema } from "./models/type.js";
export {
  updateAdConfigurationRequestSchema,
  type UpdateAdConfigurationRequest,
} from "./models/update-ad-configuration-request.js";
export {
  updateAdConfigurationResponseSchema,
  type UpdateAdConfigurationResponse,
} from "./models/update-ad-configuration-response.js";
export { updateChannelRequestSchema, type UpdateChannelRequest } from "./models/update-channel-request.js";
export { updateChannelResponseSchema, type UpdateChannelResponse } from "./models/update-channel-response.js";
export {
  updateFailoverSlateConfigurationRequestSchema,
  type UpdateFailoverSlateConfigurationRequest,
} from "./models/update-failover-slate-configuration-request.js";
export {
  updateFailoverSlateConfigurationResponseSchema,
  type UpdateFailoverSlateConfigurationResponse,
} from "./models/update-failover-slate-configuration-response.js";
export {
  updateIngestConfigurationRequestSchema,
  type UpdateIngestConfigurationRequest,
} from "./models/update-ingest-configuration-request.js";
export {
  updateIngestConfigurationResponseSchema,
  type UpdateIngestConfigurationResponse,
} from "./models/update-ingest-configuration-response.js";
export {
  updateLoggingConfigurationRequestSchema,
  type UpdateLoggingConfigurationRequest,
} from "./models/update-logging-configuration-request.js";
export {
  updateLoggingConfigurationResponseSchema,
  type UpdateLoggingConfigurationResponse,
} from "./models/update-logging-configuration-response.js";
export {
  updatePlaybackRestrictionPolicyRequestSchema,
  type UpdatePlaybackRestrictionPolicyRequest,
} from "./models/update-playback-restriction-policy-request.js";
export {
  updatePlaybackRestrictionPolicyResponseSchema,
  type UpdatePlaybackRestrictionPolicyResponse,
} from "./models/update-playback-restriction-policy-response.js";
export { updateRoomRequestSchema, type UpdateRoomRequest } from "./models/update-room-request.js";
export { updateRoomResponseSchema, type UpdateRoomResponse } from "./models/update-room-response.js";
export { updateStageRequestSchema, type UpdateStageRequest } from "./models/update-stage-request.js";
export { updateStageResponseSchema, type UpdateStageResponse } from "./models/update-stage-response.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./models/validation-exception-field.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { videoSchema, type Video } from "./models/video.js";
export { VideoAspectRatio, videoAspectRatioSchema } from "./models/video-aspect-ratio.js";
export { videoConfigurationSchema, type VideoConfiguration } from "./models/video-configuration.js";
export { VideoFillMode, videoFillModeSchema } from "./models/video-fill-mode.js";
export {
  VideoFillModePipConfiguration,
  videoFillModePipConfigurationSchema,
} from "./models/video-fill-mode-pip-configuration.js";

export {
  CoreError as AmazonInteractiveVideoServiceError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
