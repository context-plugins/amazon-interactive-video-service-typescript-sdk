import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Batchgetchannel } from "./resources/batchgetchannel.js";
import { Batchgetstreamkey } from "./resources/batchgetstreamkey.js";
import { Batchstartviewersessionrevocation } from "./resources/batchstartviewersessionrevocation.js";
import { Createchannel } from "./resources/createchannel.js";
import { Createrecordingconfiguration } from "./resources/createrecordingconfiguration.js";
import { Createstreamkey } from "./resources/createstreamkey.js";
import { Deletechannel } from "./resources/deletechannel.js";
import { Deleteplaybackkeypair } from "./resources/deleteplaybackkeypair.js";
import { Deleterecordingconfiguration } from "./resources/deleterecordingconfiguration.js";
import { Deletestreamkey } from "./resources/deletestreamkey.js";
import { Getchannel } from "./resources/getchannel.js";
import { Getplaybackkeypair } from "./resources/getplaybackkeypair.js";
import { Getrecordingconfiguration } from "./resources/getrecordingconfiguration.js";
import { Getstream } from "./resources/getstream.js";
import { Getstreamkey } from "./resources/getstreamkey.js";
import { Getstreamsession } from "./resources/getstreamsession.js";
import { Importplaybackkeypair } from "./resources/importplaybackkeypair.js";
import { Listchannels } from "./resources/listchannels.js";
import { Listplaybackkeypairs } from "./resources/listplaybackkeypairs.js";
import { Listrecordingconfigurations } from "./resources/listrecordingconfigurations.js";
import { Liststreamkeys } from "./resources/liststreamkeys.js";
import { Liststreams } from "./resources/liststreams.js";
import { Liststreamsessions } from "./resources/liststreamsessions.js";
import { Operations } from "./resources/operations.js";
import { Putmetadata } from "./resources/putmetadata.js";
import { Startviewersessionrevocation } from "./resources/startviewersessionrevocation.js";
import { Stopstream } from "./resources/stopstream.js";
import { Tags } from "./resources/tags.js";
import { Updatechannel } from "./resources/updatechannel.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Interactive Video Service. 1 operation(s).
 */
export class AmazonInteractiveVideoServiceClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #batchgetchannel?: Batchgetchannel;
  #batchgetstreamkey?: Batchgetstreamkey;
  #batchstartviewersessionrevocation?: Batchstartviewersessionrevocation;
  #createchannel?: Createchannel;
  #createrecordingconfiguration?: Createrecordingconfiguration;
  #createstreamkey?: Createstreamkey;
  #deletechannel?: Deletechannel;
  #deleteplaybackkeypair?: Deleteplaybackkeypair;
  #deleterecordingconfiguration?: Deleterecordingconfiguration;
  #deletestreamkey?: Deletestreamkey;
  #getchannel?: Getchannel;
  #getplaybackkeypair?: Getplaybackkeypair;
  #getrecordingconfiguration?: Getrecordingconfiguration;
  #getstream?: Getstream;
  #getstreamkey?: Getstreamkey;
  #getstreamsession?: Getstreamsession;
  #importplaybackkeypair?: Importplaybackkeypair;
  #listchannels?: Listchannels;
  #listplaybackkeypairs?: Listplaybackkeypairs;
  #listrecordingconfigurations?: Listrecordingconfigurations;
  #liststreamkeys?: Liststreamkeys;
  #liststreams?: Liststreams;
  #liststreamsessions?: Liststreamsessions;
  #operations?: Operations;
  #putmetadata?: Putmetadata;
  #startviewersessionrevocation?: Startviewersessionrevocation;
  #stopstream?: Stopstream;
  #tags?: Tags;
  #updatechannel?: Updatechannel;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_INTERACTIVE_VIDEO_SERVICE_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AmazonInteractiveVideoServiceClient/0.1.0 TypeScript",
          schema: s.string(),
        },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get batchgetchannel(): Batchgetchannel {
    return (this.#batchgetchannel ??= new Batchgetchannel(this.#rawClient, this.#servers, this.#auth));
  }

  get batchgetstreamkey(): Batchgetstreamkey {
    return (this.#batchgetstreamkey ??= new Batchgetstreamkey(this.#rawClient, this.#servers, this.#auth));
  }

  get batchstartviewersessionrevocation(): Batchstartviewersessionrevocation {
    return (this.#batchstartviewersessionrevocation ??= new Batchstartviewersessionrevocation(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createchannel(): Createchannel {
    return (this.#createchannel ??= new Createchannel(this.#rawClient, this.#servers, this.#auth));
  }

  get createrecordingconfiguration(): Createrecordingconfiguration {
    return (this.#createrecordingconfiguration ??= new Createrecordingconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createstreamkey(): Createstreamkey {
    return (this.#createstreamkey ??= new Createstreamkey(this.#rawClient, this.#servers, this.#auth));
  }

  get deletechannel(): Deletechannel {
    return (this.#deletechannel ??= new Deletechannel(this.#rawClient, this.#servers, this.#auth));
  }

  get deleteplaybackkeypair(): Deleteplaybackkeypair {
    return (this.#deleteplaybackkeypair ??= new Deleteplaybackkeypair(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deleterecordingconfiguration(): Deleterecordingconfiguration {
    return (this.#deleterecordingconfiguration ??= new Deleterecordingconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deletestreamkey(): Deletestreamkey {
    return (this.#deletestreamkey ??= new Deletestreamkey(this.#rawClient, this.#servers, this.#auth));
  }

  get getchannel(): Getchannel {
    return (this.#getchannel ??= new Getchannel(this.#rawClient, this.#servers, this.#auth));
  }

  get getplaybackkeypair(): Getplaybackkeypair {
    return (this.#getplaybackkeypair ??= new Getplaybackkeypair(this.#rawClient, this.#servers, this.#auth));
  }

  get getrecordingconfiguration(): Getrecordingconfiguration {
    return (this.#getrecordingconfiguration ??= new Getrecordingconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getstream(): Getstream {
    return (this.#getstream ??= new Getstream(this.#rawClient, this.#servers, this.#auth));
  }

  get getstreamkey(): Getstreamkey {
    return (this.#getstreamkey ??= new Getstreamkey(this.#rawClient, this.#servers, this.#auth));
  }

  get getstreamsession(): Getstreamsession {
    return (this.#getstreamsession ??= new Getstreamsession(this.#rawClient, this.#servers, this.#auth));
  }

  get importplaybackkeypair(): Importplaybackkeypair {
    return (this.#importplaybackkeypair ??= new Importplaybackkeypair(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listchannels(): Listchannels {
    return (this.#listchannels ??= new Listchannels(this.#rawClient, this.#servers, this.#auth));
  }

  get listplaybackkeypairs(): Listplaybackkeypairs {
    return (this.#listplaybackkeypairs ??= new Listplaybackkeypairs(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listrecordingconfigurations(): Listrecordingconfigurations {
    return (this.#listrecordingconfigurations ??= new Listrecordingconfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get liststreamkeys(): Liststreamkeys {
    return (this.#liststreamkeys ??= new Liststreamkeys(this.#rawClient, this.#servers, this.#auth));
  }

  get liststreams(): Liststreams {
    return (this.#liststreams ??= new Liststreams(this.#rawClient, this.#servers, this.#auth));
  }

  get liststreamsessions(): Liststreamsessions {
    return (this.#liststreamsessions ??= new Liststreamsessions(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get putmetadata(): Putmetadata {
    return (this.#putmetadata ??= new Putmetadata(this.#rawClient, this.#servers, this.#auth));
  }

  get startviewersessionrevocation(): Startviewersessionrevocation {
    return (this.#startviewersessionrevocation ??= new Startviewersessionrevocation(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get stopstream(): Stopstream {
    return (this.#stopstream ??= new Stopstream(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get updatechannel(): Updatechannel {
    return (this.#updatechannel ??= new Updatechannel(this.#rawClient, this.#servers, this.#auth));
  }
}
