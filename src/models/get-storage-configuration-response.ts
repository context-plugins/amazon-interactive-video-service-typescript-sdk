import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type GetStorageConfigurationResponse = {
  storageConfiguration?: StorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStorageConfigurationResponseSchema: Schema<GetStorageConfigurationResponse> =
  s.object<GetStorageConfigurationResponse>(
    {
      storageConfiguration: s.optional(s.lazy(() => storageConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
