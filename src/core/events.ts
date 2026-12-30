// Ported from pocketbase/core/events.go (partial: app + model/record/collection + collection request + realtime + file events).

import type {
  DeleteEvent as FilesystemDeleteSourceEvent,
  NewWriterEvent as FilesystemNewWriterSourceEvent,
} from "../tools/filesystem/filesystem.ts";
import { Event } from "../tools/hook/event.ts";
import type { Mailer, Message } from "../tools/mailer/mailer.ts";
import type { ApiError } from "../tools/router/api_error.ts";
import type { Router } from "../tools/router/router.ts";
import type { SearchResult } from "../tools/search/types.ts";
import type { Client as RealtimeClient } from "../tools/subscriptions/client.ts";
import type { Message as RealtimeMessage } from "../tools/subscriptions/message.ts";
import type { App } from "./app.ts";
import { Collection } from "./collection_model.ts";
import type { Model as DbModel } from "./db_model.ts";
import { embedRequestEvent, type RequestEvent, type RequestInfoData } from "./event_request.ts";
import type { FileField } from "./field_file.ts";
import type { Record as RecordModel } from "./record_model.ts";
import type { RecordProxy } from "./record_proxy.ts";
import type { Settings } from "./settings_model.ts";

export type HookTagger = {
  HookTags(): string[];
};

type Model = DbModel;

class BaseModelEventData {
  Model: Model | null = null;

  Tags(): string[] {
    if (!this.Model) {
      return [];
    }
    const tagger = this.Model as unknown as HookTagger;
    if (typeof tagger.HookTags === "function") {
      return tagger.HookTags();
    }
    const model = this.Model as unknown as { TableName?: () => string };
    if (typeof model.TableName === "function") {
      return [model.TableName()];
    }
    return [];
  }
}

class BaseRecordEventData {
  Record: RecordModel | null = null;

  Tags(): string[] {
    if (!this.Record) {
      return [];
    }
    return this.Record.HookTags();
  }
}

class BaseCollectionEventData {
  Collection: Collection | null = null;

  Tags(): string[] {
    if (!this.Collection) {
      return [];
    }
    const tags: string[] = [];
    if (this.Collection.id) {
      tags.push(this.Collection.id);
    }
    if (this.Collection.name) {
      tags.push(this.Collection.name);
    }
    return tags;
  }
}

// Go embeds *RequestEvent alongside hook.Event. All request hooks share
// synchronous access to the body already bound by their API handler.
export abstract class RequestHookEvent extends Event {
  abstract RequestEvent: RequestEvent;

  // These members are forwarded by embedRequestEvent.
  declare auth: RequestEvent["auth"];
  declare request: Request;
  declare hasSuperuserAuth: RequestEvent["hasSuperuserAuth"];
  declare realIP: RequestEvent["realIP"];

  requestInfo(): RequestInfoData {
    return this.RequestEvent.requestInfoSync();
  }
}

function syncStopSignal(target: Event, requestEvent: RequestEvent): void {
  const stopSignal = requestEvent.getStopSignal();
  if (stopSignal) {
    target.setStopSignal(stopSignal);
  }
  embedRequestEvent(target, requestEvent);
}

export class BootstrapEvent extends Event {
  App: App;

  constructor(app: App) {
    super();
    this.App = app;
  }
}

export class TerminateEvent extends Event {
  App: App;
  IsRestart: boolean;

  constructor(app: App, isRestart = false) {
    super();
    this.App = app;
    this.IsRestart = isRestart;
  }
}

export class BackupEvent extends Event {
  App: App;
  Name: string; // the name of the backup to create/restore.
  Exclude: string[]; // list of dir entries to exclude from the backup create/restore.

  constructor(app: App, name: string, exclude: string[]) {
    super();
    this.App = app;
    this.Name = name;
    this.Exclude = exclude;
  }
}

export type ServeInstallerFunc = (
  app: App,
  systemSuperuser: RecordModel,
  baseURL: string,
) => Error | null | Promise<Error | null>;

export type UIExtension = {
  // Name is the name of the extension.
  // It is also used as path segment for the registered public extension endpoint
  // (e.g. /_/extensions/{name}/*)
  Name: string;
  // FS is the extension file system.
  // Deviation: PocketBun models fs.FS-style roots as filesystem path wrappers.
  FS: string | { root: string };
};

export class ServeEvent extends Event {
  App: App;
  Router: Router<RequestEvent>;
  Server: ReturnType<typeof Bun.serve> | null = null;
  CertManager: unknown = null;
  // Listener allow specifying a custom network listener.
  //
  // Leave it nil to use the default net.Listen("tcp", e.Server.Addr).
  Listener: unknown = null;
  // InstallerFunc is the "installer" function that is called after
  // successful server tcp bind but only if there is no explicit
  // superuser record created yet.
  //
  // It runs in a separate goroutine and its default value is [apis.DefaultInstallerFunc].
  //
  // It receives a system superuser record as argument that you can use to generate
  // a short-lived auth token (e.g. systemSuperuser.NewStaticAuthToken(30 * time.Minute))
  // and concatenate it as query param for your installer page
  // (if you are using the client-side SDKs, you can then load the
  // token with pb.authStore.save(token) and perform any Web API request
  // e.g. creating a new superuser).
  //
  // Set it to nil if you want to skip the installer.
  InstallerFunc: ServeInstallerFunc | null = null;
  // @todo experimental
  //
  // UIExtensions is a list with the superuser UI extensions.
  UIExtensions: UIExtension[] = [];
  // StartBannerFunc defines a custom console startup banner.
  //
  // If not set, defaults to the system one that prints the
  // current HTTP API and dashboard addresses.
  //
  // Assign StartBannerFunc to a function with an empty body if you
  // want to disable the console print entirely.
  StartBannerFunc: ((baseURL: string) => void) | null = null;

  constructor(app: App, router: Router<RequestEvent>) {
    super();
    this.App = app;
    this.Router = router;
  }

  get app(): App {
    return this.App;
  }

  set app(app: App) {
    this.App = app;
  }

  get router(): Router<RequestEvent> {
    return this.Router;
  }

  set router(router: Router<RequestEvent>) {
    this.Router = router;
  }

  get server(): ReturnType<typeof Bun.serve> | null {
    return this.Server;
  }

  set server(server: ReturnType<typeof Bun.serve> | null) {
    this.Server = server;
  }

  get certManager(): unknown {
    return this.CertManager;
  }

  set certManager(certManager: unknown) {
    this.CertManager = certManager;
  }

  get listener(): unknown {
    return this.Listener;
  }

  set listener(listener: unknown) {
    this.Listener = listener;
  }

  get installerFunc(): ServeInstallerFunc | null {
    return this.InstallerFunc;
  }

  set installerFunc(installerFunc: ServeInstallerFunc | null) {
    this.InstallerFunc = installerFunc;
  }

  get uiExtensions(): UIExtension[] {
    return this.UIExtensions;
  }

  set uiExtensions(uiExtensions: UIExtension[]) {
    this.UIExtensions = uiExtensions;
  }

  get startBannerFunc(): ((baseURL: string) => void) | null {
    return this.StartBannerFunc;
  }

  set startBannerFunc(value: ((baseURL: string) => void) | null) {
    this.StartBannerFunc = value;
  }
}

export class SettingsReloadEvent extends Event {
  App: App;

  constructor(app: App) {
    super();
    this.App = app;
  }
}

export class SettingsListRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Settings: Settings;

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, settings: Settings) {
    super();
    this.RequestEvent = requestEvent;
    this.Settings = settings;
    syncStopSignal(this, requestEvent);
  }
}

export class SettingsUpdateRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  OldSettings: Settings;
  NewSettings: Settings;

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, oldSettings: Settings, newSettings: Settings) {
    super();
    this.RequestEvent = requestEvent;
    this.OldSettings = oldSettings;
    this.NewSettings = newSettings;
    syncStopSignal(this, requestEvent);
  }
}

export class MailerEvent extends Event {
  App: App;
  Mailer: Mailer;
  Message: Message;

  constructor(app: App, mailer: Mailer, message: Message) {
    super();
    this.App = app;
    this.Mailer = mailer;
    this.Message = message;
  }
}

export class MailerRecordEvent extends Event {
  App: App;
  Mailer: Mailer;
  Message: Message;
  Record: RecordModel | null;
  Meta: Record<string, unknown> | null;
  #base: BaseRecordEventData;

  constructor(app: App, mailer: Mailer, message: Message, record: RecordModel | null, meta: Record<string, unknown> | null) {
    super();
    this.App = app;
    this.Mailer = mailer;
    this.Message = message;
    this.Record = record;
    this.Meta = meta;
    this.#base = new BaseRecordEventData();
    this.#base.Record = record;
  }

  Tags(): string[] {
    return this.#base.Tags();
  }
}

// -------------------------------------------------------------------
// Filesystem events data
// -------------------------------------------------------------------

export class FilesystemNewWriterEvent extends Event {
  constructor(
    public App: App,
    public NewWriterEvent: FilesystemNewWriterSourceEvent,
  ) {
    super();
  }

  get FileKey(): string {
    return this.NewWriterEvent.FileKey;
  }
}

export class FilesystemDeleteEvent extends Event {
  constructor(
    public App: App,
    public DeleteEvent: FilesystemDeleteSourceEvent,
  ) {
    super();
  }

  get FileKey(): string {
    return this.DeleteEvent.FileKey;
  }
}

export const ModelEventTypeCreate = "create";
export const ModelEventTypeUpdate = "update";
export const ModelEventTypeDelete = "delete";
export const ModelEventTypeValidate = "validate";

export class ModelEvent extends Event {
  App: App;
  Type: string;
  Model: Model | null;
  // PocketBun-only internal marker used by the model->record bridge to
  // allow async-only validators in async validation pipelines.
  AllowAsync = false;
  #base: BaseModelEventData;

  constructor(app: App, model: Model | null, type: string) {
    super();
    this.App = app;
    this.Type = type;
    this.Model = model;
    this.#base = new BaseModelEventData();
    this.#base.Model = model;
  }

  Tags(): string[] {
    return this.#base.Tags();
  }
}

export class ModelErrorEvent extends Event {
  Error: Error;
  ModelEvent: ModelEvent;

  constructor(modelEvent: ModelEvent, error: Error) {
    super();
    this.ModelEvent = modelEvent;
    this.Extra = modelEvent.Extra;
    this.Error = error;
  }

  get App(): App {
    return this.ModelEvent.App;
  }

  set App(app: App) {
    this.ModelEvent.App = app;
  }

  get Type(): string {
    return this.ModelEvent.Type;
  }

  set Type(type: string) {
    this.ModelEvent.Type = type;
  }

  get Model(): Model | null {
    return this.ModelEvent.Model;
  }

  set Model(model: Model | null) {
    this.ModelEvent.Model = model;
  }

  Tags(): string[] {
    return this.ModelEvent.Tags();
  }
}

export class RecordEvent extends Event {
  App: App;
  Type: string;
  Record: RecordModel | null;
  // PocketBun-only internal marker copied from ModelEvent.AllowAsync.
  AllowAsync = false;
  #base: BaseRecordEventData;

  constructor(app: App, record: RecordModel | null, type: string) {
    super();
    this.App = app;
    this.Type = type;
    this.Record = record;
    this.#base = new BaseRecordEventData();
    this.#base.Record = record;
  }

  Tags(): string[] {
    return this.#base.Tags();
  }
}

export class RecordErrorEvent extends Event {
  Error: Error;
  RecordEvent: RecordEvent;

  constructor(recordEvent: RecordEvent, error: Error) {
    super();
    this.RecordEvent = recordEvent;
    this.Extra = recordEvent.Extra;
    this.Error = error;
  }

  get App(): App {
    return this.RecordEvent.App;
  }

  set App(app: App) {
    this.RecordEvent.App = app;
  }

  get Type(): string {
    return this.RecordEvent.Type;
  }

  set Type(type: string) {
    this.RecordEvent.Type = type;
  }

  get Record(): RecordModel | null {
    return this.RecordEvent.Record;
  }

  set Record(record: RecordModel | null) {
    this.RecordEvent.Record = record;
  }

  Tags(): string[] {
    return this.RecordEvent.Tags();
  }
}

export class CollectionEvent extends Event {
  App: App;
  Type: string;
  Collection: Collection | null;
  #base: BaseCollectionEventData;

  constructor(app: App, collection: Collection | null, type: string) {
    super();
    this.App = app;
    this.Type = type;
    this.Collection = collection;
    this.#base = new BaseCollectionEventData();
    this.#base.Collection = collection;
  }

  Tags(): string[] {
    return this.#base.Tags();
  }
}

export class CollectionErrorEvent extends Event {
  Error: Error;
  CollectionEvent: CollectionEvent;

  constructor(collectionEvent: CollectionEvent, error: Error) {
    super();
    this.CollectionEvent = collectionEvent;
    this.Extra = collectionEvent.Extra;
    this.Error = error;
  }

  get App(): App {
    return this.CollectionEvent.App;
  }

  set App(app: App) {
    this.CollectionEvent.App = app;
  }

  get Type(): string {
    return this.CollectionEvent.Type;
  }

  set Type(type: string) {
    this.CollectionEvent.Type = type;
  }

  get Collection(): Collection | null {
    return this.CollectionEvent.Collection;
  }

  set Collection(collection: Collection | null) {
    this.CollectionEvent.Collection = collection;
  }

  Tags(): string[] {
    return this.CollectionEvent.Tags();
  }
}

export function syncModelEventWithRecordEvent(modelEvent: ModelEvent, recordEvent: RecordEvent): void {
  modelEvent.App = recordEvent.App;
  modelEvent.Type = recordEvent.Type;
  modelEvent.AllowAsync = recordEvent.AllowAsync;

  // @todo enable if after profiling doesn't have significant impact
  //       skip for now to avoid excessive checks and assume that the
  //       Model and the Record fields still points to the same instance
  //
  // if _, ok := me.Model.(*Record); ok {
  //     me.Model = re.Record
  // } else if proxy, ok := me.Model.(RecordProxy); ok {
  //     proxy.SetProxyRecord(re.Record)
  // }
}

export function syncRecordEventWithModelEvent(recordEvent: RecordEvent, modelEvent: ModelEvent): void {
  recordEvent.App = modelEvent.App;
  recordEvent.Type = modelEvent.Type;
  recordEvent.AllowAsync = modelEvent.AllowAsync;
}

export function newRecordEventFromModelEvent(modelEvent: ModelEvent): {
  event: RecordEvent | null;
  ok: boolean;
} {
  const model = modelEvent.Model;
  let record: RecordModel | null = null;
  if (model && typeof (model as RecordModel).collection === "function") {
    record = model as RecordModel;
  } else if (model && typeof (model as RecordProxy).ProxyRecord === "function") {
    try {
      record = (model as RecordProxy).ProxyRecord();
    } catch {
      record = null;
    }
  }
  if (!record) {
    return { event: null, ok: false };
  }
  return {
    event: Object.assign(new RecordEvent(modelEvent.App, record, modelEvent.Type), {
      AllowAsync: modelEvent.AllowAsync,
    }),
    ok: true,
  };
}

export function newRecordErrorEventFromModelErrorEvent(modelErrorEvent: ModelErrorEvent): {
  event: RecordErrorEvent | null;
  ok: boolean;
} {
  const { event, ok } = newRecordEventFromModelEvent(modelErrorEvent.ModelEvent);
  if (!ok || !event) {
    return { event: null, ok: false };
  }
  return { event: new RecordErrorEvent(event, modelErrorEvent.Error), ok: true };
}

export function syncModelErrorEventWithRecordErrorEvent(
  modelErrorEvent: ModelErrorEvent,
  recordErrorEvent: RecordErrorEvent,
): void {
  syncModelEventWithRecordEvent(modelErrorEvent.ModelEvent, recordErrorEvent.RecordEvent);
  modelErrorEvent.Error = recordErrorEvent.Error;
}

export function syncRecordErrorEventWithModelErrorEvent(
  recordErrorEvent: RecordErrorEvent,
  modelErrorEvent: ModelErrorEvent,
): void {
  syncRecordEventWithModelEvent(recordErrorEvent.RecordEvent, modelErrorEvent.ModelEvent);
  recordErrorEvent.Error = modelErrorEvent.Error;
}

export function syncModelEventWithCollectionEvent(modelEvent: ModelEvent, collectionEvent: CollectionEvent): void {
  modelEvent.App = collectionEvent.App;
  modelEvent.Type = collectionEvent.Type;
  modelEvent.Model = collectionEvent.Collection;
}

export function syncCollectionEventWithModelEvent(collectionEvent: CollectionEvent, modelEvent: ModelEvent): void {
  collectionEvent.App = modelEvent.App;
  collectionEvent.Type = modelEvent.Type;
  if (modelEvent.Model instanceof Collection) {
    collectionEvent.Collection = modelEvent.Model as Collection;
  }
}

export function newCollectionEventFromModelEvent(modelEvent: ModelEvent): {
  event: CollectionEvent | null;
  ok: boolean;
} {
  const collection = modelEvent.Model instanceof Collection ? modelEvent.Model : null;
  if (!collection) {
    return { event: null, ok: false };
  }
  return {
    event: new CollectionEvent(modelEvent.App, collection, modelEvent.Type),
    ok: true,
  };
}

export function newCollectionErrorEventFromModelErrorEvent(modelErrorEvent: ModelErrorEvent): {
  event: CollectionErrorEvent | null;
  ok: boolean;
} {
  const { event, ok } = newCollectionEventFromModelEvent(modelErrorEvent.ModelEvent);
  if (!ok || !event) {
    return { event: null, ok: false };
  }
  return { event: new CollectionErrorEvent(event, modelErrorEvent.Error), ok: true };
}

export function syncModelErrorEventWithCollectionErrorEvent(
  modelErrorEvent: ModelErrorEvent,
  collectionErrorEvent: CollectionErrorEvent,
): void {
  syncModelEventWithCollectionEvent(modelErrorEvent.ModelEvent, collectionErrorEvent.CollectionEvent);
  modelErrorEvent.Error = collectionErrorEvent.Error;
}

export function syncCollectionErrorEventWithModelErrorEvent(
  collectionErrorEvent: CollectionErrorEvent,
  modelErrorEvent: ModelErrorEvent,
): void {
  syncCollectionEventWithModelEvent(collectionErrorEvent.CollectionEvent, modelErrorEvent.ModelEvent);
  collectionErrorEvent.Error = modelErrorEvent.Error;
}

// -------------------------------------------------------------------
// File API events data
// -------------------------------------------------------------------

export class FileTokenRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Record: RecordModel | null;
  Token: string;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Record = record;
    this.Token = "";
    const base = new BaseRecordEventData();
    base.Record = record;
    this.Tags = () => base.Tags();
    syncStopSignal(this, requestEvent);
  }
}

export class FileDownloadRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel;
  FileField: FileField;
  ServedPath: string;
  ServedName: string;
  ThumbError: Error | null;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(
    requestEvent: RequestEvent,
    collection: Collection,
    record: RecordModel,
    fileField: FileField,
    servedPath: string,
    servedName: string,
  ) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.FileField = fileField;
    this.ServedPath = servedPath;
    this.ServedName = servedName;
    this.ThumbError = null;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export function newBaseCollectionEventData(collection: Collection | null): {
  Collection: Collection | null;
  Tags: () => string[];
} {
  const base = new BaseCollectionEventData();
  base.Collection = collection;
  return {
    Collection: collection,
    Tags: () => base.Tags(),
  };
}

export class CollectionsListRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collections: Collection[];
  Result: SearchResult<unknown> | null;

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collections: Collection[], result: SearchResult<unknown> | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collections = collections;
    this.Result = result;
    syncStopSignal(this, requestEvent);
  }
}

export class CollectionsImportRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  CollectionsData: Array<Record<string, unknown>>;
  DeleteMissing: boolean;

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collectionsData: Array<Record<string, unknown>>, deleteMissing: boolean) {
    super();
    this.RequestEvent = requestEvent;
    this.CollectionsData = collectionsData;
    this.DeleteMissing = deleteMissing;
    syncStopSignal(this, requestEvent);
  }
}

export class CollectionRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

// -------------------------------------------------------------------
// Realtime API events data
// -------------------------------------------------------------------

export class RealtimeConnectRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Client: RealtimeClient | null;
  // IdleTimeout specifies the max duration to wait for a new message
  // before closing the connection.
  //
  // Modifying the value after the connection has been established has no effect.
  //
  // Defaults to 5 minutes.
  IdleTimeout: number;
  // MaxTimeout specifies the maximum duration a realtime connection
  // can remain open (including even if there are ongoing messages).
  //
  // Once the specified duration expires, the current connection will
  // be terminated, until a client reconnect is issued (if the client is still active).
  //
  // Modifying the value after the connection has been established has no effect.
  //
  // Defaults to 30 minutes.
  MaxTimeout: number;

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent) {
    super();
    this.RequestEvent = requestEvent;
    this.Client = null;
    this.IdleTimeout = 0;
    this.MaxTimeout = 0;
    syncStopSignal(this, requestEvent);
  }
}

export class RealtimeMessageEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Client: RealtimeClient | null;
  Message: RealtimeMessage | null;

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent) {
    super();
    this.RequestEvent = requestEvent;
    this.Client = null;
    this.Message = null;
    syncStopSignal(this, requestEvent);
  }
}

export class RealtimeSubscribeRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Client: RealtimeClient | null;
  Subscriptions: string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent) {
    super();
    this.RequestEvent = requestEvent;
    this.Client = null;
    this.Subscriptions = [];
    syncStopSignal(this, requestEvent);
  }
}

// -------------------------------------------------------------------
// Record CRUD API events data
// -------------------------------------------------------------------

class BaseRecordRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  BadRequestError(message: string, errData: unknown = null): ApiError {
    return this.RequestEvent.BadRequestError(message, errData);
  }

  constructor(requestEvent: RequestEvent, collection: Collection) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordsListRequestEvent extends BaseRecordRequestEvent {
  // @todo consider removing and maybe add as generic to the search.Result?
  Records: RecordModel[] = [];
  Result: SearchResult<RecordModel> | null = null;
}

export class RecordRequestEvent extends BaseRecordRequestEvent {
  Record: RecordModel | null;
  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super(requestEvent, collection);
    this.Record = record;
  }
}

export class RecordEnrichEvent extends Event {
  App: App;
  RequestInfo: RequestInfoData | null;
  #base: BaseRecordEventData;

  constructor(app: App, requestInfo: RequestInfoData | null, record: RecordModel | null) {
    super();
    this.App = app;
    this.RequestInfo = requestInfo;
    this.#base = new BaseRecordEventData();
    this.#base.Record = record;
  }

  // The enrich loop reuses one event and swaps its record, so Tags() has to follow it.
  get Record(): RecordModel | null {
    return this.#base.Record;
  }

  set Record(record: RecordModel | null) {
    this.#base.Record = record;
  }

  Tags(): string[] {
    return this.#base.Tags();
  }

  // Hooks registered with app.onRecordEnrich().bindFunc() receive this event
  // directly, without the JSVM wrapper that normally supplies these names.
  get app(): App {
    return this.App;
  }

  set app(app: App) {
    this.App = app;
  }

  get requestInfo(): RequestInfoData | null {
    return this.RequestInfo;
  }

  set requestInfo(info: RequestInfoData | null) {
    this.RequestInfo = info;
  }

  get record(): RecordModel | null {
    return this.Record;
  }

  set record(record: RecordModel | null) {
    this.Record = record;
  }

  tags(): string[] {
    return this.Tags();
  }
}

export class RecordCreateOTPRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Password: string;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.Password = "";
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordAuthWithOTPRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  OTP: unknown;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.OTP = null;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordAuthRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Token: string;
  Meta: unknown;
  AuthMethod: string;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.Token = "";
    this.Meta = null;
    this.AuthMethod = "";
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordAuthWithPasswordRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Identity: string;
  IdentityField: string;
  Password: string;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.Identity = "";
    this.IdentityField = "";
    this.Password = "";
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordAuthWithOAuth2RequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  ProviderName: string;
  ProviderClient: unknown;
  Record: RecordModel | null;
  OAuth2User: unknown;
  CreateData: Record<string, unknown>;
  IsNewRecord: boolean;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.ProviderName = "";
    this.ProviderClient = null;
    this.Record = record;
    this.OAuth2User = null;
    this.CreateData = {};
    this.IsNewRecord = false;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordAuthRefreshRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordRequestPasswordResetRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordConfirmPasswordResetRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordRequestVerificationRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordConfirmVerificationRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordRequestEmailChangeRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  NewEmail: string;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.NewEmail = "";
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}

export class RecordConfirmEmailChangeRequestEvent extends RequestHookEvent {
  RequestEvent: RequestEvent;
  Collection: Collection;
  Record: RecordModel | null;
  NewEmail: string;
  Tags: () => string[];

  get App(): App {
    return this.RequestEvent.app;
  }

  set App(app: App) {
    this.RequestEvent.app = app;
  }

  constructor(requestEvent: RequestEvent, collection: Collection, record: RecordModel | null) {
    super();
    this.RequestEvent = requestEvent;
    this.Collection = collection;
    this.Record = record;
    this.NewEmail = "";
    const base = newBaseCollectionEventData(collection);
    this.Tags = base.Tags;
    syncStopSignal(this, requestEvent);
  }
}
