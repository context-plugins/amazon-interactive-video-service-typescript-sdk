import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Stream = {
  /** Channel ARN for the stream. */
  channelArn?: string;
  /** Unique identifier for a live or previously live stream in the specified channel. */
  streamId?: string;
  /** URL of the master playlist, required by the video player to play the HLS stream. */
  playbackUrl?: string;
  /**
   * Time of the stream’s start. This is an ISO 8601 timestamp; note that this is returned as a
   * string.
   */
  startTime?: Date;
  /**
   * The stream’s state. Do not rely on the OFFLINE state, as the API may not return it; instead, a
   * "NotBroadcasting" error will indicate that the stream is not live.
   */
  state?: string;
  /** The stream’s health. */
  health?: string;
  /**
   * A count of concurrent views of the stream. Typically, a new view appears in viewerCount within
   * 15 seconds of when video playback starts and a view is removed from viewerCount within 1 minute
   * of when video playback ends. A value of -1 indicates that the request timed out; in this case,
   * retry.
   */
  viewerCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSchema: Schema<Stream> = s.object<Stream>(
  {
    channelArn: s.optional(s.string()),
    streamId: s.optional(s.string()),
    playbackUrl: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    state: s.optional(s.string()),
    health: s.optional(s.string()),
    viewerCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
