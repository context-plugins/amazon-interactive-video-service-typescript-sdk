import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonInteractiveVideoServiceOperationsApi: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ivs.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonInteractiveVideoServiceOperationsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ivsrealtime.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ivschat.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonInteractiveVideoServiceOperationsApi: resolveBaseUrl(
      defaultAmazonInteractiveVideoServiceOperationsApiServer(options),
    ),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonInteractiveVideoServiceOperationsApi: (subPath) => ({
      baseUrl: base.defaultAmazonInteractiveVideoServiceOperationsApi,
      subPath,
    }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonInteractiveVideoServiceOperationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonInteractiveVideoServiceOperationsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonInteractiveVideoServiceOperationsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonInteractiveVideoServiceOperationsApi.region.decode(
        options.serverOptions?.defaultAmazonInteractiveVideoServiceOperationsApi?.region,
      ),
    },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}
