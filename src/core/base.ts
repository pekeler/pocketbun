// Ported from pocketbase/core/base.go, pocketbase/core/base_backup.go and pocketbase/core/record_query.go.
// BaseApp methods stay together here. Backup logic and record query helpers live in base_backup.ts and record_query.ts.
import type { Database, SQLQueryBindings } from "bun:sqlite";
import { AsyncLocalStorage } from "node:async_hooks";
import "../migrations/index.ts";
import "./fields_register.ts";
import { mkdirSync, realpathSync, rmSync } from "node:fs";
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { clusterEnabled, runsClusterSingletons } from "../internal/cluster/context.ts";
import { baseAppContext } from "../internal/compat/context.ts";
import { resolveRestartArgv } from "../internal/compat/process_argv.ts";
import * as slog from "../internal/compat/slog.ts";
import { newError, required, ValidationErrors } from "../internal/compat/validation.ts";
import { Providers } from "../tools/auth/auth.ts";
import { Cron } from "../tools/cron/cron.ts";
import { findSingleColumnUniqueIndex, parseIndex } from "../tools/dbutils/index.ts";
import { JSONEach } from "../tools/dbutils/json.ts";
import { DbxDatabase } from "../tools/dbx/database.ts";
import { HashExp, Not } from "../tools/dbx/expr.ts";
import { SelectQuery } from "../tools/dbx/select_query.ts";
import { NewLocal, NewLocalAsync, NewS3, type System } from "../tools/filesystem/filesystem.ts";
import { Hook } from "../tools/hook/hook.ts";
import { NewTaggedHook } from "../tools/hook/tagged.ts";
import { columnify, snakecase } from "../tools/inflector/inflector.ts";
import { BatchHandler, BlockKey, NewBatchHandler } from "../tools/logger/batch_handler.ts";
import { LogWriter } from "../tools/logger/log_writer.ts";
import { Sendmail } from "../tools/mailer/sendmail.ts";
import { SMTPClient } from "../tools/mailer/smtp.ts";
import { buildFilterExpr } from "../tools/search/filter.ts";
import { buildSortExpr, parseSortFromString, SortDesc } from "../tools/search/sort.ts";
import type { SqlExpr } from "../tools/search/types.ts";
import { DefaultFilterExprLimit, DefaultPerPage } from "../tools/search/types.ts";
import { encrypt } from "../tools/security/encrypt.ts";
import { parseJWT, parseUnverifiedJWT } from "../tools/security/jwt.ts";
import { Broker } from "../tools/subscriptions/broker.ts";
import { DateTime, GeoPoint, JSONRaw, NowDateTime, ParseDateTime } from "../tools/types/index.ts";
import type { App, Logger } from "./app.ts";
import { AuthOrigin, CollectionNameAuthOrigins, recordRefHooks } from "./auth_origin_model.ts";
import {
  DeleteAllAuthOriginsByRecord as DeleteAllAuthOriginsByRecordQuery,
  FindAllAuthOriginsByCollection as FindAllAuthOriginsByCollectionQuery,
  FindAllAuthOriginsByRecord as FindAllAuthOriginsByRecordQuery,
  FindAuthOriginById as FindAuthOriginByIdQuery,
  FindAuthOriginByRecordAndFingerprint as FindAuthOriginByRecordAndFingerprintQuery,
} from "./auth_origin_query.ts";
import {
  CreateBackup as CreateBackupHelper,
  registerAutobackupHooks as registerAutobackupHooksHelper,
  RestoreBackup as RestoreBackupHelper,
  restoreBeforeRebootstrap,
} from "./base_backup.ts";
import { LocalAutocertCacheDirName, LocalBackupsDirName, LocalStorageDirName, LocalTempDirName } from "./base_paths.ts";
import {
  importCollections,
  importCollectionsByMarshaledJSON,
  importCollectionsByMarshaledJSONSync,
  importCollectionsSync,
} from "./collection_import.ts";
import {
  Collection,
  collectionFromRow,
  type CollectionRow,
  CollectionTypeAuth,
  normalizeCollectionFields,
} from "./collection_model.ts";
import {
  CollectionQuery as CollectionQueryHelper,
  FindAllCollections as FindAllCollectionsQuery,
  FindCachedCollectionByNameOrId as FindCachedCollectionByNameOrIdQuery,
  FindCachedCollectionReferences as FindCachedCollectionReferencesQuery,
  FindCollectionByNameOrId as FindCollectionByNameOrIdQuery,
  FindCollectionReferences as FindCollectionReferencesQuery,
  IsCollectionNameUnique as IsCollectionNameUniqueQuery,
  normalizeViewQueryId,
  normalizeViewQueryIdSync,
  ReloadCachedCollections as ReloadCachedCollectionsQuery,
  resaveViewsWithChangedFields,
  resaveViewsWithChangedFieldsSync,
  TruncateCollection as TruncateCollectionQuery,
} from "./collection_query.ts";
import { dropCollectionIndexes, syncRecordTableSchema, syncRecordTableSchemaSync } from "./collection_record_table_sync.ts";
import { validateCollection, validateCollectionSync } from "./collection_validate.ts";
import { GenerateDefaultRandomId, type PostValidator, type PreValidator } from "./db.ts";
import { DefaultDBConnect } from "./db_connect.ts";
import { contextDBBuilder } from "./db_context_builder.ts";
import type { Model } from "./db_model.ts";
import {
  baseImmediateLockRetry,
  baseLockRetry,
  baseLockRetrySync,
  defaultMaxLockRetries,
  runWithLockRetry,
} from "./db_retry.ts";
import { TableColumns, TableIndexes, TableInfo } from "./db_table.ts";
import {
  AuxRunInTransaction as AuxRunInTransactionHelper,
  AuxRunInTransactionSync as AuxRunInTransactionSyncHelper,
  RunInTransaction as RunInTransactionHelper,
  RunInTransactionSync as RunInTransactionSyncHelper,
  TxAppInfo,
} from "./db_tx.ts";
import type { RequestInfo } from "./event_request.ts";
import type { BatchRequestEvent } from "./event_request_batch.ts";
import {
  BackupEvent,
  BootstrapEvent,
  type CollectionErrorEvent,
  type CollectionEvent,
  type CollectionRequestEvent,
  type CollectionsImportRequestEvent,
  type CollectionsListRequestEvent,
  type FileDownloadRequestEvent,
  FilesystemDeleteEvent,
  FilesystemNewWriterEvent,
  type FileTokenRequestEvent,
  MailerEvent,
  type MailerRecordEvent,
  ModelErrorEvent,
  ModelEvent,
  ModelEventTypeCreate,
  ModelEventTypeDelete,
  ModelEventTypeUpdate,
  ModelEventTypeValidate,
  newCollectionErrorEventFromModelErrorEvent,
  newCollectionEventFromModelEvent,
  newRecordErrorEventFromModelErrorEvent,
  newRecordEventFromModelEvent,
  type RealtimeConnectRequestEvent,
  type RealtimeMessageEvent,
  type RealtimeSubscribeRequestEvent,
  type RecordAuthRefreshRequestEvent,
  type RecordAuthRequestEvent,
  type RecordAuthWithOAuth2RequestEvent,
  type RecordAuthWithOTPRequestEvent,
  type RecordAuthWithPasswordRequestEvent,
  type RecordConfirmEmailChangeRequestEvent,
  type RecordConfirmPasswordResetRequestEvent,
  type RecordConfirmVerificationRequestEvent,
  type RecordCreateOTPRequestEvent,
  type RecordEnrichEvent,
  type RecordErrorEvent,
  type RecordEvent,
  type RecordRequestEmailChangeRequestEvent,
  type RecordRequestEvent,
  type RecordRequestPasswordResetRequestEvent,
  type RecordRequestVerificationRequestEvent,
  type RecordsListRequestEvent,
  ServeEvent,
  SettingsListRequestEvent,
  SettingsReloadEvent,
  SettingsUpdateRequestEvent,
  syncCollectionErrorEventWithModelErrorEvent,
  syncCollectionEventWithModelEvent,
  syncModelErrorEventWithCollectionErrorEvent,
  syncModelErrorEventWithRecordErrorEvent,
  syncModelEventWithCollectionEvent,
  syncModelEventWithRecordEvent,
  syncRecordErrorEventWithModelErrorEvent,
  syncRecordEventWithModelEvent,
  TerminateEvent,
} from "./events.ts";
import { CollectionNameExternalAuths, ExternalAuth } from "./external_auth_model.ts";
import {
  DeleteAllExternalAuthsByRecord as DeleteAllExternalAuthsByRecordQuery,
  FindAllExternalAuthsByCollection as FindAllExternalAuthsByCollectionQuery,
  FindAllExternalAuthsByRecord as FindAllExternalAuthsByRecordQuery,
  FindFirstExternalAuthByExpr as FindFirstExternalAuthByExprQuery,
} from "./external_auth_query.ts";
import {
  type AsyncFieldValueValidator,
  type AsyncValidationRequirement,
  type Field,
  InterceptorActionAfterCreate,
  InterceptorActionAfterCreateError,
  InterceptorActionAfterDelete,
  InterceptorActionAfterDeleteError,
  InterceptorActionAfterUpdate,
  InterceptorActionAfterUpdateError,
  InterceptorActionCreate,
  InterceptorActionCreateExecute,
  InterceptorActionDelete,
  InterceptorActionDeleteExecute,
  InterceptorActionUpdate,
  InterceptorActionUpdateExecute,
  InterceptorActionValidate,
} from "./field.ts";
import { FieldTypeAutodate } from "./field_autodate.ts";
import { FieldTypeFile } from "./field_file.ts";
import { RelationField } from "./field_relation.ts";
import { FieldsList, NewFieldsList } from "./fields_list.ts";
import { Log, LogsTableName } from "./log_model.ts";
import { printLog } from "./log_printer.ts";
import { countLogs, deleteOldLogs, findLogById, logQuery, logsStats, type LogsStatsItem } from "./log_query.ts";
import { CollectionNameMFAs, MFA } from "./mfa_model.ts";
import {
  DeleteAllMFAsByRecord as DeleteAllMFAsByRecordQuery,
  DeleteExpiredMFAs as DeleteExpiredMFAsQuery,
  FindAllMFAsByCollection as FindAllMFAsByCollectionQuery,
  FindAllMFAsByRecord as FindAllMFAsByRecordQuery,
  FindMFAById as FindMFAByIdQuery,
} from "./mfa_query.ts";
import { MigrationsList } from "./migrations_list.ts";
import { AppMigrations, MigrationsRunner, SystemMigrations } from "./migrations_runner.ts";
import { registerNotifyWatcherHooks } from "./notify_watcher.ts";
import { CollectionNameOTPs, OTP } from "./otp_model.ts";
import {
  DeleteAllOTPsByRecord as DeleteAllOTPsByRecordQuery,
  DeleteExpiredOTPs as DeleteExpiredOTPsQuery,
  FindAllOTPsByCollection as FindAllOTPsByCollectionQuery,
  FindAllOTPsByRecord as FindAllOTPsByRecordQuery,
  FindOTPById as FindOTPByIdQuery,
} from "./otp_query.ts";
import { RecordFieldResolver } from "./record_field_resolver.ts";
import {
  FieldNameEmail,
  FieldNamePassword,
  Record as RecordModel,
  type RecordData,
  RecordModelTypeHookTag,
} from "./record_model.ts";
import { registerSuperuserHooks } from "./record_model_superusers.ts";
import type { RecordProxy } from "./record_proxy.ts";
import { buildRecordFilterExpr, combineSqlExprs, RecordQuery, type RecordQueryFilter } from "./record_query.ts";
import {
  type ExpandFetchFunc,
  expandRecord as expandRecordHelper,
  expandRecords as expandRecordsHelper,
} from "./record_query_expand.ts";
import {
  TokenClaimCollectionId,
  TokenClaimId,
  TokenClaimType,
  TokenTypeAuth,
  TokenTypeEmailChange,
  TokenTypeFile,
  TokenTypePasswordReset,
  TokenTypeVerification,
} from "./record_tokens.ts";
import { ParamsKeySettings, ParamsTableName, Settings } from "./settings_model.ts";
import { ReloadSettings as ReloadSettingsHelper, ReloadSettingsAsync as ReloadSettingsAsyncHelper } from "./settings_query.ts";
import { Store, StoreKeyActiveBackup } from "./store.ts";
import { execve } from "./syscall.ts";
import { NormalizeUniqueIndexError } from "./validators/db.ts";
import {
  CreateViewFields,
  CreateViewFieldsSync,
  DeleteView,
  DryRunView,
  FindRecordByViewFile as findRecordByViewFile,
  SaveView,
  SaveViewSync,
} from "./view.ts";

// BaseAppConfig defines a BaseApp configuration option.
export type BaseAppConfig = {
  dataDir?: string;
  encryptionEnv?: string;
  isDev?: boolean;
};

export { LocalAutocertCacheDirName, LocalBackupsDirName, LocalStorageDirName, LocalTempDirName };

type PreparedRunStatement = {
  run: (...bindings: SQLQueryBindings[]) => unknown;
};

type DatabaseContext = {
  activeDb?: DbxDatabase;
  mainTxDb?: DbxDatabase;
  auxTxDb?: DbxDatabase;
  txInfo?: TxAppInfo;
  mainTxInfo?: TxAppInfo;
  auxTxInfo?: TxAppInfo;
};

type TransactionDatabases = {
  main: DbxDatabase | null;
  auxiliary: DbxDatabase | null;
};

// PocketBun-only: cache record write prepared statements by db+shape to avoid repeated SQL parsing.
const recordWriteStmtCache = new WeakMap<DbxDatabase, Map<string, PreparedRunStatement>>();
const systemHookIdRecord = "__pbRecordSystemHook__";

function getPreparedRecordWriteStmt(db: DbxDatabase, key: string, createSql: () => string): PreparedRunStatement {
  let cache = recordWriteStmtCache.get(db);
  if (!cache) {
    cache = new Map();
    recordWriteStmtCache.set(db, cache);
  }

  const cached = cache.get(key);
  if (cached) {
    return cached;
  }

  const statement = db.prepare(createSql()) as unknown as PreparedRunStatement;
  cache.set(key, statement);
  return statement;
}

// BaseApp implements core.App and defines the base PocketBase app structure.
export class BaseApp implements App {
  #ctx: unknown = baseAppContext;
  #contextOwner: BaseApp | null = null;
  #contextDatabases = new Map<DbxDatabase, DbxDatabase>();
  // Keep the hooks together to make app shallow copying lighter.
  #hooks = {
    onBootstrap: new Hook<BootstrapEvent>(),
    onBootstrapClear: new Hook<BootstrapEvent>(),
    onServe: new Hook<ServeEvent>(),
    onTerminate: new Hook<TerminateEvent>(),
    onCollectionsListRequest: new Hook<CollectionsListRequestEvent>(),
    onCollectionViewRequest: new Hook<CollectionRequestEvent>(),
    onCollectionCreateRequest: new Hook<CollectionRequestEvent>(),
    onCollectionUpdateRequest: new Hook<CollectionRequestEvent>(),
    onCollectionDeleteRequest: new Hook<CollectionRequestEvent>(),
    onCollectionsImportRequest: new Hook<CollectionsImportRequestEvent>(),
    onBatchRequest: new Hook<BatchRequestEvent>(),
    onRealtimeConnectRequest: new Hook<RealtimeConnectRequestEvent>(),
    onRealtimeMessageSend: new Hook<RealtimeMessageEvent>(),
    onRealtimeSubscribeRequest: new Hook<RealtimeSubscribeRequestEvent>(),
    onModelCreate: new Hook<ModelEvent>(),
    onModelCreateExecute: new Hook<ModelEvent>(),
    onModelAfterCreateSuccess: new Hook<ModelEvent>(),
    onModelAfterCreateError: new Hook<ModelErrorEvent>(),
    onModelUpdate: new Hook<ModelEvent>(),
    onModelUpdateExecute: new Hook<ModelEvent>(),
    onModelAfterUpdateSuccess: new Hook<ModelEvent>(),
    onModelAfterUpdateError: new Hook<ModelErrorEvent>(),
    onModelValidate: new Hook<ModelEvent>(),
    onModelDelete: new Hook<ModelEvent>(),
    onModelDeleteExecute: new Hook<ModelEvent>(),
    onModelAfterDeleteSuccess: new Hook<ModelEvent>(),
    onModelAfterDeleteError: new Hook<ModelErrorEvent>(),
    onRecordValidate: new Hook<RecordEvent>(),
    onRecordCreate: new Hook<RecordEvent>(),
    onRecordCreateExecute: new Hook<RecordEvent>(),
    onRecordAfterCreateSuccess: new Hook<RecordEvent>(),
    onRecordAfterCreateError: new Hook<RecordErrorEvent>(),
    onRecordUpdate: new Hook<RecordEvent>(),
    onRecordUpdateExecute: new Hook<RecordEvent>(),
    onRecordAfterUpdateSuccess: new Hook<RecordEvent>(),
    onRecordAfterUpdateError: new Hook<RecordErrorEvent>(),
    onRecordDelete: new Hook<RecordEvent>(),
    onRecordDeleteExecute: new Hook<RecordEvent>(),
    onRecordAfterDeleteSuccess: new Hook<RecordEvent>(),
    onRecordAfterDeleteError: new Hook<RecordErrorEvent>(),
    onRecordEnrich: new Hook<RecordEnrichEvent>(),
    onRecordAuthWithPasswordRequest: new Hook<RecordAuthWithPasswordRequestEvent>(),
    onRecordAuthWithOAuth2Request: new Hook<RecordAuthWithOAuth2RequestEvent>(),
    onRecordAuthWithOTPRequest: new Hook<RecordAuthWithOTPRequestEvent>(),
    onRecordAuthRequest: new Hook<RecordAuthRequestEvent>(),
    onRecordAuthRefreshRequest: new Hook<RecordAuthRefreshRequestEvent>(),
    onRecordCreateOTPRequest: new Hook<RecordCreateOTPRequestEvent>(),
    onRecordRequestPasswordResetRequest: new Hook<RecordRequestPasswordResetRequestEvent>(),
    onRecordConfirmPasswordResetRequest: new Hook<RecordConfirmPasswordResetRequestEvent>(),
    onRecordRequestVerificationRequest: new Hook<RecordRequestVerificationRequestEvent>(),
    onRecordConfirmVerificationRequest: new Hook<RecordConfirmVerificationRequestEvent>(),
    onRecordRequestEmailChangeRequest: new Hook<RecordRequestEmailChangeRequestEvent>(),
    onRecordConfirmEmailChangeRequest: new Hook<RecordConfirmEmailChangeRequestEvent>(),
    onRecordsListRequest: new Hook<RecordsListRequestEvent>(),
    onRecordViewRequest: new Hook<RecordRequestEvent>(),
    onRecordCreateRequest: new Hook<RecordRequestEvent>(),
    onRecordUpdateRequest: new Hook<RecordRequestEvent>(),
    onRecordDeleteRequest: new Hook<RecordRequestEvent>(),
    onSettingsListRequest: new Hook<SettingsListRequestEvent>(),
    onSettingsUpdateRequest: new Hook<SettingsUpdateRequestEvent>(),
    onSettingsReload: new Hook<SettingsReloadEvent>(),
    onBackupCreate: new Hook<BackupEvent>(),
    onBackupRestore: new Hook<BackupEvent>(),
    onFileDownloadRequest: new Hook<FileDownloadRequestEvent>(),
    onFileTokenRequest: new Hook<FileTokenRequestEvent>(),
    onMailerSend: new Hook<MailerEvent>(),
    onMailerRecordAuthAlertSend: new Hook<MailerRecordEvent>(),
    onMailerRecordPasswordResetSend: new Hook<MailerRecordEvent>(),
    onMailerRecordVerificationSend: new Hook<MailerRecordEvent>(),
    onMailerRecordEmailChangeSend: new Hook<MailerRecordEvent>(),
    onMailerRecordOTPSend: new Hook<MailerRecordEvent>(),
    onFilesystemNewWriter: new Hook<FilesystemNewWriterEvent>(),
    onFilesystemDelete: new Hook<FilesystemDeleteEvent>(),
    onCollectionValidate: new Hook<CollectionEvent>(),
    onCollectionCreate: new Hook<CollectionEvent>(),
    onCollectionCreateExecute: new Hook<CollectionEvent>(),
    onCollectionAfterCreateSuccess: new Hook<CollectionEvent>(),
    onCollectionAfterCreateError: new Hook<CollectionErrorEvent>(),
    onCollectionUpdate: new Hook<CollectionEvent>(),
    onCollectionUpdateExecute: new Hook<CollectionEvent>(),
    onCollectionAfterUpdateSuccess: new Hook<CollectionEvent>(),
    onCollectionAfterUpdateError: new Hook<CollectionErrorEvent>(),
    onCollectionDelete: new Hook<CollectionEvent>(),
    onCollectionDeleteExecute: new Hook<CollectionEvent>(),
    onCollectionAfterDeleteSuccess: new Hook<CollectionEvent>(),
    onCollectionAfterDeleteError: new Hook<CollectionErrorEvent>(),
  };
  #dataDir: string;
  #encryptionEnv: string;
  #settings: Settings;
  #store: Store<string, unknown>;
  #cron: Cron;
  #subscriptionsBroker: Broker;
  #isDev: boolean;
  #bootstrapped = false;
  #db: DbxDatabase | null = null;
  #auxDb: DbxDatabase | null = null;
  #transactionDbs: TransactionDatabases = { main: null, auxiliary: null };
  // PocketBun deviation: Go shallow-clones a transaction app. Async-local state
  // provides the same isolation without duplicating this class's private hooks.
  #databaseContext = new AsyncLocalStorage<DatabaseContext>();
  #logger: Logger;
  #logWriter: LogWriter | null = null;
  #hooksEnabled = false;
  // app event hooks
  // collection API event hooks
  // batch API event hooks
  // realtime API event hooks
  // db model hooks
  // db record hooks
  // record auth API event hooks
  // record crud API event hooks
  // settings event hooks
  // app event hooks
  // file api event hooks
  // mailer event hooks
  // Internal filesystem hooks are intentionally not part of the public hook API.
  // db collection hooks

  declare cron: BaseApp["Cron"];
  declare isDev: BaseApp["IsDev"];
  declare subscriptionsBroker: BaseApp["SubscriptionsBroker"];
  declare logger: BaseApp["Logger"];
  declare modelQuery: BaseApp["ModelQuery"];
  declare auxModelQuery: BaseApp["AuxModelQuery"];
  declare collectionQuery: BaseApp["CollectionQuery"];
  declare logQuery: BaseApp["LogQuery"];
  declare findLogById: BaseApp["FindLogById"];
  declare countLogs: BaseApp["CountLogs"];
  declare logsStats: BaseApp["LogsStats"];
  declare deleteOldLogs: BaseApp["DeleteOldLogs"];
  declare txInfo: BaseApp["TxInfo"];
  declare newMailClient: BaseApp["NewMailClient"];
  declare newFilesystem: BaseApp["NewFilesystem"];
  declare newFilesystemAsync: NonNullable<BaseApp["NewFilesystemAsync"]>;
  declare newBackupsFilesystem: BaseApp["NewBackupsFilesystem"];
  declare newBackupsFilesystemAsync: NonNullable<BaseApp["NewBackupsFilesystemAsync"]>;
  declare createBackup: BaseApp["CreateBackup"];
  declare restoreBackup: BaseApp["RestoreBackup"];
  declare restart: BaseApp["Restart"];
  declare restartAsync: NonNullable<BaseApp["RestartAsync"]>;
  declare save: BaseApp["Save"];
  declare saveNoValidate: BaseApp["SaveNoValidate"];
  declare saveSync: BaseApp["SaveSync"];
  declare saveNoValidateSync: BaseApp["SaveNoValidateSync"];
  declare auxSave: BaseApp["AuxSave"];
  declare auxSaveNoValidate: BaseApp["AuxSaveNoValidate"];
  declare auxSaveSync: BaseApp["AuxSaveSync"];
  declare auxSaveNoValidateSync: BaseApp["AuxSaveNoValidateSync"];
  declare delete: BaseApp["Delete"];
  declare deleteSync: BaseApp["DeleteSync"];
  declare auxDelete: BaseApp["AuxDelete"];
  declare auxDeleteSync: BaseApp["AuxDeleteSync"];
  declare validate: BaseApp["Validate"];
  declare validateSync: BaseApp["ValidateSync"];
  declare runInTransaction: BaseApp["RunInTransaction"];
  declare runInTransactionSync: BaseApp["RunInTransactionSync"];
  declare runInTransactionAsync: BaseApp["RunInTransactionAsync"];
  declare auxRunInTransaction: BaseApp["AuxRunInTransaction"];
  declare auxRunInTransactionSync: BaseApp["AuxRunInTransactionSync"];
  declare isTransactional: BaseApp["IsTransactional"];
  declare unsafeWithoutHooks: BaseApp["UnsafeWithoutHooks"];
  declare recordQuery: BaseApp["RecordQuery"];
  declare findAllCollections: BaseApp["FindAllCollections"];
  declare reloadCachedCollections: BaseApp["ReloadCachedCollections"];
  declare findCachedCollectionByNameOrId: BaseApp["FindCachedCollectionByNameOrId"];
  declare findCollectionReferences: BaseApp["FindCollectionReferences"];
  declare findCachedCollectionReferences: BaseApp["FindCachedCollectionReferences"];
  declare hasTable: BaseApp["HasTable"];
  declare findRecordByViewFile: BaseApp["FindRecordByViewFile"];
  declare findRecordsByIds: BaseApp["FindRecordsByIds"];
  declare findAllRecords: BaseApp["FindAllRecords"];
  declare findFirstRecordByData: BaseApp["FindFirstRecordByData"];
  declare findRecordsByFilter: BaseApp["FindRecordsByFilter"];
  declare countRecords: BaseApp["CountRecords"];
  declare expandRecord: BaseApp["ExpandRecord"];
  declare expandRecords: BaseApp["ExpandRecords"];
  declare canAccessRecord: BaseApp["CanAccessRecord"];
  declare findAuthRecordByEmail: BaseApp["FindAuthRecordByEmail"];
  declare findAllExternalAuthsByRecord: BaseApp["FindAllExternalAuthsByRecord"];
  declare findAllExternalAuthsByCollection: BaseApp["FindAllExternalAuthsByCollection"];
  declare findFirstExternalAuthByExpr: BaseApp["FindFirstExternalAuthByExpr"];
  declare deleteAllExternalAuthsByRecord: BaseApp["DeleteAllExternalAuthsByRecord"];
  declare findAllOTPsByRecord: BaseApp["FindAllOTPsByRecord"];
  declare findAllOTPsByCollection: BaseApp["FindAllOTPsByCollection"];
  declare findOTPById: BaseApp["FindOTPById"];
  declare deleteAllOTPsByRecord: BaseApp["DeleteAllOTPsByRecord"];
  declare deleteExpiredOTPs: BaseApp["DeleteExpiredOTPs"];
  declare findAllMFAsByRecord: BaseApp["FindAllMFAsByRecord"];
  declare findAllMFAsByCollection: BaseApp["FindAllMFAsByCollection"];
  declare findMFAById: BaseApp["FindMFAById"];
  declare deleteAllMFAsByRecord: BaseApp["DeleteAllMFAsByRecord"];
  declare deleteExpiredMFAs: BaseApp["DeleteExpiredMFAs"];
  declare findAllAuthOriginsByRecord: BaseApp["FindAllAuthOriginsByRecord"];
  declare findAllAuthOriginsByCollection: BaseApp["FindAllAuthOriginsByCollection"];
  declare findAuthOriginById: BaseApp["FindAuthOriginById"];
  declare findAuthOriginByRecordAndFingerprint: BaseApp["FindAuthOriginByRecordAndFingerprint"];
  declare deleteAllAuthOriginsByRecord: BaseApp["DeleteAllAuthOriginsByRecord"];
  declare truncateCollection: BaseApp["TruncateCollection"];
  declare importCollectionsByMarshaledJSON: BaseApp["ImportCollectionsByMarshaledJSON"];
  declare importCollectionsByMarshaledJSONSync: BaseApp["ImportCollectionsByMarshaledJSONSync"];
  declare importCollections: BaseApp["ImportCollections"];
  declare importCollectionsSync: BaseApp["ImportCollectionsSync"];
  declare syncRecordTableSchema: BaseApp["SyncRecordTableSchema"];
  declare syncRecordTableSchemaSync: BaseApp["SyncRecordTableSchemaSync"];
  declare deleteView: BaseApp["DeleteView"];
  declare saveView: BaseApp["SaveView"];
  declare saveViewSync: BaseApp["SaveViewSync"];
  declare createViewFields: BaseApp["CreateViewFields"];
  declare createViewFieldsSync: BaseApp["CreateViewFieldsSync"];
  declare dryRunView: BaseApp["DryRunView"];
  declare tableInfo: BaseApp["TableInfo"];
  declare tableColumns: BaseApp["TableColumns"];
  declare tableIndexes: BaseApp["TableIndexes"];
  declare deleteTable: BaseApp["DeleteTable"];
  declare vacuum: BaseApp["Vacuum"];
  declare auxVacuum: BaseApp["AuxVacuum"];
  declare isCollectionNameUnique: BaseApp["IsCollectionNameUnique"];

  constructor(config: BaseAppConfig = {}) {
    this.#dataDir = config.dataDir ?? "pb_data";
    this.#encryptionEnv = config.encryptionEnv ?? "";
    this.#isDev = config.isDev ?? false;
    this.#settings = new Settings();
    this.#store = new Store();
    this.#cron = new Cron();
    this.#subscriptionsBroker = new Broker();
    this.#logger = slog.Default();
    this.resetHooks();

    this.registerBaseHooks();
    this.registerSettingsHooks();
    this.registerAutobackupHooks();
    this.registerCollectionHooks();
    this.registerRecordHooks();
    this.registerSuperuserHooks();
    this.registerOTPHooks();
    this.registerMFAHooks();
    this.registerExternalAuthHooks();
    this.registerAuthOriginHooks();
    this.registerNotifyWatcherHooks();
    this.#hooksEnabled = true;
  }

  // resetHooks initializes all app hook handlers.
  private resetHooks(): void {
    this.#hooksEnabled = false;
    this.#hooks = { ...this.#hooks };
    this.#hooks.onBootstrap = new Hook();
    this.#hooks.onBootstrapClear = new Hook();
    this.#hooks.onServe = new Hook();
    this.#hooks.onTerminate = new Hook();
    this.#hooks.onCollectionsListRequest = new Hook();
    this.#hooks.onCollectionViewRequest = new Hook();
    this.#hooks.onCollectionCreateRequest = new Hook();
    this.#hooks.onCollectionUpdateRequest = new Hook();
    this.#hooks.onCollectionDeleteRequest = new Hook();
    this.#hooks.onCollectionsImportRequest = new Hook();
    this.#hooks.onBatchRequest = new Hook();
    this.#hooks.onRealtimeConnectRequest = new Hook();
    this.#hooks.onRealtimeMessageSend = new Hook();
    this.#hooks.onRealtimeSubscribeRequest = new Hook();
    this.#hooks.onModelCreate = new Hook();
    this.#hooks.onModelCreateExecute = new Hook();
    this.#hooks.onModelAfterCreateSuccess = new Hook();
    this.#hooks.onModelAfterCreateError = new Hook();
    this.#hooks.onModelUpdate = new Hook();
    this.#hooks.onModelUpdateExecute = new Hook();
    this.#hooks.onModelAfterUpdateSuccess = new Hook();
    this.#hooks.onModelAfterUpdateError = new Hook();
    this.#hooks.onModelValidate = new Hook();
    this.#hooks.onModelDelete = new Hook();
    this.#hooks.onModelDeleteExecute = new Hook();
    this.#hooks.onModelAfterDeleteSuccess = new Hook();
    this.#hooks.onModelAfterDeleteError = new Hook();
    this.#hooks.onRecordValidate = new Hook();
    this.#hooks.onRecordCreate = new Hook();
    this.#hooks.onRecordCreateExecute = new Hook();
    this.#hooks.onRecordAfterCreateSuccess = new Hook();
    this.#hooks.onRecordAfterCreateError = new Hook();
    this.#hooks.onRecordUpdate = new Hook();
    this.#hooks.onRecordUpdateExecute = new Hook();
    this.#hooks.onRecordAfterUpdateSuccess = new Hook();
    this.#hooks.onRecordAfterUpdateError = new Hook();
    this.#hooks.onRecordDelete = new Hook();
    this.#hooks.onRecordDeleteExecute = new Hook();
    this.#hooks.onRecordAfterDeleteSuccess = new Hook();
    this.#hooks.onRecordAfterDeleteError = new Hook();
    this.#hooks.onRecordEnrich = new Hook();
    this.#hooks.onRecordAuthWithPasswordRequest = new Hook();
    this.#hooks.onRecordAuthWithOAuth2Request = new Hook();
    this.#hooks.onRecordAuthWithOTPRequest = new Hook();
    this.#hooks.onRecordAuthRequest = new Hook();
    this.#hooks.onRecordAuthRefreshRequest = new Hook();
    this.#hooks.onRecordCreateOTPRequest = new Hook();
    this.#hooks.onRecordRequestPasswordResetRequest = new Hook();
    this.#hooks.onRecordConfirmPasswordResetRequest = new Hook();
    this.#hooks.onRecordRequestVerificationRequest = new Hook();
    this.#hooks.onRecordConfirmVerificationRequest = new Hook();
    this.#hooks.onRecordRequestEmailChangeRequest = new Hook();
    this.#hooks.onRecordConfirmEmailChangeRequest = new Hook();
    this.#hooks.onRecordsListRequest = new Hook();
    this.#hooks.onRecordViewRequest = new Hook();
    this.#hooks.onRecordCreateRequest = new Hook();
    this.#hooks.onRecordUpdateRequest = new Hook();
    this.#hooks.onRecordDeleteRequest = new Hook();
    this.#hooks.onSettingsListRequest = new Hook();
    this.#hooks.onSettingsUpdateRequest = new Hook();
    this.#hooks.onSettingsReload = new Hook();
    this.#hooks.onBackupCreate = new Hook();
    this.#hooks.onBackupRestore = new Hook();
    this.#hooks.onFileDownloadRequest = new Hook();
    this.#hooks.onFileTokenRequest = new Hook();
    this.#hooks.onMailerSend = new Hook();
    this.#hooks.onMailerRecordAuthAlertSend = new Hook();
    this.#hooks.onMailerRecordPasswordResetSend = new Hook();
    this.#hooks.onMailerRecordVerificationSend = new Hook();
    this.#hooks.onMailerRecordEmailChangeSend = new Hook();
    this.#hooks.onMailerRecordOTPSend = new Hook();
    this.#hooks.onFilesystemNewWriter = new Hook();
    this.#hooks.onFilesystemDelete = new Hook();
    this.#hooks.onCollectionValidate = new Hook();
    this.#hooks.onCollectionCreate = new Hook();
    this.#hooks.onCollectionCreateExecute = new Hook();
    this.#hooks.onCollectionAfterCreateSuccess = new Hook();
    this.#hooks.onCollectionAfterCreateError = new Hook();
    this.#hooks.onCollectionUpdate = new Hook();
    this.#hooks.onCollectionUpdateExecute = new Hook();
    this.#hooks.onCollectionAfterUpdateSuccess = new Hook();
    this.#hooks.onCollectionAfterUpdateError = new Hook();
    this.#hooks.onCollectionDelete = new Hook();
    this.#hooks.onCollectionDeleteExecute = new Hook();
    this.#hooks.onCollectionAfterDeleteSuccess = new Hook();
    this.#hooks.onCollectionAfterDeleteError = new Hook();
  }

  dataDir(): string {
    return this.#dataDir;
  }

  DataDir(): string {
    return this.dataDir();
  }

  encryptionEnv(): string {
    return this.#encryptionEnv;
  }

  EncryptionEnv(): string {
    return this.encryptionEnv();
  }

  settings(): Settings {
    return this.#settings;
  }

  store(): Store<string, unknown> {
    return this.#store;
  }

  Cron(): Cron {
    return this.#cron;
  }

  IsDev(): boolean {
    return this.#isDev;
  }

  SubscriptionsBroker(): Broker {
    return this.#subscriptionsBroker;
  }

  Logger(): Logger {
    return this.#logger;
  }

  ModelQuery(model: { TableName: () => string }): SelectQuery {
    return new SelectQuery(this.db(), model.TableName());
  }

  AuxModelQuery(model: { TableName: () => string }): SelectQuery {
    return new SelectQuery(this.auxDb(), model.TableName());
  }

  CollectionQuery(): SelectQuery {
    return CollectionQueryHelper(this);
  }

  LogQuery(): SelectQuery {
    return logQuery(this);
  }

  FindLogById(id: string) {
    return findLogById(this, id);
  }

  // CountLogs returns the total number of log entries.
  CountLogs(...optExprs: Array<SqlExpr | null | undefined>): number {
    return countLogs(this, ...optExprs);
  }

  LogsStats(expr: SqlExpr | null): LogsStatsItem[] {
    return logsStats(this, expr);
  }

  DeleteOldLogs(createdBefore: Date): Error | null {
    return deleteOldLogs(this, createdBefore);
  }

  OnBootstrapClear(): Hook<BootstrapEvent> {
    return this.#hooks.onBootstrapClear;
  }

  OnBootstrap(): Hook<BootstrapEvent> {
    return this.#hooks.onBootstrap;
  }

  OnServe(): Hook<ServeEvent> {
    return this.#hooks.onServe;
  }

  OnTerminate(): Hook<TerminateEvent> {
    return this.#hooks.onTerminate;
  }

  OnCollectionsListRequest(): Hook<CollectionsListRequestEvent> {
    return this.#hooks.onCollectionsListRequest;
  }

  OnCollectionViewRequest(): Hook<CollectionRequestEvent> {
    return this.#hooks.onCollectionViewRequest;
  }

  OnCollectionCreateRequest(): Hook<CollectionRequestEvent> {
    return this.#hooks.onCollectionCreateRequest;
  }

  OnCollectionUpdateRequest(): Hook<CollectionRequestEvent> {
    return this.#hooks.onCollectionUpdateRequest;
  }

  OnCollectionDeleteRequest(): Hook<CollectionRequestEvent> {
    return this.#hooks.onCollectionDeleteRequest;
  }

  OnCollectionsImportRequest(): Hook<CollectionsImportRequestEvent> {
    return this.#hooks.onCollectionsImportRequest;
  }

  OnBatchRequest(): Hook<BatchRequestEvent> {
    return this.#hooks.onBatchRequest;
  }

  OnRealtimeConnectRequest(): Hook<RealtimeConnectRequestEvent> {
    return this.#hooks.onRealtimeConnectRequest;
  }

  OnRealtimeMessageSend(): Hook<RealtimeMessageEvent> {
    return this.#hooks.onRealtimeMessageSend;
  }

  OnRealtimeSubscribeRequest(): Hook<RealtimeSubscribeRequestEvent> {
    return this.#hooks.onRealtimeSubscribeRequest;
  }

  OnSettingsListRequest(): Hook<SettingsListRequestEvent> {
    return this.#hooks.onSettingsListRequest;
  }

  OnSettingsUpdateRequest(): Hook<SettingsUpdateRequestEvent> {
    return this.#hooks.onSettingsUpdateRequest;
  }

  OnModelCreate(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelCreate, ...tags);
  }

  OnModelCreateExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelCreateExecute, ...tags);
  }

  OnModelAfterCreateSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelAfterCreateSuccess, ...tags);
  }

  OnModelAfterCreateError(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelErrorEvent>> {
    return NewTaggedHook(this.#hooks.onModelAfterCreateError, ...tags);
  }

  OnModelUpdate(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelUpdate, ...tags);
  }

  OnModelUpdateExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelUpdateExecute, ...tags);
  }

  OnModelAfterUpdateSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelAfterUpdateSuccess, ...tags);
  }

  OnModelAfterUpdateError(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelErrorEvent>> {
    return NewTaggedHook(this.#hooks.onModelAfterUpdateError, ...tags);
  }

  OnModelValidate(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelValidate, ...tags);
  }

  OnModelDelete(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelDelete, ...tags);
  }

  OnModelDeleteExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelDeleteExecute, ...tags);
  }

  OnModelAfterDeleteSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelEvent>> {
    return NewTaggedHook(this.#hooks.onModelAfterDeleteSuccess, ...tags);
  }

  OnModelAfterDeleteError(tags: string[] = []): ReturnType<typeof NewTaggedHook<ModelErrorEvent>> {
    return NewTaggedHook(this.#hooks.onModelAfterDeleteError, ...tags);
  }

  OnRecordValidate(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordValidate, ...tags);
  }

  OnRecordCreate(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordCreate, ...tags);
  }

  OnRecordCreateExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordCreateExecute, ...tags);
  }

  OnRecordAfterCreateSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAfterCreateSuccess, ...tags);
  }

  OnRecordAfterCreateError(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordErrorEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAfterCreateError, ...tags);
  }

  OnRecordUpdate(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordUpdate, ...tags);
  }

  OnRecordUpdateExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordUpdateExecute, ...tags);
  }

  OnRecordAfterUpdateSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAfterUpdateSuccess, ...tags);
  }

  OnRecordAfterUpdateError(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordErrorEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAfterUpdateError, ...tags);
  }

  OnRecordDelete(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordDelete, ...tags);
  }

  OnRecordDeleteExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordDeleteExecute, ...tags);
  }

  OnRecordAfterDeleteSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAfterDeleteSuccess, ...tags);
  }

  OnRecordAfterDeleteError(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordErrorEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAfterDeleteError, ...tags);
  }

  OnRecordEnrich(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordEnrichEvent>> {
    return NewTaggedHook(this.#hooks.onRecordEnrich, ...tags);
  }

  OnRecordAuthWithPasswordRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordAuthWithPasswordRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAuthWithPasswordRequest, ...tags);
  }

  OnRecordAuthWithOAuth2Request(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordAuthWithOAuth2RequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAuthWithOAuth2Request, ...tags);
  }

  OnRecordAuthWithOTPRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordAuthWithOTPRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAuthWithOTPRequest, ...tags);
  }

  OnRecordsListRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordsListRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordsListRequest, ...tags);
  }

  OnRecordViewRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordViewRequest, ...tags);
  }

  OnRecordCreateRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordCreateRequest, ...tags);
  }

  OnRecordUpdateRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordUpdateRequest, ...tags);
  }

  OnRecordDeleteRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordDeleteRequest, ...tags);
  }

  OnRecordAuthRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordAuthRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAuthRequest, ...tags);
  }

  OnRecordAuthRefreshRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordAuthRefreshRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordAuthRefreshRequest, ...tags);
  }

  OnRecordCreateOTPRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordCreateOTPRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordCreateOTPRequest, ...tags);
  }

  OnRecordRequestOTPRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<RecordCreateOTPRequestEvent>> {
    return this.OnRecordCreateOTPRequest(tags);
  }

  OnRecordRequestPasswordResetRequest(
    tags: string[] = [],
  ): ReturnType<typeof NewTaggedHook<RecordRequestPasswordResetRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordRequestPasswordResetRequest, ...tags);
  }

  OnRecordConfirmPasswordResetRequest(
    tags: string[] = [],
  ): ReturnType<typeof NewTaggedHook<RecordConfirmPasswordResetRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordConfirmPasswordResetRequest, ...tags);
  }

  OnRecordRequestVerificationRequest(
    tags: string[] = [],
  ): ReturnType<typeof NewTaggedHook<RecordRequestVerificationRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordRequestVerificationRequest, ...tags);
  }

  OnRecordConfirmVerificationRequest(
    tags: string[] = [],
  ): ReturnType<typeof NewTaggedHook<RecordConfirmVerificationRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordConfirmVerificationRequest, ...tags);
  }

  OnRecordRequestEmailChangeRequest(
    tags: string[] = [],
  ): ReturnType<typeof NewTaggedHook<RecordRequestEmailChangeRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordRequestEmailChangeRequest, ...tags);
  }

  OnRecordConfirmEmailChangeRequest(
    tags: string[] = [],
  ): ReturnType<typeof NewTaggedHook<RecordConfirmEmailChangeRequestEvent>> {
    return NewTaggedHook(this.#hooks.onRecordConfirmEmailChangeRequest, ...tags);
  }

  OnSettingsReload(): Hook<SettingsReloadEvent> {
    return this.#hooks.onSettingsReload;
  }

  OnBackupCreate(): Hook<BackupEvent> {
    return this.#hooks.onBackupCreate;
  }

  OnBackupRestore(): Hook<BackupEvent> {
    return this.#hooks.onBackupRestore;
  }

  OnFileDownloadRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<FileDownloadRequestEvent>> {
    return NewTaggedHook(this.#hooks.onFileDownloadRequest, ...tags);
  }

  OnFileTokenRequest(tags: string[] = []): ReturnType<typeof NewTaggedHook<FileTokenRequestEvent>> {
    return NewTaggedHook(this.#hooks.onFileTokenRequest, ...tags);
  }

  OnMailerSend(): Hook<MailerEvent> {
    return this.#hooks.onMailerSend;
  }

  OnMailerRecordAuthAlertSend(tags: string[] = []): ReturnType<typeof NewTaggedHook<MailerRecordEvent>> {
    return NewTaggedHook(this.#hooks.onMailerRecordAuthAlertSend, ...tags);
  }

  OnMailerRecordPasswordResetSend(tags: string[] = []): ReturnType<typeof NewTaggedHook<MailerRecordEvent>> {
    return NewTaggedHook(this.#hooks.onMailerRecordPasswordResetSend, ...tags);
  }

  OnMailerRecordVerificationSend(tags: string[] = []): ReturnType<typeof NewTaggedHook<MailerRecordEvent>> {
    return NewTaggedHook(this.#hooks.onMailerRecordVerificationSend, ...tags);
  }

  OnMailerRecordEmailChangeSend(tags: string[] = []): ReturnType<typeof NewTaggedHook<MailerRecordEvent>> {
    return NewTaggedHook(this.#hooks.onMailerRecordEmailChangeSend, ...tags);
  }

  OnMailerRecordOTPSend(tags: string[] = []): ReturnType<typeof NewTaggedHook<MailerRecordEvent>> {
    return NewTaggedHook(this.#hooks.onMailerRecordOTPSend, ...tags);
  }

  OnCollectionValidate(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionValidate, ...tags);
  }

  OnCollectionCreate(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionCreate, ...tags);
  }

  OnCollectionCreateExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionCreateExecute, ...tags);
  }

  OnCollectionAfterCreateSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionAfterCreateSuccess, ...tags);
  }

  OnCollectionAfterCreateError(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionErrorEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionAfterCreateError, ...tags);
  }

  OnCollectionUpdate(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionUpdate, ...tags);
  }

  OnCollectionUpdateExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionUpdateExecute, ...tags);
  }

  OnCollectionAfterUpdateSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionAfterUpdateSuccess, ...tags);
  }

  OnCollectionAfterUpdateError(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionErrorEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionAfterUpdateError, ...tags);
  }

  OnCollectionDelete(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionDelete, ...tags);
  }

  OnCollectionDeleteExecute(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionDeleteExecute, ...tags);
  }

  OnCollectionAfterDeleteSuccess(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionAfterDeleteSuccess, ...tags);
  }

  OnCollectionAfterDeleteError(tags: string[] = []): ReturnType<typeof NewTaggedHook<CollectionErrorEvent>> {
    return NewTaggedHook(this.#hooks.onCollectionAfterDeleteError, ...tags);
  }

  onBootstrapClear() {
    return this.OnBootstrapClear();
  }

  onBootstrap() {
    return this.OnBootstrap();
  }

  onServe() {
    return this.OnServe();
  }

  onTerminate() {
    return this.OnTerminate();
  }

  onCollectionsListRequest() {
    return this.OnCollectionsListRequest();
  }

  onCollectionViewRequest() {
    return this.OnCollectionViewRequest();
  }

  onCollectionCreateRequest() {
    return this.OnCollectionCreateRequest();
  }

  onCollectionUpdateRequest() {
    return this.OnCollectionUpdateRequest();
  }

  onCollectionDeleteRequest() {
    return this.OnCollectionDeleteRequest();
  }

  onCollectionsImportRequest() {
    return this.OnCollectionsImportRequest();
  }

  onBatchRequest() {
    return this.OnBatchRequest();
  }

  onRealtimeConnectRequest() {
    return this.OnRealtimeConnectRequest();
  }

  onRealtimeMessageSend() {
    return this.OnRealtimeMessageSend();
  }

  onRealtimeSubscribeRequest() {
    return this.OnRealtimeSubscribeRequest();
  }

  onSettingsListRequest() {
    return this.OnSettingsListRequest();
  }

  onSettingsUpdateRequest() {
    return this.OnSettingsUpdateRequest();
  }

  onModelCreate(...tags: string[]) {
    return this.OnModelCreate(tags);
  }

  onModelCreateExecute(...tags: string[]) {
    return this.OnModelCreateExecute(tags);
  }

  onModelAfterCreateSuccess(...tags: string[]) {
    return this.OnModelAfterCreateSuccess(tags);
  }

  onModelAfterCreateError(...tags: string[]) {
    return this.OnModelAfterCreateError(tags);
  }

  onModelUpdate(...tags: string[]) {
    return this.OnModelUpdate(tags);
  }

  onModelUpdateExecute(...tags: string[]) {
    return this.OnModelUpdateExecute(tags);
  }

  onModelAfterUpdateSuccess(...tags: string[]) {
    return this.OnModelAfterUpdateSuccess(tags);
  }

  onModelAfterUpdateError(...tags: string[]) {
    return this.OnModelAfterUpdateError(tags);
  }

  onModelValidate(...tags: string[]) {
    return this.OnModelValidate(tags);
  }

  onModelDelete(...tags: string[]) {
    return this.OnModelDelete(tags);
  }

  onModelDeleteExecute(...tags: string[]) {
    return this.OnModelDeleteExecute(tags);
  }

  onModelAfterDeleteSuccess(...tags: string[]) {
    return this.OnModelAfterDeleteSuccess(tags);
  }

  onModelAfterDeleteError(...tags: string[]) {
    return this.OnModelAfterDeleteError(tags);
  }

  onRecordValidate(...tags: string[]) {
    return this.OnRecordValidate(tags);
  }

  onRecordCreate(...tags: string[]) {
    return this.OnRecordCreate(tags);
  }

  onRecordCreateExecute(...tags: string[]) {
    return this.OnRecordCreateExecute(tags);
  }

  onRecordAfterCreateSuccess(...tags: string[]) {
    return this.OnRecordAfterCreateSuccess(tags);
  }

  onRecordAfterCreateError(...tags: string[]) {
    return this.OnRecordAfterCreateError(tags);
  }

  onRecordUpdate(...tags: string[]) {
    return this.OnRecordUpdate(tags);
  }

  onRecordUpdateExecute(...tags: string[]) {
    return this.OnRecordUpdateExecute(tags);
  }

  onRecordAfterUpdateSuccess(...tags: string[]) {
    return this.OnRecordAfterUpdateSuccess(tags);
  }

  onRecordAfterUpdateError(...tags: string[]) {
    return this.OnRecordAfterUpdateError(tags);
  }

  onRecordDelete(...tags: string[]) {
    return this.OnRecordDelete(tags);
  }

  onRecordDeleteExecute(...tags: string[]) {
    return this.OnRecordDeleteExecute(tags);
  }

  onRecordAfterDeleteSuccess(...tags: string[]) {
    return this.OnRecordAfterDeleteSuccess(tags);
  }

  onRecordAfterDeleteError(...tags: string[]) {
    return this.OnRecordAfterDeleteError(tags);
  }

  onRecordEnrich(...tags: string[]) {
    return this.OnRecordEnrich(tags);
  }

  onRecordAuthWithPasswordRequest(...tags: string[]) {
    return this.OnRecordAuthWithPasswordRequest(tags);
  }

  onRecordAuthWithOAuth2Request(...tags: string[]) {
    return this.OnRecordAuthWithOAuth2Request(tags);
  }

  onRecordAuthWithOTPRequest(...tags: string[]) {
    return this.OnRecordAuthWithOTPRequest(tags);
  }

  onRecordsListRequest(...tags: string[]) {
    return this.OnRecordsListRequest(tags);
  }

  onRecordViewRequest(...tags: string[]) {
    return this.OnRecordViewRequest(tags);
  }

  onRecordCreateRequest(...tags: string[]) {
    return this.OnRecordCreateRequest(tags);
  }

  onRecordUpdateRequest(...tags: string[]) {
    return this.OnRecordUpdateRequest(tags);
  }

  onRecordDeleteRequest(...tags: string[]) {
    return this.OnRecordDeleteRequest(tags);
  }

  onRecordAuthRequest(...tags: string[]) {
    return this.OnRecordAuthRequest(tags);
  }

  onRecordAuthRefreshRequest(...tags: string[]) {
    return this.OnRecordAuthRefreshRequest(tags);
  }

  onRecordCreateOTPRequest(...tags: string[]) {
    return this.OnRecordCreateOTPRequest(tags);
  }

  onRecordRequestOTPRequest(...tags: string[]) {
    return this.OnRecordRequestOTPRequest(tags);
  }

  onRecordRequestPasswordResetRequest(...tags: string[]) {
    return this.OnRecordRequestPasswordResetRequest(tags);
  }

  onRecordConfirmPasswordResetRequest(...tags: string[]) {
    return this.OnRecordConfirmPasswordResetRequest(tags);
  }

  onRecordRequestVerificationRequest(...tags: string[]) {
    return this.OnRecordRequestVerificationRequest(tags);
  }

  onRecordConfirmVerificationRequest(...tags: string[]) {
    return this.OnRecordConfirmVerificationRequest(tags);
  }

  onRecordRequestEmailChangeRequest(...tags: string[]) {
    return this.OnRecordRequestEmailChangeRequest(tags);
  }

  onRecordConfirmEmailChangeRequest(...tags: string[]) {
    return this.OnRecordConfirmEmailChangeRequest(tags);
  }

  onSettingsReload() {
    return this.OnSettingsReload();
  }

  onBackupCreate() {
    return this.OnBackupCreate();
  }

  onBackupRestore() {
    return this.OnBackupRestore();
  }

  onFileDownloadRequest(...tags: string[]) {
    return this.OnFileDownloadRequest(tags);
  }

  onFileTokenRequest(...tags: string[]) {
    return this.OnFileTokenRequest(tags);
  }

  onMailerSend() {
    return this.OnMailerSend();
  }

  onMailerRecordAuthAlertSend(...tags: string[]) {
    return this.OnMailerRecordAuthAlertSend(tags);
  }

  onMailerRecordPasswordResetSend(...tags: string[]) {
    return this.OnMailerRecordPasswordResetSend(tags);
  }

  onMailerRecordVerificationSend(...tags: string[]) {
    return this.OnMailerRecordVerificationSend(tags);
  }

  onMailerRecordEmailChangeSend(...tags: string[]) {
    return this.OnMailerRecordEmailChangeSend(tags);
  }

  onMailerRecordOTPSend(...tags: string[]) {
    return this.OnMailerRecordOTPSend(tags);
  }

  onCollectionValidate(...tags: string[]) {
    return this.OnCollectionValidate(tags);
  }

  onCollectionCreate(...tags: string[]) {
    return this.OnCollectionCreate(tags);
  }

  onCollectionCreateExecute(...tags: string[]) {
    return this.OnCollectionCreateExecute(tags);
  }

  onCollectionAfterCreateSuccess(...tags: string[]) {
    return this.OnCollectionAfterCreateSuccess(tags);
  }

  onCollectionAfterCreateError(...tags: string[]) {
    return this.OnCollectionAfterCreateError(tags);
  }

  onCollectionUpdate(...tags: string[]) {
    return this.OnCollectionUpdate(tags);
  }

  onCollectionUpdateExecute(...tags: string[]) {
    return this.OnCollectionUpdateExecute(tags);
  }

  onCollectionAfterUpdateSuccess(...tags: string[]) {
    return this.OnCollectionAfterUpdateSuccess(tags);
  }

  onCollectionAfterUpdateError(...tags: string[]) {
    return this.OnCollectionAfterUpdateError(tags);
  }

  onCollectionDelete(...tags: string[]) {
    return this.OnCollectionDelete(tags);
  }

  onCollectionDeleteExecute(...tags: string[]) {
    return this.OnCollectionDeleteExecute(tags);
  }

  onCollectionAfterDeleteSuccess(...tags: string[]) {
    return this.OnCollectionAfterDeleteSuccess(tags);
  }

  onCollectionAfterDeleteError(...tags: string[]) {
    return this.OnCollectionAfterDeleteError(tags);
  }

  // IsBootstrapped checks if the application was initialized
  // (aka. whether Bootstrap() was called).
  isBootstrapped(): boolean {
    return this.#bootstrapped;
  }

  // Bootstrap initializes the application
  // (aka. create data dir, open db connections, load settings, etc.).
  //
  // It calls ClearBootstrap() if the application was already bootstrapped.
  bootstrap(): void {
    const event = new BootstrapEvent(this);
    const result = this.OnBootstrap().Trigger(event, () => {
      // clear previous bootstrap state (if any)
      const cleared = this.clearBootstrap();
      const initialize = () => {
        mkdirSync(this.#dataDir, { recursive: true });

        // PocketBun perf deviation (behavior-compatible): keep DB bootstrap through DefaultDBConnect
        // to preserve PRAGMA tuning (WAL, synchronous, busy_timeout) used by benchmarks and production.
        this.#db = DefaultDBConnect(join(this.#dataDir, "data.db"));
        this.#auxDb = DefaultDBConnect(join(this.#dataDir, "auxiliary.db"));
        this.initDevSqlLogger();
        const loggerErr = this.initLogger();
        if (loggerErr) {
          return loggerErr;
        }
        if (runsClusterSingletons()) {
          try {
            this.runSystemMigrations();
          } catch (error) {
            return error as Error;
          }
        }
        const reloadErr = this.ReloadCachedCollections();
        if (reloadErr) {
          return reloadErr;
        }
        this.reloadSettings();
        if (runsClusterSingletons()) {
          try {
            rmSync(join(this.#dataDir, LocalTempDirName), { recursive: true, force: true });
          } catch {
            // ignore cleanup failures
          }
        }
        this.#bootstrapped = true;
        return null;
      };
      return cleared instanceof Promise ? cleared.then(initialize) : initialize();
    });

    const checkBootstrapped = () => {
      if (!this.isBootstrapped()) {
        this.Logger().Warn("OnBootstrap hook didn't fail but the app is still not bootstrapped - maybe missing e.Next()?");
      }
    };

    if (result instanceof Promise) {
      void result
        .then((err) => {
          if (err instanceof Error) throw err;
          checkBootstrapped();
        })
        .catch((err) => this.Logger().Error("Failed to bootstrap app", "error", err));
    } else if (result instanceof Error) {
      throw result;
    } else {
      checkBootstrapped();
    }
  }

  // bootstrapAsync is a PocketBun-only async alternative to bootstrap().
  async bootstrapAsync(): Promise<void> {
    const event = new BootstrapEvent(this);
    const result = this.OnBootstrap().Trigger(event, async () => {
      await this.clearBootstrap();
      await mkdir(this.#dataDir, { recursive: true });

      // PocketBun perf deviation (behavior-compatible): keep DB bootstrap through DefaultDBConnect
      // to preserve PRAGMA tuning (WAL, synchronous, busy_timeout) used by benchmarks and production.
      this.#db = DefaultDBConnect(join(this.#dataDir, "data.db"));
      this.#auxDb = DefaultDBConnect(join(this.#dataDir, "auxiliary.db"));
      this.initDevSqlLogger();
      const loggerErr = this.initLogger();
      if (loggerErr) {
        return loggerErr;
      }
      if (runsClusterSingletons()) {
        try {
          this.runSystemMigrations();
        } catch (error) {
          return error as Error;
        }
      }
      const reloadErr = this.ReloadCachedCollections();
      if (reloadErr) {
        return reloadErr;
      }
      await this.reloadSettingsAsync();
      if (runsClusterSingletons()) {
        try {
          await rm(join(this.#dataDir, LocalTempDirName), { recursive: true, force: true });
        } catch {
          // ignore cleanup failures
        }
      }
      this.#bootstrapped = true;
      return null;
    });

    const checkBootstrapped = () => {
      if (!this.isBootstrapped()) {
        this.Logger().Warn("OnBootstrap hook didn't fail but the app is still not bootstrapped - maybe missing e.Next()?");
      }
    };

    if (result instanceof Promise) {
      const err = await result;
      if (err) {
        throw err;
      }
      checkBootstrapped();
      return;
    }

    if (result instanceof Error) {
      throw result;
    }

    checkBootstrapped();
  }

  private initLogger(): Error | null {
    const flushDelayMs = 3000;
    let flushTimer: ReturnType<typeof setTimeout> | null = null;
    let stopped = false;
    const pendingWrites = new Set<Promise<Error | null>>();

    const handler = NewBatchHandler({
      Level: getLoggerMinLevel(this),
      BatchSize: 200,
      BeforeAddFunc: (_ctx, log) => {
        if (this.IsDev()) {
          printLog.fn(log);

          // manually check the log level and skip if necessary
          if (Number(log.Level) < this.settings().logs.minLevel) {
            return false;
          }
        }

        if (flushTimer) {
          clearTimeout(flushTimer);
        }
        if (!stopped) {
          flushTimer = setTimeout(() => {
            void handler.WriteAll({});
          }, flushDelayMs);
        }

        return this.settings().logs.maxDays > 0;
      },
      WriteFunc: (ctx, logs) => {
        // Worker persistence is already non-blocking, including inside AUX transactions.
        const write = writeLogs(logs);
        pendingWrites.add(write);
        void write.then(
          () => pendingWrites.delete(write),
          () => pendingWrites.delete(write),
        );
        // Don't wait inside an AUX transaction: it could hold the write lock
        // needed by the logger (pocketbase/pocketbase#7836).
        return (ctx as { [BlockKey]?: boolean } | null)?.[BlockKey] ? write : null;
      },
    });

    const writeLogs = async (logs: import("../tools/logger/log.ts").Log[]): Promise<Error | null> => {
      if (!this.isBootstrapped() || this.settings().logs.maxDays === 0) {
        return null;
      }
      // Deviation: offload log persistence to a worker to avoid blocking Bun's main thread.
      // Note: we don't batch logs in a transaction because it didn't improve throughput in Bun.
      const logWriter = this.getLogWriter();
      const runner = async (sql: string, values: SQLQueryBindings[]): Promise<Error | null> => await logWriter.run(sql, values);

      for (const entry of logs) {
        const model = new Log();
        model.MarkAsNew();
        model.id = GenerateDefaultRandomId();
        model.level = Number(entry.Level);
        model.message = entry.Message;
        model.data = entry.Data;
        model.created = ParseDateTime(entry.Time);

        const saveErr = await this.saveGenericModel(model, true, runner);
        if (saveErr && !isLogWriterClosed(saveErr)) {
          // eslint-disable-next-line no-console
          console.warn("Failed to write log", model, saveErr);
        }
      }

      return null;
    };

    this.#logger = slog.New(handler);

    // attempt to write all queued logs before clearing the application bootstrap state
    this.OnBootstrapClear().Bind({
      Id: "__pbAppLoggerFlushBeforeStop__",
      Priority: -999,
      Func: (event) => {
        stopped = true;
        if (flushTimer) {
          clearTimeout(flushTimer);
          flushTimer = null;
        }

        // extra precaution in case the hook was manually triggered inside an aux db transaction
        if (this.#databaseContext.getStore()?.auxTxInfo) {
          void handler.WriteAll({});
          return event.Next();
        }

        // Preserve synchronous cleanup when there is no worker or queued write.
        if (handler.logs.length === 0 && pendingWrites.size === 0 && !this.#logWriter) {
          return event.Next();
        }
        return (async () => {
          await handler.WriteAll({ [BlockKey]: true });
          await Promise.all(pendingWrites);
          if (this.#logWriter) {
            await this.#logWriter.close();
            this.#logWriter = null;
          }
          return event.Next();
        })();
      },
    });

    // reload log handler level (if initialized)
    this.OnSettingsReload().Bind({
      Id: "__pbAppLoggerOnSettingsReload__",
      Priority: -999,
      Func: (event) => {
        const result = event.Next();
        if (result instanceof Error) {
          return result;
        }
        if (result instanceof Promise) {
          return result.then((nextResult) => {
            if (nextResult instanceof Error) {
              return nextResult;
            }
            applySettingsLoggerReload(event.App);
            return null;
          });
        }

        applySettingsLoggerReload(event.App);

        return null;
      },
    });

    return null;
  }

  private getLogWriter(): LogWriter {
    if (!this.#logWriter) {
      this.#logWriter = new LogWriter(join(this.#dataDir, "auxiliary.db"));
    }
    return this.#logWriter;
  }

  private initDevSqlLogger(): void {
    if (!this.#isDev || !this.#db) {
      return;
    }

    this.applyDevSqlLogger(this.#db);
  }

  private applyDevSqlLogger(db: DbxDatabase): void {
    if (!this.#isDev) {
      return;
    }
    db.QueryLogFunc = (sql, durationMs = 0) => {
      printSQLLog(durationMs, sql);
    };
  }

  /** @deprecated Use clearBootstrap(). */
  resetBootstrapState(): void | Promise<void> {
    return this.clearBootstrap();
  }

  // ClearBootstrap releases the initialized core app resources
  // (closing db connections, stopping cron ticker, etc.).
  //
  // This method is no-op if the application is not bootstrapped yet.
  // PocketBun deviation: returns a Promise when hooks or worker log flushing are async.
  clearBootstrap(): void | Promise<void> {
    // Include resources opened by a bootstrap attempt that failed during migrations.
    if (!this.#db || !this.#auxDb) return;
    const result = this.OnBootstrapClear().Trigger(new BootstrapEvent(this), () => {
      const errors: unknown[] = [];
      for (const db of [this.#db, this.#auxDb, this.#transactionDbs.main, this.#transactionDbs.auxiliary]) {
        try {
          db?.close();
        } catch (error) {
          errors.push(error);
        }
      }
      this.#db = null;
      this.#auxDb = null;
      this.#transactionDbs.main = null;
      this.#transactionDbs.auxiliary = null;
      this.#bootstrapped = false;
      if (errors.length > 0) {
        return new AggregateError(
          errors,
          errors.map((error) => (error instanceof Error ? error.message : String(error))).join("\n"),
        );
      }
      return null;
    });
    const checkError = (error: unknown): void => {
      if (error instanceof Error) throw error;
    };
    return result instanceof Promise ? result.then(checkError) : checkError(result);
  }

  ClearBootstrap(): void | Promise<void> {
    return this.clearBootstrap();
  }

  IsTransactional(): boolean {
    return this.TxInfo() !== null;
  }

  private cloneWithSharedState(): BaseApp {
    const CloneCtor = this.constructor as typeof BaseApp;
    const clone = new CloneCtor({
      dataDir: this.#dataDir,
      encryptionEnv: this.#encryptionEnv,
      isDev: this.#isDev,
    });
    clone.#dataDir = this.#dataDir;
    clone.#encryptionEnv = this.#encryptionEnv;
    clone.#settings = this.#settings;
    clone.#store = this.#store;
    clone.#cron = this.#cron;
    clone.#subscriptionsBroker = this.#subscriptionsBroker;
    clone.#isDev = this.#isDev;
    clone.#bootstrapped = this.#bootstrapped;
    clone.#db = this.#db;
    clone.#auxDb = this.#auxDb;
    clone.#transactionDbs = this.#transactionDbs;
    clone.#databaseContext = this.#databaseContext;
    clone.#logger = this.#logger;
    clone.#ctx = this.#ctx;
    clone.#logWriter = this.#logWriter;
    clone.#hooks = this.#hooks;
    clone.#hooksEnabled = this.#hooksEnabled;
    return clone;
  }

  // Context returns the context associated with the current app instance.
  Context(): unknown {
    return this.#ctx;
  }
  context(): unknown {
    return this.Context();
  }

  // WithContext creates a new shallow copy of the current app with its context set to the given one.
  // The context groups the execution duration of queries, transactions and other app operations.
  // All queries from the new instance use this context; a context without a deadline has no limits.
  WithContext(ctx: unknown): App {
    const clone = this.cloneWithSharedState();
    clone.#ctx = ctx;
    clone.#contextOwner = this.#contextOwner ?? this;
    return clone;
  }
  withContext(ctx: unknown): App {
    return this.WithContext(ctx);
  }

  private contextDatabase(db: DbxDatabase): DbxDatabase {
    if (this.#ctx === baseAppContext || !db) return db;
    let wrapped = this.#contextDatabases.get(db);
    if (!wrapped) {
      wrapped = contextDBBuilder(db, this.#ctx);
      this.#contextDatabases.set(db, wrapped);
    }
    return wrapped;
  }

  UnsafeWithoutHooks(): App {
    const clone = this.cloneWithSharedState();
    clone.resetHooks();
    return clone;
  }

  // PocketBun deviation: migration app views skip user hooks while preserving
  // the synchronous system hooks required for schema persistence.
  ForMigrations(): App {
    const clone = this.cloneWithSharedState();
    clone.resetHooks();
    clone.registerSettingsHooks();
    clone.registerCollectionHooks();
    clone.#hooksEnabled = true;
    return clone;
  }

  forMigrations(): App {
    return this.ForMigrations();
  }

  db(): Database {
    const context = this.#databaseContext.getStore();
    return this.contextDatabase(context?.activeDb ?? context?.mainTxDb ?? this.#db!);
  }

  ConcurrentDB(): Database {
    return this.db();
  }

  concurrentDB(): Database {
    return this.ConcurrentDB();
  }

  NonconcurrentDB(): Database {
    const context = this.#databaseContext.getStore();
    return this.contextDatabase(context?.mainTxDb ?? this.transactionDb("main"));
  }

  nonconcurrentDB(): Database {
    return this.NonconcurrentDB();
  }

  AuxDB(): Database {
    return this.auxDb();
  }

  auxDB(): Database {
    return this.AuxDB();
  }

  auxDb(): Database {
    return this.contextDatabase(this.#databaseContext.getStore()?.auxTxDb ?? this.#auxDb!);
  }

  AuxConcurrentDB(): Database {
    return this.auxDb();
  }

  auxConcurrentDB(): Database {
    return this.AuxConcurrentDB();
  }

  AuxNonconcurrentDB(): Database {
    const context = this.#databaseContext.getStore();
    return this.contextDatabase(context?.auxTxDb ?? this.transactionDb("auxiliary"));
  }

  auxNonconcurrentDB(): Database {
    return this.AuxNonconcurrentDB();
  }

  TxInfo(): TxAppInfo | null {
    return this.#databaseContext.getStore()?.txInfo ?? null;
  }

  private transactionDb(kind: keyof TransactionDatabases): DbxDatabase {
    let db = this.#transactionDbs[kind];
    const source = kind === "main" ? this.#db : this.#auxDb;
    if (!db) {
      db = DefaultDBConnect(join(this.#dataDir, kind === "main" ? "data.db" : "auxiliary.db"));
      this.#transactionDbs[kind] = db;
    }
    db.QueryLogFunc = source?.QueryLogFunc;
    this.applyDevSqlLogger(db);
    return db;
  }

  private runWithTransactionContext<T>(kind: keyof TransactionDatabases, txInfo: TxAppInfo, fn: () => T): T {
    const context = this.#databaseContext.getStore() ?? {};
    if (kind === "main") {
      const db = context.mainTxDb ?? this.transactionDb("main");
      return this.#databaseContext.run({ ...context, activeDb: db, mainTxDb: db, txInfo, mainTxInfo: txInfo }, fn);
    }

    const db = context.auxTxDb ?? this.transactionDb("auxiliary");
    return this.#databaseContext.run({ ...context, auxTxDb: db, txInfo, auxTxInfo: txInfo }, fn);
  }

  auxHasTable(name: string): boolean {
    const row = this.auxDb()
      .query("select name from sqlite_master where type in ('table','view') and lower(name) = lower(?)")
      .get(name) as { name?: string } | undefined;
    return Boolean(row?.name);
  }

  AuxHasTable(name: string): boolean {
    return this.auxHasTable(name);
  }

  runAllMigrations(): void {
    const list = new MigrationsList();
    list.copy(SystemMigrations);
    list.copy(AppMigrations);
    new MigrationsRunner(this, list).up();
  }

  runSystemMigrations(): void {
    new MigrationsRunner(this, SystemMigrations).up();
  }

  runAppMigrations(): void {
    new MigrationsRunner(this, AppMigrations).up();
  }

  reloadSettings(): Error | null {
    const err = ReloadSettingsHelper(this);
    if (err) {
      this.Logger().Warn("Failed to reload settings", "error", err);
    }
    return err;
  }

  // reloadSettingsAsync is a PocketBun-only async alternative to reloadSettings().
  async reloadSettingsAsync(): Promise<Error | null> {
    const err = await ReloadSettingsAsyncHelper(this);
    if (err) {
      this.Logger().Warn("Failed to reload settings", "error", err);
    }
    return err;
  }

  ReloadSettings(): Error | null {
    return this.reloadSettings();
  }

  // ReloadSettingsAsync is a PocketBun-only async alternative to ReloadSettings().
  async ReloadSettingsAsync(): Promise<Error | null> {
    return this.reloadSettingsAsync();
  }

  NewMailClient() {
    let client: Sendmail | SMTPClient;

    if (this.#settings.smtp.enabled) {
      client = new SMTPClient();
      client.Host = this.#settings.smtp.host;
      client.Port = this.#settings.smtp.port;
      client.Username = this.#settings.smtp.username;
      client.Password = this.#settings.smtp.password;
      client.TLS = this.#settings.smtp.tls;
      client.AuthMethod = this.#settings.smtp.authMethod;
      client.LocalName = this.#settings.smtp.localName;
    } else {
      client = new Sendmail();
    }

    if (typeof (client as Sendmail | SMTPClient).OnSend === "function") {
      client.OnSend().Bind({
        Id: "__pbMailerOnSend__",
        Func: (e) => {
          const appEvent = new MailerEvent(this, client, e.Message);

          return this.OnMailerSend().Trigger(appEvent, (ae) => {
            e.Message = ae.Message;

            if (ae.Mailer !== client) {
              return ae.Mailer.Send(e.Message);
            }

            return e.Next();
          });
        },
      });
    }

    return client;
  }

  RecordQuery(collectionModelOrIdentifier: Collection | string | null | undefined): RecordQuery {
    return new RecordQuery(this, collectionModelOrIdentifier);
  }

  ExpandRecord(record: RecordModel, expands: string[], optFetchFunc: ExpandFetchFunc | null = null): Record<string, Error> {
    return expandRecordHelper(this, record, expands, optFetchFunc);
  }

  ExpandRecords(records: RecordModel[], expands: string[], optFetchFunc: ExpandFetchFunc | null = null): Record<string, Error> {
    return expandRecordsHelper(this, records, expands, optFetchFunc);
  }

  FindRecordById(
    collectionModelOrIdentifier: Collection | string,
    id: string,
    ...filters: Array<RecordQueryFilter | null | undefined>
  ): RecordModel {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;

    if (!collection) {
      throw new Error("unknown collection identifier - must be collection model, id or name");
    }

    const rule = buildRecordFilterExpr(filters);
    const record = this.findRecordByIdOrNull(collection, id, rule);
    if (!record) {
      throw new Error("record not found");
    }

    return record;
  }

  findRecordById(
    collectionModelOrIdentifier: Collection | string,
    id: string,
    ...filters: Array<RecordQueryFilter | null | undefined>
  ): RecordModel {
    return this.FindRecordById(collectionModelOrIdentifier, id, ...filters);
  }

  FindRecordByViewFile(
    viewCollectionModelOrIdentifier: Collection | string,
    fileFieldName: string,
    filename: string,
  ): RecordModel {
    return findRecordByViewFile(this, viewCollectionModelOrIdentifier, fileFieldName, filename);
  }

  FindRecordsByIds(
    collectionModelOrIdentifier: Collection | string,
    ids: string[],
    ...filters: Array<RecordQueryFilter | null | undefined>
  ): RecordModel[] {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;

    if (!collection) {
      throw new Error("unknown collection identifier - must be collection model, id or name");
    }

    const filteredIds = ids.filter((id) => id !== "");
    if (filteredIds.length === 0) {
      return [];
    }

    let sql = `select {{${collection.name}}}.* from {{${collection.name}}}`;
    const params: SQLQueryBindings[] = [];

    const placeholders = filteredIds.map(() => "?").join(", ");
    sql = appendWhere(sql, `[[${collection.name}.id]] IN (${placeholders})`);
    params.push(...(filteredIds as SQLQueryBindings[]));

    const rule = buildRecordFilterExpr(filters);
    if (rule?.sql) {
      sql = appendWhere(sql, rule.sql);
      params.push(...(rule.params as SQLQueryBindings[]));
    }

    const rows = this.db()
      .query(sql)
      .all(...params) as RecordData[] | undefined;
    if (!rows || rows.length === 0) {
      return [];
    }

    return rows.map((row) => RecordModel.fromRow(collection, row));
  }

  FindAllRecords(
    collectionModelOrIdentifier: Collection | string,
    ...exprs: Array<SqlExpr | Record<string, unknown> | null | undefined>
  ): RecordModel[] {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;

    if (!collection) {
      throw new Error("unknown collection identifier - must be collection model, id or name");
    }

    let sql = `select {{${collection.name}}}.* from {{${collection.name}}}`;
    const params: SQLQueryBindings[] = [];

    const combined = combineSqlExprs(exprs);
    if (combined?.sql) {
      sql = appendWhere(sql, combined.sql);
      params.push(...(combined.params as SQLQueryBindings[]));
    }

    const rows = this.db()
      .query(sql)
      .all(...params) as RecordData[] | undefined;
    if (!rows || rows.length === 0) {
      return [];
    }

    return rows.map((row) => RecordModel.fromRow(collection, row));
  }

  FindFirstRecordByData(collectionModelOrIdentifier: Collection | string, key: string, value: unknown): RecordModel {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;

    if (!collection) {
      throw new Error("unknown collection identifier - must be collection model, id or name");
    }

    const field = collection.Fields.GetByName(key);
    if (!field) {
      throw new Error(`invalid or missing field ${key}`);
    }

    let sql = `select {{${collection.name}}}.* from {{${collection.name}}}`;
    sql = appendWhere(sql, `[[${columnify(key)}]] = ?`);
    const row = this.db()
      .query(sql)
      .get(value as SQLQueryBindings);
    if (!row || typeof row !== "object") {
      throw new Error("record not found");
    }

    return RecordModel.fromRow(collection, row as RecordData);
  }

  // FindRecordsByFilter returns limit number of records matching the
  // provided string filter.
  //
  // NB! Use the last "params" argument to bind untrusted user variables!
  //
  // The filter argument is optional and can be empty string to target
  // all available records.
  //
  // The sort argument is optional and can be empty string OR the same format
  // used in the web APIs, ex. "-created,title".
  //
  // If the limit argument is <= 0, no limit is applied to the query and
  // all matching records are returned.
  //
  // Returns an empty slice if no records are found.
  //
  // Example
  //
  //  app.findRecordsByFilter(
  //    "posts",
  //    "title ~ {:title} && visible = {:visible}",
  //    "-created",
  //    10,
  //    0,
  //    { title: "lorem ipsum", visible: true }
  //  )
  FindRecordsByFilter(
    collectionModelOrIdentifier: Collection | string,
    filter: string,
    sort: string,
    limit: number,
    offset: number,
    ...params: Array<Record<string, unknown>>
  ): RecordModel[] {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;

    if (!collection) {
      throw new Error("unknown collection identifier - must be collection model, id or name");
    }

    const resolver = new RecordFieldResolver(this, collection, null, true);
    const table = `{{${collection.name}}}`;
    let from = `from ${table}`;
    const bindings: SQLQueryBindings[] = [];

    if (filter) {
      const expr = buildFilterExpr(filter, resolver, DefaultFilterExprLimit, params);
      if (expr.sql) {
        from = appendWhere(from, expr.sql);
        bindings.push(...(expr.params as SQLQueryBindings[]));
      }
    }

    let order = "";
    let newestFirst = false;
    if (sort) {
      const fields = parseSortFromString(sort);
      const orderParts: string[] = [];
      for (const sortField of fields) {
        const expr = buildSortExpr(sortField, resolver);
        if (expr) {
          orderParts.push(expr);
        }
      }
      order = orderParts.join(", ");
      from = appendOrderBy(from, order);
      newestFirst =
        fields.length === 1 &&
        fields[0]?.direction === SortDesc &&
        collection.Fields.GetByName(fields[0].name)?.Type() === FieldTypeAutodate;
    }

    // PocketBun: on newest-first scans SQLite may copy almost every record
    // into the temporary sort. For small pages, sort just the date and ID,
    // then fetch the selected records. Keep indexed and joined plans intact.
    const db = this.db();
    let sql: string;
    if (
      newestFirst &&
      limit > 0 &&
      limit <= DefaultPerPage &&
      !collection.indexes.length &&
      !collection.isView() &&
      !resolver.hasJoins() &&
      // SQL migrations can add indexes outside the collection schema.
      // A covering index could change which tied records fall on this page.
      db
        .query<{ origin: string }, []>(`PRAGMA index_list(${table})`)
        .all()
        .every((index) => index.origin === "pk")
    ) {
      const page = applyLimitOffset(`SELECT [[${collection.name}.id]] ${from}`, limit, offset);
      // CROSS JOIN keeps the page as the outer loop, including tied dates.
      sql = `SELECT ${table}.* FROM (${page}) AS {{sorted-page}}
        CROSS JOIN ${table} ON [[${collection.name}.id]] = [[sorted-page.id]] ORDER BY ${order}`;
    } else {
      const updated = resolver.updateQuery({ select: `select ${table}.* ${from}`, params: bindings });
      sql = applyLimitOffset(updated.select, limit, offset);
      bindings.splice(0, bindings.length, ...((updated.params ?? []) as SQLQueryBindings[]));
    }

    const rows = db.query(sql).all(...bindings) as RecordData[] | undefined;
    if (!rows || rows.length === 0) {
      return [];
    }

    return rows.map((row) => RecordModel.fromRow(collection, row));
  }

  FindFirstRecordByFilter(
    collectionModelOrIdentifier: Collection | string,
    filter: string,
    ...params: Array<Record<string, unknown>>
  ): RecordModel {
    const records = this.FindRecordsByFilter(collectionModelOrIdentifier, filter, "", 1, 0, ...params);
    if (records.length === 0) {
      throw new Error("record not found");
    }
    return records[0]!;
  }

  findFirstRecordByFilter(
    collectionModelOrIdentifier: Collection | string,
    filter: string,
    ...params: Array<Record<string, unknown>>
  ): RecordModel {
    return this.FindFirstRecordByFilter(collectionModelOrIdentifier, filter, ...params);
  }

  CountRecords(
    collectionModelOrIdentifier: Collection | string,
    ...exprs: Array<SqlExpr | Record<string, unknown> | null | undefined>
  ): number {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;

    if (!collection) {
      throw new Error("unknown collection identifier - must be collection model, id or name");
    }

    let sql = `select count(*) as total from {{${collection.name}}}`;
    const params: SQLQueryBindings[] = [];

    const combined = combineSqlExprs(exprs);
    if (combined?.sql) {
      sql = appendWhere(sql, combined.sql);
      params.push(...(combined.params as SQLQueryBindings[]));
    }

    const row = this.db()
      .query(sql)
      .get(...params) as { total?: number } | undefined;
    return Number(row?.total ?? 0);
  }

  CanAccessRecord(record: RecordModel, requestInfo: RequestInfo, accessRule: string | null): [boolean, Error | null] {
    if (requestInfo.auth?.isSuperuser()) {
      return [true, null];
    }

    if (accessRule === null) {
      return [false, null];
    }

    if (accessRule === "") {
      return [true, null];
    }

    let expr: SqlExpr;
    try {
      const resolver = new RecordFieldResolver(this, record.collection(), requestInfo, true);
      expr = buildFilterExpr(accessRule, resolver, DefaultFilterExprLimit);

      let sql = `select (1) as ok from {{${record.collection().name}}}`;
      sql = appendWhere(sql, `[[${record.collection().name}.id]] = ?`);
      const params: SQLQueryBindings[] = [record.Id];

      if (expr.sql) {
        sql = appendWhere(sql, expr.sql);
        params.push(...(expr.params as SQLQueryBindings[]));
      }

      if (resolver.updateQuery) {
        const updated = resolver.updateQuery({ select: sql, params });
        sql = updated.select;
        params.splice(0, params.length, ...((updated.params ?? []) as SQLQueryBindings[]));
      }

      const row = this.db()
        .query(sql)
        .get(...params) as { ok?: number } | undefined;
      return [Boolean(row?.ok), null];
    } catch (error) {
      return [false, error as Error];
    }
  }

  FindAuthRecordByToken(token: string, ...validTypes: string[]): RecordModel {
    return this.findAuthRecordByTokenWithTypes(token, validTypes);
  }

  FindAuthRecordByEmail(collectionModelOrIdentifier: Collection | string, email: string): RecordModel {
    const collection =
      typeof collectionModelOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionModelOrIdentifier)
        : collectionModelOrIdentifier;
    if (!collection) {
      throw new Error("failed to fetch auth collection: unknown collection identifier - must be collection model, id or name");
    }

    if (!collection.IsAuth()) {
      throw new Error(`"${collection.name}" is not an auth collection`);
    }

    const [index, ok] = findSingleColumnUniqueIndex(collection.indexes ?? [], FieldNameEmail);
    const useNoCase = ok && (index.columns[0]?.collate ?? "").toLowerCase() === "nocase";

    const sql = useNoCase
      ? `select * from [[${collection.name}]] where [[${FieldNameEmail}]] = ? COLLATE NOCASE limit 1`
      : `select * from [[${collection.name}]] where [[${FieldNameEmail}]] = ? limit 1`;

    const row = this.db().query(sql).get(email);
    if (!row || typeof row !== "object") {
      throw new Error("record not found");
    }

    return RecordModel.fromRow(collection, row as RecordData);
  }

  // Ported from pocketbase/core/external_auth_query.go.
  FindAllExternalAuthsByRecord(authRecord: RecordModel): ExternalAuth[] {
    return FindAllExternalAuthsByRecordQuery(this, authRecord);
  }

  // Ported from pocketbase/core/external_auth_query.go.
  FindAllExternalAuthsByCollection(collection: Collection): ExternalAuth[] {
    return FindAllExternalAuthsByCollectionQuery(this, collection);
  }

  // Ported from pocketbase/core/external_auth_query.go.
  FindFirstExternalAuthByExpr(expr: SqlExpr | Record<string, unknown>): ExternalAuth {
    return FindFirstExternalAuthByExprQuery(this, expr);
  }

  // Ported from pocketbase/core/external_auth_query.go.
  async DeleteAllExternalAuthsByRecord(authRecord: RecordModel): Promise<Error | null> {
    return DeleteAllExternalAuthsByRecordQuery(this, authRecord);
  }

  // Ported from pocketbase/core/otp_query.go.
  FindAllOTPsByRecord(authRecord: RecordModel): OTP[] {
    return FindAllOTPsByRecordQuery(this, authRecord);
  }

  // Ported from pocketbase/core/otp_query.go.
  FindAllOTPsByCollection(collection: Collection): OTP[] {
    return FindAllOTPsByCollectionQuery(this, collection);
  }

  // Ported from pocketbase/core/otp_query.go.
  FindOTPById(id: string): OTP {
    return FindOTPByIdQuery(this, id);
  }

  // Ported from pocketbase/core/otp_query.go.
  async DeleteAllOTPsByRecord(authRecord: RecordModel): Promise<Error | null> {
    return DeleteAllOTPsByRecordQuery(this, authRecord);
  }

  // Ported from pocketbase/core/otp_query.go.
  async DeleteExpiredOTPs(): Promise<Error | null> {
    return DeleteExpiredOTPsQuery(this);
  }

  // Ported from pocketbase/core/mfa_query.go.
  FindAllMFAsByRecord(authRecord: RecordModel): MFA[] {
    return FindAllMFAsByRecordQuery(this, authRecord);
  }

  // Ported from pocketbase/core/mfa_query.go.
  FindAllMFAsByCollection(collection: Collection): MFA[] {
    return FindAllMFAsByCollectionQuery(this, collection);
  }

  // Ported from pocketbase/core/mfa_query.go.
  FindMFAById(id: string): MFA {
    return FindMFAByIdQuery(this, id);
  }

  // Ported from pocketbase/core/mfa_query.go.
  async DeleteAllMFAsByRecord(authRecord: RecordModel): Promise<Error | null> {
    return DeleteAllMFAsByRecordQuery(this, authRecord);
  }

  // Ported from pocketbase/core/mfa_query.go.
  async DeleteExpiredMFAs(): Promise<Error | null> {
    return DeleteExpiredMFAsQuery(this);
  }

  FindAllAuthOriginsByRecord(authRecord: RecordModel): AuthOrigin[] {
    return FindAllAuthOriginsByRecordQuery(this, authRecord);
  }

  FindAllAuthOriginsByCollection(collection: Collection): AuthOrigin[] {
    return FindAllAuthOriginsByCollectionQuery(this, collection);
  }

  FindAuthOriginById(id: string): AuthOrigin {
    return FindAuthOriginByIdQuery(this, id);
  }

  FindAuthOriginByRecordAndFingerprint(authRecord: RecordModel, fingerprint: string): AuthOrigin {
    return FindAuthOriginByRecordAndFingerprintQuery(this, authRecord, fingerprint);
  }

  async DeleteAllAuthOriginsByRecord(authRecord: RecordModel): Promise<Error | null> {
    return DeleteAllAuthOriginsByRecordQuery(this, authRecord);
  }

  findAuthRecordByToken(token: string, ...validTypes: string[]): RecordModel {
    return this.FindAuthRecordByToken(token, ...validTypes);
  }

  findAuthRecordByTokenWithTypes(token: string, validTypes: string[] = []): RecordModel {
    if (token === "") {
      throw new Error("missing token");
    }

    const claims = parseUnverifiedJWT(token);
    const id = typeof claims[TokenClaimId] === "string" ? claims[TokenClaimId] : "";
    const collectionId = typeof claims[TokenClaimCollectionId] === "string" ? claims[TokenClaimCollectionId] : "";
    const tokenType = typeof claims[TokenClaimType] === "string" ? claims[TokenClaimType] : "";

    if (!id || !collectionId || !tokenType) {
      throw new Error("missing or invalid token claims");
    }

    if (validTypes.length > 0 && !validTypes.includes(tokenType)) {
      throw new Error(`invalid token type "${tokenType}"`);
    }

    const record = this.FindRecordById(collectionId, id);
    const collection = record.collection();
    if (!collection.isAuth()) {
      throw new Error("the token is not associated to an auth collection record");
    }

    const baseTokenKey = resolveBaseTokenKey(collection, tokenType);
    if (!baseTokenKey) {
      throw new Error("missing or invalid signing key");
    }

    const secret = record.tokenKey() + baseTokenKey;
    parseJWT(token, secret);

    return record;
  }

  FindAllCollections(...collectionTypes: string[]): Collection[] {
    return FindAllCollectionsQuery(this, ...collectionTypes);
  }

  ReloadCachedCollections(): Error | null {
    return ReloadCachedCollectionsQuery(this);
  }

  FindCollectionByNameOrId(identifier: string): Collection {
    return FindCollectionByNameOrIdQuery(this, identifier);
  }

  findCollectionByNameOrId(identifier: string): Collection {
    return this.FindCollectionByNameOrId(identifier);
  }

  FindCachedCollectionReferences(collection: Collection, ...excludeIds: string[]): Map<Collection, Field[]> {
    return FindCachedCollectionReferencesQuery(this, collection, ...excludeIds);
  }

  FindCollectionReferences(collection: Collection, ...excludeIds: string[]): Map<Collection, Field[]> {
    return FindCollectionReferencesQuery(this, collection, ...excludeIds);
  }

  findCollectionById(id: string): Collection | null {
    const row = this.db()
      .query(
        "select id, name, system, type, fields, indexes, listRule, viewRule, createRule, updateRule, deleteRule, options, created, updated from _collections where id = ?",
      )
      .get(id) as CollectionRow | undefined;

    if (!row) {
      return null;
    }

    return collectionFromRow(row);
  }

  findCollectionByNameOrIdOrNull(identifier: string): Collection | null {
    const row = this.db()
      .query(
        "select id, name, system, type, fields, indexes, listRule, viewRule, createRule, updateRule, deleteRule, options, created, updated from _collections where id = ? or lower(name) = lower(?)",
      )
      .get(identifier, identifier) as CollectionRow | undefined;

    if (!row) {
      return null;
    }

    return collectionFromRow(row);
  }

  FindCachedCollectionByNameOrId(identifier: string): Collection {
    return FindCachedCollectionByNameOrIdQuery(this, identifier);
  }

  findRecordByIdOrNull(collection: Collection, id: string, rule: SqlExpr | null = null): RecordModel | null {
    const table = collection.name;
    if (!isSafeIdentifier(table)) {
      throw new Error(`unsafe table name ${table}`);
    }

    let sql = `select * from "${table}" where id = ?`;
    const params: SQLQueryBindings[] = [id];
    if (rule?.sql) {
      sql = appendWhere(sql, rule.sql);
      params.push(...(rule.params as SQLQueryBindings[]));
    }

    const row = this.db()
      .query(sql)
      .get(...params);
    if (!row || typeof row !== "object") {
      return null;
    }

    return RecordModel.fromRow(collection, row as RecordData);
  }

  findFirstRecordByFilterOrNull(
    collectionOrIdentifier: Collection | string,
    filter: string,
    ...params: SQLQueryBindings[]
  ): RecordModel | null {
    const collection =
      typeof collectionOrIdentifier === "string"
        ? resolveCachedCollection(this, collectionOrIdentifier)
        : collectionOrIdentifier;
    if (!collection) {
      return null;
    }

    let sql = `select {{${collection.name}}}.* from {{${collection.name}}}`;
    if (filter) {
      sql = appendWhere(sql, filter);
    }

    const row = this.db()
      .query(sql)
      .get(...params);
    if (!row || typeof row !== "object") {
      return null;
    }
    return RecordModel.fromRow(collection, row as RecordData);
  }

  NewFilesystem() {
    let fsys: System;
    if (this.#settings.s3.enabled) {
      const s3 = this.#settings.s3;
      if (!s3.bucket || !s3.region || !s3.endpoint || !s3.accessKey || !s3.secret) {
        throw new Error("missing or invalid s3 config");
      }
      fsys = NewS3(s3.bucket, s3.region, s3.endpoint, s3.accessKey, s3.secret, s3.forcePathStyle);
    } else {
      fsys = NewLocal(join(this.#dataDir, LocalStorageDirName));
    }

    return this.attachFilesystemHooks(fsys);
  }

  // NewFilesystemAsync is a PocketBun-only async alternative to NewFilesystem().
  async NewFilesystemAsync() {
    let fsys: System;
    if (this.#settings.s3.enabled) {
      const s3 = this.#settings.s3;
      if (!s3.bucket || !s3.region || !s3.endpoint || !s3.accessKey || !s3.secret) {
        throw new Error("missing or invalid s3 config");
      }
      fsys = NewS3(s3.bucket, s3.region, s3.endpoint, s3.accessKey, s3.secret, s3.forcePathStyle);
    } else {
      fsys = await NewLocalAsync(join(this.#dataDir, LocalStorageDirName));
    }

    return this.attachFilesystemHooks(fsys);
  }

  onFilesystemNewWriter(): Hook<FilesystemNewWriterEvent> {
    return this.#hooks.onFilesystemNewWriter;
  }

  onFilesystemDelete(): Hook<FilesystemDeleteEvent> {
    return this.#hooks.onFilesystemDelete;
  }

  private attachFilesystemHooks(fsys: System): System {
    fsys.SetContext(this.Context());
    const clustered = clusterEnabled();
    if (clustered || this.#hooks.onFilesystemDelete.Length() > 0) {
      fsys.OnDelete().BindFunc(async (originalEvent) => {
        if (clustered && this.store().has(StoreKeyActiveBackup)) {
          const { notifyClusterBackupFileMutation } = await import("../internal/cluster/worker.ts");
          await notifyClusterBackupFileMutation("backup.file-delete", originalEvent.FileKey);
        }
        return this.#hooks.onFilesystemDelete.Trigger(new FilesystemDeleteEvent(this, originalEvent), () =>
          originalEvent.Next(),
        );
      });
    }

    if (clustered || this.#hooks.onFilesystemNewWriter.Length() > 0) {
      fsys.OnNewWriter().BindFunc(async (originalEvent) => {
        if (clustered && this.store().has(StoreKeyActiveBackup)) {
          const { notifyClusterBackupFileMutation } = await import("../internal/cluster/worker.ts");
          await notifyClusterBackupFileMutation("backup.file-write", originalEvent.FileKey);
        }
        return this.#hooks.onFilesystemNewWriter.Trigger(new FilesystemNewWriterEvent(this, originalEvent), () =>
          originalEvent.Next(),
        );
      });
    }

    return fsys;
  }

  NewBackupsFilesystem() {
    let fsys: System;
    if (this.#settings.backups.s3.enabled) {
      const s3 = this.#settings.backups.s3;
      if (!s3.bucket || !s3.region || !s3.endpoint || !s3.accessKey || !s3.secret) {
        throw new Error("missing or invalid s3 config");
      }
      fsys = NewS3(s3.bucket, s3.region, s3.endpoint, s3.accessKey, s3.secret, s3.forcePathStyle);
    } else {
      fsys = NewLocal(join(this.#dataDir, LocalBackupsDirName));
    }
    fsys.SetContext(this.Context());
    return fsys;
  }

  // NewBackupsFilesystemAsync is a PocketBun-only async alternative to NewBackupsFilesystem().
  async NewBackupsFilesystemAsync() {
    let fsys: System;
    if (this.#settings.backups.s3.enabled) {
      const s3 = this.#settings.backups.s3;
      if (!s3.bucket || !s3.region || !s3.endpoint || !s3.accessKey || !s3.secret) {
        throw new Error("missing or invalid s3 config");
      }
      fsys = NewS3(s3.bucket, s3.region, s3.endpoint, s3.accessKey, s3.secret, s3.forcePathStyle);
    } else {
      fsys = await NewLocalAsync(join(this.#dataDir, LocalBackupsDirName));
    }
    fsys.SetContext(this.Context());
    return fsys;
  }

  // CreateBackup creates a new backup of the current app pb_data directory.
  //
  // If name is empty, it will be autogenerated.
  // If backup with the same name exists, the new backup file will replace it.
  //
  // PocketBun captures disk-backed SQLite snapshots before generating the archive.
  //
  // To safely perform the backup, it is recommended to have free disk space
  // for at least 3x the size of the pb_data directory.
  //
  // By default backups are stored in pb_data/backups
  // (the backups directory itself is excluded from the generated backup).
  //
  // When using S3 storage for the uploaded collection files, you have to
  // take care manually to backup those since they are not part of the pb_data.
  //
  // Backups can be stored on S3 if it is configured in app.Settings().Backups.
  async CreateBackup(name: string): Promise<Error | null> {
    return CreateBackupHelper(this, name);
  }

  // RestoreBackup restores the backup with the specified name and restarts
  // the current running application process.
  //
  // NB! This feature is experimental and currently is expected to work only on UNIX based systems.
  //
  // To safely perform the restore it is recommended to have free disk space
  // for at least 2x the size of the restored pb_data backup.
  //
  // The performed steps are:
  //
  //  1. Download the backup with the specified name in a temp location
  //     (this is in case of S3; otherwise it creates a temp copy of the zip)
  //
  //  2. Extract the backup in a temp directory inside the app "pb_data"
  //     (eg. "pb_data/.pb_temp_to_delete/pb_restore").
  //
  //  3. Move the current app "pb_data" content (excluding the local backups and the special temp dir)
  //     under another temp sub dir that will be deleted on the next app start up
  //     (eg. "pb_data/.pb_temp_to_delete/old_pb_data").
  //     This is because on some environments it may not be allowed
  //     to delete the currently open "pb_data" files.
  //
  //  4. Move the extracted dir content to the app "pb_data".
  //
  //  5. Restart the app (on successful app bootstap it will also remove the old pb_data).
  //
  // If a failure occure during the restore process the dir changes are reverted.
  // If for whatever reason the revert is not possible, it panics.
  //
  // Note that if your pb_data has custom network mounts as subdirectories, then
  // it is possible the restore to fail during the `os.Rename` operations
  // (see https://github.com/pocketbase/pocketbase/issues/4647).
  async RestoreBackup(name: string): Promise<Error | null> {
    return RestoreBackupHelper(this, name);
  }

  // Restart restarts (aka. replaces) the current running application process.
  //
  // NB! It relies on execve which is supported only on UNIX based systems.
  Restart(): Error | null {
    // PocketBun cluster deviation: the primary must recycle every worker, not only this child.
    if (clusterEnabled()) {
      void import("../internal/cluster/worker.ts")
        .then(({ restartClusterWorkers }) => restartClusterWorkers())
        .catch((error) => this.Logger().Error("Failed to restart cluster", "error", error));
      return null;
    }

    if (process.platform === "win32") {
      return new Error("restart is not supported on windows");
    }

    const execPath = this.resolveRestartExecPath();
    const restartArgv = this.buildRestartArgv(execPath);
    if (restartArgv instanceof Error) {
      return restartArgv;
    }
    const event = new TerminateEvent(this, true);
    const result = this.OnTerminate().Trigger(event, async (e) => {
      await e.App.clearBootstrap();

      const restartErr = execve(execPath, restartArgv, this.buildRestartEnvv());

      // Attempt to restart the bootstrap process in case execve returns an error.
      try {
        e.App.bootstrap();
      } catch (error) {
        this.Logger().Error("Failed to rebootstrap the application after failed app.Restart()", "error", error);
      }

      return restartErr;
    });

    // Deviation: sync Restart doesn't await async terminate hooks.
    // Use RestartAsync for full terminate hook support.
    if (result instanceof Promise) {
      void result
        .then((resolved) => {
          if (resolved instanceof Error) {
            this.Logger().Error("Failed to restart app", "error", resolved);
          }
        })
        .catch((error) => this.Logger().Error("Failed to restart app", "error", error));
      return null;
    }

    if (result instanceof Error) {
      return result;
    }

    return null;
  }

  // RestartAsync is a PocketBun-only async alternative to Restart().
  async RestartAsync(): Promise<Error | null> {
    // PocketBun cluster deviation: the primary must recycle every worker, not only this child.
    if (clusterEnabled()) {
      try {
        const { restartClusterWorkers } = await import("../internal/cluster/worker.ts");
        await restartClusterWorkers();
        return null;
      } catch (error) {
        return error instanceof Error ? error : new Error(String(error));
      }
    }

    if (process.platform === "win32") {
      return new Error("restart is not supported on windows");
    }

    const execPath = this.resolveRestartExecPath();
    const restartArgv = this.buildRestartArgv(execPath);
    if (restartArgv instanceof Error) {
      return restartArgv;
    }
    const event = new TerminateEvent(this, true);

    const result = this.OnTerminate().Trigger(event, async (e) => {
      const restore = restoreBeforeRebootstrap.get(this);
      // The restore endpoint uses a context copy. Reopen the connections on
      // the owning app so subsequent requests can use the recovered database.
      const app = restore && e.App === this ? (this.#contextOwner ?? this) : e.App;
      await app.clearBootstrap();

      const restartErr = execve(execPath, restartArgv, this.buildRestartEnvv());

      if (restore) {
        const revertErr = await restore();
        if (revertErr) return revertErr;
      }

      // Attempt to restart the bootstrap process in case execve returns an error.
      try {
        if (typeof app.bootstrapAsync === "function") {
          await app.bootstrapAsync();
        } else {
          app.bootstrap();
        }
      } catch (error) {
        this.Logger().Error("Failed to rebootstrap the application after failed app.RestartAsync()", "error", error);
      }

      return restartErr;
    });

    if (result instanceof Promise) {
      const resolved = await result;
      if (resolved instanceof Error) {
        return resolved;
      }
      return null;
    }

    if (result instanceof Error) {
      return result;
    }

    return null;
  }

  private resolveRestartExecPath(): string {
    const execPath = process.execPath;

    try {
      return realpathSync(execPath);
    } catch {
      return execPath;
    }
  }

  private buildRestartArgv(execPath: string): string[] | Error {
    return resolveRestartArgv(execPath);
  }

  private buildRestartEnvv(): string[] {
    const envv: string[] = [];

    for (const [key, value] of Object.entries(process.env)) {
      if (value === undefined) {
        continue;
      }
      envv.push(`${key}=${value}`);
    }

    return envv;
  }

  async Save(model: Model): Promise<Error | null> {
    return this.saveModel(model, true);
  }

  async SaveNoValidate(model: Model): Promise<Error | null> {
    return this.saveModel(model, false);
  }

  // PocketBun keeps async Save for runtime flexibility; SaveSync preserves JSVM sync semantics.
  SaveSync(model: Model): Error | null {
    return this.saveModelSync(model, true);
  }

  SaveNoValidateSync(model: Model): Error | null {
    return this.saveModelSync(model, false);
  }

  private async withDatabase<T>(db: DbxDatabase, fn: () => Promise<T>): Promise<T> {
    // Deviation: reuse the primary save/delete code with an async-context-local active db.
    const context = this.#databaseContext.getStore() ?? {};
    return await this.#databaseContext.run({ ...context, activeDb: db }, fn);
  }

  private withDatabaseSync<T>(db: DbxDatabase, fn: () => T): T {
    // Deviation: reuse the primary save/delete code with a context-local active db.
    const context = this.#databaseContext.getStore() ?? {};
    return this.#databaseContext.run({ ...context, activeDb: db }, fn);
  }

  async AuxSave(model: Model): Promise<Error | null> {
    return this.withDatabase(this.auxDb() as DbxDatabase, () => this.saveModel(model, true));
  }

  async AuxSaveNoValidate(model: Model): Promise<Error | null> {
    return this.withDatabase(this.auxDb() as DbxDatabase, () => this.saveModel(model, false));
  }

  AuxSaveSync(model: Model): Error | null {
    return this.withDatabaseSync(this.auxDb() as DbxDatabase, () => this.saveModelSync(model, true));
  }

  AuxSaveNoValidateSync(model: Model): Error | null {
    return this.withDatabaseSync(this.auxDb() as DbxDatabase, () => this.saveModelSync(model, false));
  }

  private async runRecordInterceptors(
    record: RecordModel,
    action: string,
    actionFunc: () => Error | null | Promise<Error | null>,
  ): Promise<Error | null> {
    if (!this.#hooksEnabled) {
      return actionFunc();
    }
    return record.callFieldInterceptors(this, action, actionFunc);
  }

  private runRecordInterceptorsSync(record: RecordModel, action: string, actionFunc: () => Error | null): Error | null {
    if (!this.#hooksEnabled) {
      return actionFunc();
    }
    return record.callFieldInterceptorsSync(this, action, actionFunc);
  }

  private async saveModel(model: Model, runValidation: boolean): Promise<Error | null> {
    const recordInfo = resolveRecordProxy(model);
    if (recordInfo) {
      const { record, model: eventModel } = recordInfo;
      const isNew = record.IsNew();
      const modelEvent = new ModelEvent(this, eventModel, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);
      const action = isNew ? InterceptorActionCreate : InterceptorActionUpdate;
      const executeAction = record.IsNew() ? InterceptorActionCreateExecute : InterceptorActionUpdateExecute;
      const afterSuccess = isNew ? InterceptorActionAfterCreate : InterceptorActionAfterUpdate;
      const afterError = isNew ? InterceptorActionAfterCreateError : InterceptorActionAfterUpdateError;
      const modelHook = isNew ? this.#hooks.onModelCreate : this.#hooks.onModelUpdate;
      const modelExecuteHook = isNew ? this.#hooks.onModelCreateExecute : this.#hooks.onModelUpdateExecute;
      const modelAfterSuccessHook = isNew ? this.#hooks.onModelAfterCreateSuccess : this.#hooks.onModelAfterUpdateSuccess;
      const modelAfterErrorHook = isNew ? this.#hooks.onModelAfterCreateError : this.#hooks.onModelAfterUpdateError;
      const recordHook = isNew ? this.#hooks.onRecordCreate : this.#hooks.onRecordUpdate;
      const recordExecuteHook = isNew ? this.#hooks.onRecordCreateExecute : this.#hooks.onRecordUpdateExecute;
      const recordAfterSuccessHook = isNew ? this.#hooks.onRecordAfterCreateSuccess : this.#hooks.onRecordAfterUpdateSuccess;
      const recordAfterErrorHook = isNew ? this.#hooks.onRecordAfterCreateError : this.#hooks.onRecordAfterUpdateError;
      const recordTags = record.HookTags();
      const skipModelHook = modelHook.HasOnlyHandlerId(systemHookIdRecord) && !recordHook.CanTriggerOn(recordTags);
      const skipModelExecuteHook =
        modelExecuteHook.HasOnlyHandlerId(systemHookIdRecord) && !recordExecuteHook.CanTriggerOn(recordTags);
      const skipModelAfterSuccessHook =
        modelAfterSuccessHook.HasOnlyHandlerId(systemHookIdRecord) && !recordAfterSuccessHook.CanTriggerOn(recordTags);
      const skipModelAfterErrorHook =
        modelAfterErrorHook.HasOnlyHandlerId(systemHookIdRecord) && !recordAfterErrorHook.CanTriggerOn(recordTags);
      const runPersist = async (): Promise<Error | null> =>
        (modelEvent.App as BaseApp).runRecordInterceptors(record, executeAction, () => {
          if (this.#hooksEnabled) {
            const execErr = (modelEvent.App as BaseApp).onRecordSaveExecute(record);
            if (execErr) {
              return execErr;
            }
          }
          return (modelEvent.App as BaseApp).persistRecord(record);
        });

      const runValidatedExecute = async (): Promise<Error | null> =>
        (modelEvent.App as BaseApp).runRecordInterceptors(record, action, async () => {
          if (runValidation) {
            const validateErr = await (modelEvent.App as BaseApp).Validate(eventModel);
            if (validateErr) {
              return validateErr;
            }
          }

          if (skipModelExecuteHook) {
            return runPersist();
          }

          return (await modelExecuteHook.Trigger(modelEvent, runPersist)) as Error | null;
        });

      const saveErr = skipModelHook
        ? await runValidatedExecute()
        : ((await modelHook.Trigger(modelEvent, runValidatedExecute)) as Error | null);

      if (saveErr) {
        if (skipModelAfterErrorHook) {
          const afterErr = await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => saveErr);
          return afterErr ?? saveErr;
        }

        const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
        const afterErr = (await modelAfterErrorHook.Trigger(errorEvent, async () =>
          (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => errorEvent.Error),
        )) as Error | null;
        return afterErr ?? errorEvent.Error;
      }

      if ((modelEvent.App as BaseApp).TxInfo()) {
        (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
          if (txErr) {
            if (action === InterceptorActionCreate) {
              record.markNew(true);
            }
            if (skipModelAfterErrorHook) {
              const result = await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => txErr);
              return result ?? null;
            }

            const errorEvent = new ModelErrorEvent(modelEvent, txErr);
            const result = (await modelAfterErrorHook.Trigger(errorEvent, async () =>
              (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => errorEvent.Error),
            )) as Error | null;
            return result ?? null;
          }

          if (skipModelAfterSuccessHook) {
            const result = await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null);
            return result ?? null;
          }

          const result = (await modelAfterSuccessHook.Trigger(modelEvent, async () =>
            (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null),
          )) as Error | null;
          return result ?? null;
        });
        return null;
      }

      const afterErr = skipModelAfterSuccessHook
        ? await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null)
        : ((await modelAfterSuccessHook.Trigger(modelEvent, async () =>
            (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null),
          )) as Error | null);
      return afterErr ?? null;
    }

    if (model instanceof Settings) {
      const isNew = model.IsNew();
      const modelEvent = new ModelEvent(this, model, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);
      const runValidatedExecute = async (): Promise<Error | null> => {
        if (runValidation) {
          const validateErr = await (modelEvent.App as BaseApp).Validate(model);
          if (validateErr) {
            return validateErr;
          }
        }

        return (await (
          isNew ? (modelEvent.App as BaseApp).OnModelCreateExecute() : (modelEvent.App as BaseApp).OnModelUpdateExecute()
        ).Trigger(modelEvent, () => {
          const app = modelEvent.App as BaseApp;
          return baseImmediateLockRetry(app.db() as DbxDatabase, () => app.saveSettings(model));
        })) as Error | null;
      };

      const saveErr = (await (
        isNew ? (modelEvent.App as BaseApp).OnModelCreate() : (modelEvent.App as BaseApp).OnModelUpdate()
      ).Trigger(modelEvent, runValidatedExecute)) as Error | null;
      if (saveErr) {
        const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
        const afterErr = (await (
          isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateError() : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
        ).Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
        return afterErr ?? errorEvent.Error;
      }
      if ((modelEvent.App as BaseApp).TxInfo()) {
        (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
          if (txErr) {
            const errorEvent = new ModelErrorEvent(modelEvent, txErr);
            const result = (await (
              isNew
                ? (modelEvent.App as BaseApp).OnModelAfterCreateError()
                : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
            ).Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
            return result ?? null;
          }
          const result = (await (
            isNew
              ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
              : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
          ).Trigger(modelEvent, () => null)) as Error | null;
          return result ?? null;
        });
        return null;
      }
      const afterErr = (await (
        isNew
          ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
          : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
      ).Trigger(modelEvent, () => null)) as Error | null;
      return afterErr ?? null;
    }

    if (!(model instanceof Collection)) {
      return this.saveGenericModel(model, runValidation);
    }

    const isNew = model.isNew();
    const modelEvent = new ModelEvent(this, model, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);
    const runValidatedExecute = async (): Promise<Error | null> => {
      (modelEvent.App as BaseApp).prepareCollectionForSave(model);
      if (runValidation) {
        const validateErr = await (modelEvent.App as BaseApp).Validate(model);
        if (validateErr) {
          return validateErr;
        }
      }
      return (await (
        isNew ? (modelEvent.App as BaseApp).OnModelCreateExecute() : (modelEvent.App as BaseApp).OnModelUpdateExecute()
      ).Trigger(modelEvent, async () => (modelEvent.App as BaseApp).saveCollection(model, false, true))) as Error | null;
    };
    const saveErr = (await (
      isNew ? (modelEvent.App as BaseApp).OnModelCreate() : (modelEvent.App as BaseApp).OnModelUpdate()
    ).Trigger(modelEvent, runValidatedExecute)) as Error | null;
    if (saveErr) {
      const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
      const afterErr = (await (
        isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateError() : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
      ).Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
      return afterErr ?? errorEvent.Error;
    }
    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
        if (txErr) {
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (await (
            isNew
              ? (modelEvent.App as BaseApp).OnModelAfterCreateError()
              : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
          ).Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
          return result ?? null;
        }
        const result = (await (
          isNew
            ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
            : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
        ).Trigger(modelEvent, () => null)) as Error | null;
        return result ?? null;
      });
      return null;
    }
    const afterErr = (await (
      isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess() : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
    ).Trigger(modelEvent, () => null)) as Error | null;
    return afterErr ?? null;
  }

  // A synchronous wait would prevent a transaction on this worker from
  // releasing its own writer lock. Writes on the transaction itself are safe.
  private syncWriteBlocked(): boolean {
    const context = this.#databaseContext.getStore();
    const db = context?.activeDb?.unwrap() ?? context?.mainTxDb ?? this.#db;
    return (
      (db === this.#db && !!this.#transactionDbs.main?.inTransaction) ||
      (db === this.#auxDb && !!this.#transactionDbs.auxiliary?.inTransaction)
    );
  }

  private saveModelSync(model: Model, runValidation: boolean): Error | null {
    if (this.syncWriteBlocked()) {
      return new Error("cannot save synchronously while another transaction is active on this worker");
    }
    const recordInfo = resolveRecordProxy(model);
    if (recordInfo) {
      const { record, model: eventModel } = recordInfo;
      const isNew = record.IsNew();
      const modelEvent = new ModelEvent(this, eventModel, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);
      const action = isNew ? InterceptorActionCreate : InterceptorActionUpdate;
      const executeAction = isNew ? InterceptorActionCreateExecute : InterceptorActionUpdateExecute;
      const afterSuccess = isNew ? InterceptorActionAfterCreate : InterceptorActionAfterUpdate;
      const afterError = isNew ? InterceptorActionAfterCreateError : InterceptorActionAfterUpdateError;
      const modelHook = isNew ? this.#hooks.onModelCreate : this.#hooks.onModelUpdate;
      const modelExecuteHook = isNew ? this.#hooks.onModelCreateExecute : this.#hooks.onModelUpdateExecute;
      const modelAfterSuccessHook = isNew ? this.#hooks.onModelAfterCreateSuccess : this.#hooks.onModelAfterUpdateSuccess;
      const modelAfterErrorHook = isNew ? this.#hooks.onModelAfterCreateError : this.#hooks.onModelAfterUpdateError;
      const recordHook = isNew ? this.#hooks.onRecordCreate : this.#hooks.onRecordUpdate;
      const recordExecuteHook = isNew ? this.#hooks.onRecordCreateExecute : this.#hooks.onRecordUpdateExecute;
      const recordAfterSuccessHook = isNew ? this.#hooks.onRecordAfterCreateSuccess : this.#hooks.onRecordAfterUpdateSuccess;
      const recordAfterErrorHook = isNew ? this.#hooks.onRecordAfterCreateError : this.#hooks.onRecordAfterUpdateError;
      const recordTags = record.HookTags();
      const skipModelHook = modelHook.HasOnlyHandlerId(systemHookIdRecord) && !recordHook.CanTriggerOn(recordTags);
      const skipModelExecuteHook =
        modelExecuteHook.HasOnlyHandlerId(systemHookIdRecord) && !recordExecuteHook.CanTriggerOn(recordTags);
      const skipModelAfterSuccessHook =
        modelAfterSuccessHook.HasOnlyHandlerId(systemHookIdRecord) && !recordAfterSuccessHook.CanTriggerOn(recordTags);
      const skipModelAfterErrorHook =
        modelAfterErrorHook.HasOnlyHandlerId(systemHookIdRecord) && !recordAfterErrorHook.CanTriggerOn(recordTags);

      const runPersist = (): Error | null =>
        (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, executeAction, () => {
          if (this.#hooksEnabled) {
            const execErr = (modelEvent.App as BaseApp).onRecordSaveExecute(record);
            if (execErr) {
              return execErr;
            }
          }
          return (modelEvent.App as BaseApp).persistRecordSync(record);
        });

      const runValidatedExecute = (): Error | null =>
        (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, action, () => {
          if (runValidation) {
            const validateErr = (modelEvent.App as BaseApp).ValidateSync(eventModel);
            if (validateErr) {
              return validateErr;
            }
          }

          if (skipModelExecuteHook) {
            return runPersist();
          }

          const executeResult = modelExecuteHook.Trigger(modelEvent, runPersist);
          return ensureSyncHookResult(executeResult, "OnModelSaveExecute");
        });

      const saveErr = skipModelHook
        ? runValidatedExecute()
        : ensureSyncHookResult(modelHook.Trigger(modelEvent, runValidatedExecute), "OnModelSave");

      if (saveErr) {
        if (skipModelAfterErrorHook) {
          const afterErr = (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => saveErr);
          return afterErr ?? saveErr;
        }

        const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
        const afterResult = modelAfterErrorHook.Trigger(errorEvent, () =>
          (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => errorEvent.Error),
        );
        const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveError");
        return afterErr ?? errorEvent.Error;
      }

      if ((modelEvent.App as BaseApp).TxInfo()) {
        (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
          if (txErr) {
            if (action === InterceptorActionCreate) {
              record.markNew(true);
            }
            if (skipModelAfterErrorHook) {
              return (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => txErr) ?? null;
            }
            const errorEvent = new ModelErrorEvent(modelEvent, txErr);
            const result = modelAfterErrorHook.Trigger(errorEvent, () =>
              (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => errorEvent.Error),
            );
            return ensureSyncHookResult(result, "OnModelAfterSaveError") ?? null;
          }
          if (skipModelAfterSuccessHook) {
            return (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null) ?? null;
          }
          const result = modelAfterSuccessHook.Trigger(modelEvent, () =>
            (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null),
          );
          return ensureSyncHookResult(result, "OnModelAfterSaveSuccess") ?? null;
        });
        return null;
      }

      if (skipModelAfterSuccessHook) {
        return (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null) ?? null;
      }

      const afterResult = modelAfterSuccessHook.Trigger(modelEvent, () =>
        (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null),
      );
      const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveSuccess");
      return afterErr ?? null;
    }

    if (model instanceof Settings) {
      const isNew = model.IsNew();
      const modelEvent = new ModelEvent(this, model, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);
      const runValidatedExecute = (): Error | null => {
        if (runValidation) {
          const validateErr = (modelEvent.App as BaseApp).ValidateSync(model);
          if (validateErr) {
            return validateErr;
          }
        }

        const execResult = (
          isNew ? (modelEvent.App as BaseApp).OnModelCreateExecute() : (modelEvent.App as BaseApp).OnModelUpdateExecute()
        ).Trigger(modelEvent, () => (modelEvent.App as BaseApp).saveSettings(model));
        return ensureSyncHookResult(execResult, "OnModelSaveExecute");
      };

      const saveResult = (
        isNew ? (modelEvent.App as BaseApp).OnModelCreate() : (modelEvent.App as BaseApp).OnModelUpdate()
      ).Trigger(modelEvent, runValidatedExecute);
      const saveErr = ensureSyncHookResult(saveResult, "OnModelSave");
      if (saveErr) {
        const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
        const afterResult = (
          isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateError() : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
        ).Trigger(errorEvent, () => errorEvent.Error);
        const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveError");
        return afterErr ?? errorEvent.Error;
      }
      if ((modelEvent.App as BaseApp).TxInfo()) {
        (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
          if (txErr) {
            const errorEvent = new ModelErrorEvent(modelEvent, txErr);
            const result = (
              isNew
                ? (modelEvent.App as BaseApp).OnModelAfterCreateError()
                : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
            ).Trigger(errorEvent, () => errorEvent.Error);
            return ensureSyncHookResult(result, "OnModelAfterSaveError") ?? null;
          }
          const result = (
            isNew
              ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
              : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
          ).Trigger(modelEvent, () => null);
          return ensureSyncHookResult(result, "OnModelAfterSaveSuccess") ?? null;
        });
        return null;
      }
      const afterResult = (
        isNew
          ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
          : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
      ).Trigger(modelEvent, () => null);
      const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveSuccess");
      return afterErr ?? null;
    }

    if (!(model instanceof Collection)) {
      return this.saveGenericModelSync(model, runValidation);
    }

    const isNew = model.isNew();
    const modelEvent = new ModelEvent(this, model, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);
    const runValidatedExecute = (): Error | null => {
      (modelEvent.App as BaseApp).prepareCollectionForSave(model);
      if (runValidation) {
        const validateErr = (modelEvent.App as BaseApp).ValidateSync(model);
        if (validateErr) {
          return validateErr;
        }
      }
      const execResult = (
        isNew ? (modelEvent.App as BaseApp).OnModelCreateExecute() : (modelEvent.App as BaseApp).OnModelUpdateExecute()
      ).Trigger(modelEvent, () => (modelEvent.App as BaseApp).saveCollectionSync(model, false, true));
      return ensureSyncHookResult(execResult, "OnModelSaveExecute");
    };
    const saveResult = (
      isNew ? (modelEvent.App as BaseApp).OnModelCreate() : (modelEvent.App as BaseApp).OnModelUpdate()
    ).Trigger(modelEvent, runValidatedExecute);
    const saveErr = ensureSyncHookResult(saveResult, "OnModelSave");
    if (saveErr) {
      const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
      const afterResult = (
        isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateError() : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
      ).Trigger(errorEvent, () => errorEvent.Error);
      const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveError");
      return afterErr ?? errorEvent.Error;
    }
    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
        if (txErr) {
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (
            isNew
              ? (modelEvent.App as BaseApp).OnModelAfterCreateError()
              : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
          ).Trigger(errorEvent, () => errorEvent.Error);
          return ensureSyncHookResult(result, "OnModelAfterSaveError") ?? null;
        }
        const result = (
          isNew
            ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
            : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
        ).Trigger(modelEvent, () => null);
        return ensureSyncHookResult(result, "OnModelAfterSaveSuccess") ?? null;
      });
      return null;
    }
    const afterResult = (
      isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess() : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
    ).Trigger(modelEvent, () => null);
    const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveSuccess");
    return afterErr ?? null;
  }

  private async saveGenericModel(
    model: Model,
    runValidation: boolean,
    runner?: (sql: string, values: SQLQueryBindings[]) => Promise<Error | null>,
  ): Promise<Error | null> {
    const isNew = model.IsNew();
    const modelEvent = new ModelEvent(this, model, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);

    const runValidatedExecute = async (): Promise<Error | null> => {
      if (runValidation) {
        const validateErr = await (modelEvent.App as BaseApp).Validate(model);
        if (validateErr) {
          return validateErr;
        }
      }

      return (await (
        isNew ? (modelEvent.App as BaseApp).OnModelCreateExecute() : (modelEvent.App as BaseApp).OnModelUpdateExecute()
      ).Trigger(modelEvent, async () => (modelEvent.App as BaseApp).persistGenericModel(model, runner))) as Error | null;
    };

    const saveErr = (await (
      isNew ? (modelEvent.App as BaseApp).OnModelCreate() : (modelEvent.App as BaseApp).OnModelUpdate()
    ).Trigger(modelEvent, runValidatedExecute)) as Error | null;
    if (saveErr) {
      if (isNew) {
        model.MarkAsNew();
      }
      const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
      const afterErr = (await (
        isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateError() : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
      ).Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
      return afterErr ?? errorEvent.Error;
    }

    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
        if (txErr) {
          if (isNew) {
            model.MarkAsNew();
          }
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (await (
            isNew
              ? (modelEvent.App as BaseApp).OnModelAfterCreateError()
              : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
          ).Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
          return result ?? null;
        }
        const result = (await (
          isNew
            ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
            : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
        ).Trigger(modelEvent, () => null)) as Error | null;
        return result ?? null;
      });
      return null;
    }

    const afterErr = (await (
      isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess() : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
    ).Trigger(modelEvent, () => null)) as Error | null;
    return afterErr ?? null;
  }

  private saveGenericModelSync(model: Model, runValidation: boolean): Error | null {
    const isNew = model.IsNew();
    const modelEvent = new ModelEvent(this, model, isNew ? ModelEventTypeCreate : ModelEventTypeUpdate);

    const runValidatedExecute = (): Error | null => {
      if (runValidation) {
        const validateErr = (modelEvent.App as BaseApp).ValidateSync(model);
        if (validateErr) {
          return validateErr;
        }
      }

      const execResult = (
        isNew ? (modelEvent.App as BaseApp).OnModelCreateExecute() : (modelEvent.App as BaseApp).OnModelUpdateExecute()
      ).Trigger(modelEvent, () => (modelEvent.App as BaseApp).persistGenericModelSync(model));
      return ensureSyncHookResult(execResult, "OnModelSaveExecute");
    };

    const saveResult = (
      isNew ? (modelEvent.App as BaseApp).OnModelCreate() : (modelEvent.App as BaseApp).OnModelUpdate()
    ).Trigger(modelEvent, runValidatedExecute);
    const saveErr = ensureSyncHookResult(saveResult, "OnModelSave");
    if (saveErr) {
      if (isNew) {
        model.MarkAsNew();
      }
      const errorEvent = new ModelErrorEvent(modelEvent, saveErr);
      const afterResult = (
        isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateError() : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
      ).Trigger(errorEvent, () => errorEvent.Error);
      const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveError");
      return afterErr ?? errorEvent.Error;
    }

    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
        if (txErr) {
          if (isNew) {
            model.MarkAsNew();
          }
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (
            isNew
              ? (modelEvent.App as BaseApp).OnModelAfterCreateError()
              : (modelEvent.App as BaseApp).OnModelAfterUpdateError()
          ).Trigger(errorEvent, () => errorEvent.Error);
          return ensureSyncHookResult(result, "OnModelAfterSaveError") ?? null;
        }
        const result = (
          isNew
            ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess()
            : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
        ).Trigger(modelEvent, () => null);
        return ensureSyncHookResult(result, "OnModelAfterSaveSuccess") ?? null;
      });
      return null;
    }

    const afterResult = (
      isNew ? (modelEvent.App as BaseApp).OnModelAfterCreateSuccess() : (modelEvent.App as BaseApp).OnModelAfterUpdateSuccess()
    ).Trigger(modelEvent, () => null);
    const afterErr = ensureSyncHookResult(afterResult, "OnModelAfterSaveSuccess");
    return afterErr ?? null;
  }

  async Validate(model: Model): Promise<Error | null> {
    const preValidator = model as Partial<PreValidator>;
    if (typeof preValidator.PreValidate === "function") {
      const preErr = preValidator.PreValidate(this);
      if (preErr) {
        return preErr;
      }
    }

    const event = new ModelEvent(this, model, ModelEventTypeValidate);
    event.AllowAsync = true;

    const runValidateNext = (modelEvent: ModelEvent): Error | null | Promise<Error | null> => {
      const postValidator = model as Partial<PostValidator>;
      if (typeof postValidator.PostValidate === "function") {
        const postErr = postValidator.PostValidate(modelEvent.App);
        if (postErr) {
          return postErr;
        }
      }

      const nextResult = modelEvent.Next();
      if (isPromiseLike(nextResult)) {
        return nextResult.then((result) => result as Error | null);
      }
      return nextResult as Error | null;
    };

    const isCollectionModel = !resolveRecordProxy(model) && model instanceof Collection;
    const triggerResult = this.#hooks.onModelValidate.Trigger(event, (modelEvent) => {
      if (!isCollectionModel) {
        return runValidateNext(modelEvent);
      }

      const original = model.isNew() ? null : (modelEvent.App as BaseApp).findCollectionById(model.LastSavedPK());
      return (modelEvent.App as BaseApp).validateCollection(model, original).then((validationErr) => {
        if (validationErr) {
          return validationErr;
        }
        return runValidateNext(modelEvent);
      });
    });

    if (isPromiseLike(triggerResult)) {
      const resolved = (await triggerResult) as Error | null;
      return resolved ?? null;
    }

    return (triggerResult as Error | null) ?? null;
  }

  ValidateSync(model: Model): Error | null {
    const preValidator = model as Partial<PreValidator>;
    if (typeof preValidator.PreValidate === "function") {
      const preErr = preValidator.PreValidate(this);
      if (preErr) {
        return preErr;
      }
    }

    const event = new ModelEvent(this, model, ModelEventTypeValidate);
    event.AllowAsync = false;
    const result = this.#hooks.onModelValidate.Trigger(event, (modelEvent) => {
      const recordInfo = resolveRecordProxy(model);
      if (!recordInfo && model instanceof Collection) {
        const original = model.isNew() ? null : (modelEvent.App as BaseApp).findCollectionById(model.LastSavedPK());
        const validationErr = (modelEvent.App as BaseApp).validateCollectionSync(model, original);
        if (validationErr) {
          return validationErr;
        }
      }

      const postValidator = model as Partial<PostValidator>;
      if (typeof postValidator.PostValidate === "function") {
        const postErr = postValidator.PostValidate(modelEvent.App);
        if (postErr) {
          return postErr;
        }
      }

      const nextResult = modelEvent.Next();
      if (nextResult instanceof Promise) {
        return new Error("async model validate handlers are not supported in sync validation");
      }
      return nextResult as Error | null;
    });

    return ensureSyncHookResult(result, "OnModelValidate");
  }

  async Delete(model: Model): Promise<Error | null> {
    const recordInfo = resolveRecordProxy(model);
    if (recordInfo) {
      const { record, model: eventModel } = recordInfo;
      const modelEvent = new ModelEvent(this, eventModel, ModelEventTypeDelete);
      const action = InterceptorActionDelete;
      const executeAction = InterceptorActionDeleteExecute;
      const afterSuccess = InterceptorActionAfterDelete;
      const afterError = InterceptorActionAfterDeleteError;
      const modelDeleteHook = (modelEvent.App as BaseApp).OnModelDelete();
      const modelDeleteExecuteHook = (modelEvent.App as BaseApp).OnModelDeleteExecute();
      const modelAfterDeleteSuccessHook = (modelEvent.App as BaseApp).OnModelAfterDeleteSuccess();
      const modelAfterDeleteErrorHook = (modelEvent.App as BaseApp).OnModelAfterDeleteError();

      const runDelete = async (): Promise<Error | null> =>
        (modelEvent.App as BaseApp).runRecordInterceptors(record, action, async () =>
          (modelEvent.App as BaseApp).runRecordInterceptors(record, executeAction, () =>
            (modelEvent.App as BaseApp).deleteRecord(record),
          ),
        );
      const runDeleteExecute = async (): Promise<Error | null> => {
        // Deviation: skip hook trigger wiring when there are no handlers.
        // This preserves behavior while reducing hot-path allocations in record deletes.
        if (modelDeleteExecuteHook.Length() === 0) {
          return runDelete();
        }

        return (await modelDeleteExecuteHook.Trigger(modelEvent, runDelete)) as Error | null;
      };
      const deleteErr =
        modelDeleteHook.Length() === 0
          ? await runDeleteExecute()
          : ((await modelDeleteHook.Trigger(modelEvent, runDeleteExecute)) as Error | null);

      if (deleteErr) {
        if (modelAfterDeleteErrorHook.Length() === 0) {
          const afterErr = await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => deleteErr);
          return afterErr ?? deleteErr;
        }

        const errorEvent = new ModelErrorEvent(modelEvent, deleteErr);
        const afterErr = (await modelAfterDeleteErrorHook.Trigger(errorEvent, async () =>
          (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => errorEvent.Error),
        )) as Error | null;
        return afterErr ?? errorEvent.Error;
      }

      if ((modelEvent.App as BaseApp).TxInfo()) {
        (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
          if (txErr) {
            if (modelAfterDeleteErrorHook.Length() === 0) {
              const result = await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => txErr);
              return result ?? null;
            }

            const errorEvent = new ModelErrorEvent(modelEvent, txErr);
            const result = (await modelAfterDeleteErrorHook.Trigger(errorEvent, async () =>
              (modelEvent.App as BaseApp).runRecordInterceptors(record, afterError, () => errorEvent.Error),
            )) as Error | null;
            return result ?? null;
          }

          if (modelAfterDeleteSuccessHook.Length() === 0) {
            const result = await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null);
            return result ?? null;
          }

          const result = (await modelAfterDeleteSuccessHook.Trigger(modelEvent, async () =>
            (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null),
          )) as Error | null;
          return result ?? null;
        });
        return null;
      }

      const afterErr =
        modelAfterDeleteSuccessHook.Length() === 0
          ? await (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null)
          : ((await modelAfterDeleteSuccessHook.Trigger(modelEvent, async () =>
              (modelEvent.App as BaseApp).runRecordInterceptors(record, afterSuccess, () => null),
            )) as Error | null);
      return afterErr ?? null;
    }

    if (!(model instanceof Collection)) {
      return this.deleteGenericModel(model);
    }

    const modelEvent = new ModelEvent(this, model, ModelEventTypeDelete);
    const deleteErr = (await (modelEvent.App as BaseApp)
      .OnModelDelete()
      .Trigger(modelEvent, () =>
        (modelEvent.App as BaseApp)
          .OnModelDeleteExecute()
          .Trigger(modelEvent, () => (modelEvent.App as BaseApp).deleteCollection(model, false)),
      )) as Error | null;
    if (deleteErr) {
      const errorEvent = new ModelErrorEvent(modelEvent, deleteErr);
      const afterErr = (await (modelEvent.App as BaseApp)
        .OnModelAfterDeleteError()
        .Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
      return afterErr ?? errorEvent.Error;
    }
    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
        if (txErr) {
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (await (modelEvent.App as BaseApp)
            .OnModelAfterDeleteError()
            .Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
          return result ?? null;
        }
        const result = (await (modelEvent.App as BaseApp)
          .OnModelAfterDeleteSuccess()
          .Trigger(modelEvent, () => null)) as Error | null;
        return result ?? null;
      });
      return null;
    }
    const afterErr = (await (modelEvent.App as BaseApp)
      .OnModelAfterDeleteSuccess()
      .Trigger(modelEvent, () => null)) as Error | null;
    return afterErr ?? null;
  }

  DeleteSync(model: Model): Error | null {
    if (this.syncWriteBlocked()) {
      return new Error("cannot delete synchronously while another transaction is active on this worker");
    }
    const recordInfo = resolveRecordProxy(model);
    if (recordInfo) {
      const { record, model: eventModel } = recordInfo;
      const modelEvent = new ModelEvent(this, eventModel, ModelEventTypeDelete);
      const action = InterceptorActionDelete;
      const executeAction = InterceptorActionDeleteExecute;
      const afterSuccess = InterceptorActionAfterDelete;
      const afterError = InterceptorActionAfterDeleteError;
      const modelDeleteHook = (modelEvent.App as BaseApp).OnModelDelete();
      const modelDeleteExecuteHook = (modelEvent.App as BaseApp).OnModelDeleteExecute();
      const modelAfterDeleteSuccessHook = (modelEvent.App as BaseApp).OnModelAfterDeleteSuccess();
      const modelAfterDeleteErrorHook = (modelEvent.App as BaseApp).OnModelAfterDeleteError();

      const runDelete = (): Error | null =>
        (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, action, () =>
          (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, executeAction, () =>
            (modelEvent.App as BaseApp).deleteRecordSync(record),
          ),
        );
      const runDeleteExecute = (): Error | null => {
        if (modelDeleteExecuteHook.Length() === 0) {
          return runDelete();
        }

        return ensureSyncHookResult(modelDeleteExecuteHook.Trigger(modelEvent, runDelete), "OnModelDeleteExecute");
      };
      const deleteErr =
        modelDeleteHook.Length() === 0
          ? runDeleteExecute()
          : ensureSyncHookResult(modelDeleteHook.Trigger(modelEvent, runDeleteExecute), "OnModelDelete");

      if (deleteErr) {
        if (modelAfterDeleteErrorHook.Length() === 0) {
          const afterErr = (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => deleteErr);
          return afterErr ?? deleteErr;
        }

        const errorEvent = new ModelErrorEvent(modelEvent, deleteErr);
        const afterErr = ensureSyncHookResult(
          modelAfterDeleteErrorHook.Trigger(errorEvent, () =>
            (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => errorEvent.Error),
          ),
          "OnModelAfterDeleteError",
        );
        return afterErr ?? errorEvent.Error;
      }

      if ((modelEvent.App as BaseApp).TxInfo()) {
        (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
          if (txErr) {
            if (modelAfterDeleteErrorHook.Length() === 0) {
              const result = (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => txErr);
              return result ?? null;
            }

            const errorEvent = new ModelErrorEvent(modelEvent, txErr);
            const result = ensureSyncHookResult(
              modelAfterDeleteErrorHook.Trigger(errorEvent, () =>
                (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterError, () => errorEvent.Error),
              ),
              "OnModelAfterDeleteError",
            );
            return result ?? null;
          }

          if (modelAfterDeleteSuccessHook.Length() === 0) {
            const result = (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null);
            return result ?? null;
          }

          const result = ensureSyncHookResult(
            modelAfterDeleteSuccessHook.Trigger(modelEvent, () =>
              (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null),
            ),
            "OnModelAfterDeleteSuccess",
          );
          return result ?? null;
        });
        return null;
      }

      const afterErr =
        modelAfterDeleteSuccessHook.Length() === 0
          ? (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null)
          : ensureSyncHookResult(
              modelAfterDeleteSuccessHook.Trigger(modelEvent, () =>
                (modelEvent.App as BaseApp).runRecordInterceptorsSync(record, afterSuccess, () => null),
              ),
              "OnModelAfterDeleteSuccess",
            );
      return afterErr ?? null;
    }

    if (!(model instanceof Collection)) {
      return this.deleteGenericModelSync(model);
    }

    const modelEvent = new ModelEvent(this, model, ModelEventTypeDelete);
    const deleteErr = ensureSyncHookResult(
      (modelEvent.App as BaseApp)
        .OnModelDelete()
        .Trigger(modelEvent, () =>
          (modelEvent.App as BaseApp)
            .OnModelDeleteExecute()
            .Trigger(modelEvent, () => (modelEvent.App as BaseApp).deleteCollection(model, true)),
        ),
      "OnModelDelete",
    );
    if (deleteErr) {
      const errorEvent = new ModelErrorEvent(modelEvent, deleteErr);
      const afterErr = ensureSyncHookResult(
        (modelEvent.App as BaseApp).OnModelAfterDeleteError().Trigger(errorEvent, () => errorEvent.Error),
        "OnModelAfterDeleteError",
      );
      return afterErr ?? errorEvent.Error;
    }
    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
        if (txErr) {
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (modelEvent.App as BaseApp).OnModelAfterDeleteError().Trigger(errorEvent, () => errorEvent.Error);
          return ensureSyncHookResult(result, "OnModelAfterDeleteError") ?? null;
        }
        const result = (modelEvent.App as BaseApp).OnModelAfterDeleteSuccess().Trigger(modelEvent, () => null);
        return ensureSyncHookResult(result, "OnModelAfterDeleteSuccess") ?? null;
      });
      return null;
    }
    const afterErr = ensureSyncHookResult(
      (modelEvent.App as BaseApp).OnModelAfterDeleteSuccess().Trigger(modelEvent, () => null),
      "OnModelAfterDeleteSuccess",
    );
    return afterErr ?? null;
  }

  async RunInTransaction(fn: (txApp: App) => Error | null | Promise<Error | null>): Promise<Error | null> {
    return RunInTransactionHelper(
      {
        app: this,
        db: () => this.NonconcurrentDB(),
        getTxInfo: () => this.#databaseContext.getStore()?.mainTxInfo ?? null,
        runWithTxInfo: (info, callback) => this.runWithTransactionContext("main", info, callback),
      },
      fn,
    );
  }

  RunInTransactionSync(fn: (txApp: App) => Error | null): Error | null {
    return RunInTransactionSyncHelper(
      {
        app: this,
        db: () => this.NonconcurrentDB(),
        getTxInfo: () => this.#databaseContext.getStore()?.mainTxInfo ?? null,
        runWithTxInfo: (info, callback) => this.runWithTransactionContext("main", info, callback),
      },
      fn,
    );
  }

  async AuxRunInTransaction(fn: (txApp: App) => Error | null | Promise<Error | null>): Promise<Error | null> {
    return AuxRunInTransactionHelper(
      {
        app: this,
        db: () => this.AuxNonconcurrentDB(),
        getTxInfo: () => this.#databaseContext.getStore()?.auxTxInfo ?? null,
        runWithTxInfo: (info, callback) => this.runWithTransactionContext("auxiliary", info, callback),
      },
      fn,
    );
  }

  AuxRunInTransactionSync(fn: (txApp: App) => Error | null): Error | null {
    return AuxRunInTransactionSyncHelper(
      {
        app: this,
        db: () => this.AuxNonconcurrentDB(),
        getTxInfo: () => this.#databaseContext.getStore()?.auxTxInfo ?? null,
        runWithTxInfo: (info, callback) => this.runWithTransactionContext("auxiliary", info, callback),
      },
      fn,
    );
  }

  // Bun port adds an async variant to accommodate request parsing and hook delays.
  async RunInTransactionAsync(fn: (txApp: App) => Promise<Error | null> | Error | null): Promise<Error | null> {
    return this.RunInTransaction(fn);
  }

  async AuxDelete(model: Model): Promise<Error | null> {
    return this.withDatabase(this.auxDb() as DbxDatabase, () => this.Delete(model));
  }

  AuxDeleteSync(model: Model): Error | null {
    return this.withDatabaseSync(this.auxDb() as DbxDatabase, () => this.DeleteSync(model));
  }

  // TruncateCollection deletes all records associated with the provided collection.
  //
  // The truncate operation is executed in a single transaction,
  // aka. either everything is deleted or none.
  //
  // Note that this method will also trigger the records related
  // cascade and file delete actions.
  async TruncateCollection(collection: Collection): Promise<Error | null> {
    return TruncateCollectionQuery(this, collection);
  }

  // ImportCollectionsByMarshaledJSON is the same as ImportCollections
  // but accept marshaled json array as import data (usually used for the autogenerated snapshots).
  async ImportCollectionsByMarshaledJSON(rawSliceOfMaps: string | Uint8Array, deleteMissing: boolean): Promise<Error | null> {
    return importCollectionsByMarshaledJSON(this, rawSliceOfMaps, deleteMissing);
  }

  ImportCollectionsByMarshaledJSONSync(rawSliceOfMaps: string | Uint8Array, deleteMissing: boolean): Error | null {
    return importCollectionsByMarshaledJSONSync(this, rawSliceOfMaps, deleteMissing);
  }

  // ImportCollections imports the provided collections data in a single transaction.
  //
  // For existing matching collections, the imported data is unmarshaled on top of the existing model.
  //
  // NB! If deleteMissing is true, ALL NON-SYSTEM COLLECTIONS AND SCHEMA FIELDS,
  // that are not present in the imported configuration, WILL BE DELETED
  // (this includes their related records data).
  async ImportCollections(toImport: Array<Record<string, unknown>>, deleteMissing: boolean): Promise<Error | null> {
    return importCollections(this, toImport, deleteMissing);
  }

  ImportCollectionsSync(toImport: Array<Record<string, unknown>>, deleteMissing: boolean): Error | null {
    return importCollectionsSync(this, toImport, deleteMissing);
  }

  SyncRecordTableSchema(newCollection: Collection, oldCollection: Collection | null): Promise<Error | null> {
    return this.syncRecordTableSchemaInternal(newCollection, oldCollection);
  }

  SyncRecordTableSchemaSync(newCollection: Collection, oldCollection: Collection | null): Error | null {
    return this.syncRecordTableSchemaSyncInternal(newCollection, oldCollection);
  }

  private validateRecord(record: RecordModel): Error | null {
    let errors: Record<string, Error> | null = null;
    for (const field of record.collection().Fields) {
      const asyncRequirement = field as unknown as Partial<AsyncValidationRequirement>;
      const requiresAsyncValidation =
        typeof asyncRequirement.RequiresAsyncValidation === "function"
          ? asyncRequirement.RequiresAsyncValidation()
          : asyncRequirement.RequiresAsyncValidation === true;
      if (requiresAsyncValidation) {
        if (!errors) {
          errors = {};
        }
        errors[field.GetName()] = newError(
          "validation_async_required",
          "This field requires async validation. Use app.Validate(...) or app.Save(...).",
        );
        continue;
      }

      const err = field.ValidateValue(this, record);
      if (err) {
        if (!errors) {
          errors = {};
        }
        errors[field.GetName()] = err;
      }
    }
    return errors ? new ValidationErrors(errors) : null;
  }

  private async validateRecordAsync(record: RecordModel): Promise<Error | null> {
    let errors: Record<string, Error> | null = null;
    for (const field of record.collection().Fields) {
      const asyncValidator = field as unknown as Partial<AsyncFieldValueValidator>;
      const maybeErr =
        typeof asyncValidator.ValidateValueAsync === "function"
          ? asyncValidator.ValidateValueAsync(this, record)
          : field.ValidateValue(this, record);
      const err = maybeErr instanceof Promise ? ((await maybeErr) as Error | null) : (maybeErr as Error | null);
      if (err) {
        if (!errors) {
          errors = {};
        }
        errors[field.GetName()] = err;
      }
    }
    return errors ? new ValidationErrors(errors) : null;
  }

  private hasAsyncRecordValidator(record: RecordModel): boolean {
    for (const field of record.collection().Fields) {
      const asyncValidator = field as unknown as Partial<AsyncFieldValueValidator>;
      if (typeof asyncValidator.ValidateValueAsync === "function") {
        return true;
      }
    }
    return false;
  }

  private onRecordSaveExecute(record: RecordModel): Error | null {
    if (!record.collection().IsAuth()) {
      return null;
    }

    if (!record.IsNew()) {
      let lastSavedRecord: RecordModel;
      try {
        lastSavedRecord = this.FindRecordById(record.collection(), record.Id);
      } catch (error) {
        return error as Error;
      }

      if (
        lastSavedRecord.TokenKey() === record.TokenKey() &&
        (lastSavedRecord.Get(FieldNamePassword) !== record.Get(FieldNamePassword) || lastSavedRecord.Email() !== record.Email())
      ) {
        record.RefreshTokenKey();
      }
    }

    const authCollections = this.FindAllCollections(CollectionTypeAuth);
    for (const collection of authCollections) {
      if (collection.Id === record.collection().Id) {
        continue;
      }
      const existing = this.findRecordByIdOrNull(collection, record.Id);
      if (existing) {
        return new ValidationErrors({
          id: newError("validation_invalid_auth_id", "Invalid or duplicated auth record id."),
        });
      }
    }

    return null;
  }

  private async handleRecordDeleteExecute(event: RecordEvent): Promise<Error | null> {
    const record = event.Record;
    if (!record) {
      return new Error("missing record in record delete event");
    }
    const refs = this.FindCachedCollectionReferences(record.collection());

    const originalApp = event.App;
    const txErr = await this.RunInTransaction(async (txApp) => {
      event.App = txApp;
      const nextResult = await event.Next();
      if (nextResult instanceof Error) {
        return nextResult;
      }

      return cascadeRecordDelete(txApp, record, refs);
    });
    event.App = originalApp;

    return txErr ?? null;
  }

  private async persistRecord(record: RecordModel): Promise<Error | null> {
    let data: Record<string, unknown>;
    try {
      data = record.DBExport();
    } catch (error) {
      return error as Error;
    }

    if (!("id" in data) || !data.id) {
      data.id = record.Id;
    }
    if (!data.id) {
      return new Error("empty primary key is not allowed");
    }

    const db = this.db() as DbxDatabase;
    const keys = Object.keys(data);
    const persist = () => {
      try {
        if (record.IsNew()) {
          const values = keys.map((key) => normalizeDbValue(data[key]));
          const statementKey = `insert:${record.TableName()}:${keys.join(",")}`;
          const statement = getPreparedRecordWriteStmt(db, statementKey, () => {
            const columns = keys.map((key) => `"${key}"`).join(", ");
            const placeholders = keys.map(() => "?").join(", ");
            return `insert into "${record.TableName()}" (${columns}) values (${placeholders})`;
          });
          statement.run(...values);
        } else {
          const columns = keys.filter((key) => key !== "id");
          if (columns.length > 0) {
            const values = columns.map((key) => normalizeDbValue(data[key]));
            values.push(record.Id);
            const statementKey = `update:${record.TableName()}:${columns.join(",")}`;
            const statement = getPreparedRecordWriteStmt(db, statementKey, () => {
              const assignments = columns.map((key) => `"${key}" = ?`).join(", ");
              return `update "${record.TableName()}" set ${assignments} where id = ?`;
            });
            statement.run(...values);
          }
        }
      } catch (err) {
        return err instanceof Error ? err : new Error(String(err));
      }
      return null;
    };
    const dbErr = await baseImmediateLockRetry(db, persist);

    if (dbErr) {
      return NormalizeUniqueIndexError(dbErr, record.collection().name, record.collection().Fields.FieldNames());
    }

    // Not PostScan(): as in PocketBase, Original() keeps the state from when the
    // record was loaded, so that the after-save hooks can see what changed.
    record.MarkAsNotNew();
    return null;
  }

  private persistRecordSync(record: RecordModel): Error | null {
    let data: Record<string, unknown>;
    try {
      data = record.DBExport();
    } catch (error) {
      return error as Error;
    }

    if (!("id" in data) || !data.id) {
      data.id = record.Id;
    }
    if (!data.id) {
      return new Error("empty primary key is not allowed");
    }

    const db = this.db() as DbxDatabase;
    const keys = Object.keys(data);
    const dbErr = baseLockRetrySync(() => {
      try {
        if (record.IsNew()) {
          const values = keys.map((key) => normalizeDbValue(data[key]));
          const statementKey = `insert:${record.TableName()}:${keys.join(",")}`;
          const statement = getPreparedRecordWriteStmt(db, statementKey, () => {
            const columns = keys.map((key) => `"${key}"`).join(", ");
            const placeholders = keys.map(() => "?").join(", ");
            return `insert into "${record.TableName()}" (${columns}) values (${placeholders})`;
          });
          statement.run(...values);
        } else {
          const columns = keys.filter((key) => key !== "id");
          if (columns.length > 0) {
            const values = columns.map((key) => normalizeDbValue(data[key]));
            values.push(record.Id);
            const statementKey = `update:${record.TableName()}:${columns.join(",")}`;
            const statement = getPreparedRecordWriteStmt(db, statementKey, () => {
              const assignments = columns.map((key) => `"${key}" = ?`).join(", ");
              return `update "${record.TableName()}" set ${assignments} where id = ?`;
            });
            statement.run(...values);
          }
        }
      } catch (err) {
        return err instanceof Error ? err : new Error(String(err));
      }
      return null;
    }, defaultMaxLockRetries);

    if (dbErr) {
      return NormalizeUniqueIndexError(dbErr, record.collection().name, record.collection().Fields.FieldNames());
    }

    // Not PostScan(): as in PocketBase, Original() keeps the state from when the
    // record was loaded, so that the after-save hooks can see what changed.
    record.MarkAsNotNew();
    return null;
  }

  private async persistGenericModel(
    model: Model,
    runner?: (sql: string, values: SQLQueryBindings[]) => Promise<Error | null>,
  ): Promise<Error | null> {
    let data: Record<string, unknown>;
    try {
      data = exportGenericModel(model, this);
    } catch (error) {
      return error instanceof Error ? error : new Error(String(error));
    }

    if (!("id" in data) || !data.id) {
      data.id = model.PK();
    }

    if (!data.id) {
      return new Error("empty primary key is not allowed");
    }

    const keys = Object.keys(data);
    if (keys.length === 0) {
      return null;
    }

    // The log worker already runs off-thread. Local writes must yield to any
    // transaction holding the writer lock on this same Bun worker.
    const run = (sql: string, values: SQLQueryBindings[]) =>
      runner ? baseLockRetry(() => runner(sql, values), defaultMaxLockRetries) : runWithLockRetry(this.db(), sql, values);
    let dbErr: Error | null = null;
    try {
      if (model.IsNew()) {
        const columns = keys.map((key) => `"${key}"`).join(", ");
        const placeholders = keys.map(() => "?").join(", ");
        const values = keys.map((key) => normalizeDbValue(data[key]));
        dbErr = await run(`insert into {{${model.TableName()}}} (${columns}) values (${placeholders})`, values);
      } else {
        const columns = keys.filter((key) => key !== "id");
        if (columns.length > 0) {
          const assignments = columns.map((key) => `"${key}" = ?`).join(", ");
          const values = columns.map((key) => normalizeDbValue(data[key]));
          values.push(normalizeDbValue(model.PK() ?? data.id));
          dbErr = await run(`update {{${model.TableName()}}} set ${assignments} where [[id]] = ?`, values);
        }
      }
    } catch (error) {
      return error as Error;
    }

    if (dbErr) {
      return dbErr;
    }

    model.MarkAsNotNew();

    return null;
  }

  private persistGenericModelSync(model: Model): Error | null {
    let data: Record<string, unknown>;
    try {
      data = exportGenericModel(model, this);
    } catch (error) {
      return error instanceof Error ? error : new Error(String(error));
    }

    if (!("id" in data) || !data.id) {
      data.id = model.PK();
    }

    if (!data.id) {
      return new Error("empty primary key is not allowed");
    }

    const keys = Object.keys(data);
    if (keys.length === 0) {
      return null;
    }

    const dbErr = baseLockRetrySync(() => {
      try {
        if (model.IsNew()) {
          const columns = keys.map((key) => `"${key}"`).join(", ");
          const placeholders = keys.map(() => "?").join(", ");
          const values = keys.map((key) => normalizeDbValue(data[key]));
          const sql = `insert into {{${model.TableName()}}} (${columns}) values (${placeholders})`;
          this.db().run(sql, values);
        } else {
          const columns = keys.filter((key) => key !== "id");
          if (columns.length > 0) {
            const assignments = columns.map((key) => `"${key}" = ?`).join(", ");
            const values = columns.map((key) => normalizeDbValue(data[key]));
            values.push(normalizeDbValue(model.PK() ?? data.id));
            const sql = `update {{${model.TableName()}}} set ${assignments} where [[id]] = ?`;
            this.db().run(sql, values);
          }
        }
      } catch (error) {
        return error as Error;
      }
      return null;
    }, defaultMaxLockRetries);

    if (dbErr) {
      return dbErr;
    }

    model.MarkAsNotNew();

    return null;
  }

  private async deleteRecord(record: RecordModel): Promise<Error | null> {
    const pk = record.LastSavedPK();
    if (!pk) {
      return new Error("the model can be deleted only if it is existing and has a non-empty primary key");
    }

    return runWithLockRetry(this.db(), `delete from {{${record.TableName()}}} where id = ?`, [pk]);
  }

  private deleteRecordSync(record: RecordModel): Error | null {
    const pk = record.LastSavedPK();
    if (!pk) {
      return new Error("the model can be deleted only if it is existing and has a non-empty primary key");
    }

    return baseLockRetrySync(() => {
      try {
        this.db().run(`delete from {{${record.TableName()}}} where id = ?`, [pk]);
        return null;
      } catch (error) {
        return error as Error;
      }
    }, defaultMaxLockRetries);
  }

  private async deleteGenericModel(model: Model): Promise<Error | null> {
    const pk = model.LastSavedPK();
    if (!pk) {
      return new Error("the model can be deleted only if it is existing and has a non-empty primary key");
    }

    const modelEvent = new ModelEvent(this, model, ModelEventTypeDelete);

    const deleteErr = (await (modelEvent.App as BaseApp)
      .OnModelDelete()
      .Trigger(modelEvent, () =>
        (modelEvent.App as BaseApp)
          .OnModelDeleteExecute()
          .Trigger(modelEvent, async () =>
            runWithLockRetry(modelEvent.App.db(), `delete from {{${model.TableName()}}} where [[id]] = ?`, [
              normalizeDbValue(pk),
            ]),
          ),
      )) as Error | null;

    if (deleteErr) {
      const errorEvent = new ModelErrorEvent(modelEvent, deleteErr);
      const afterErr = (await (modelEvent.App as BaseApp)
        .OnModelAfterDeleteError()
        .Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
      return afterErr ?? errorEvent.Error;
    }

    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete(async (txErr) => {
        if (txErr) {
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (await (modelEvent.App as BaseApp)
            .OnModelAfterDeleteError()
            .Trigger(errorEvent, () => errorEvent.Error)) as Error | null;
          return result ?? null;
        }
        const result = (await (modelEvent.App as BaseApp)
          .OnModelAfterDeleteSuccess()
          .Trigger(modelEvent, () => null)) as Error | null;
        return result ?? null;
      });
      return null;
    }

    const afterErr = (await (modelEvent.App as BaseApp)
      .OnModelAfterDeleteSuccess()
      .Trigger(modelEvent, () => null)) as Error | null;
    return afterErr ?? null;
  }

  private deleteGenericModelSync(model: Model): Error | null {
    const pk = model.LastSavedPK();
    if (!pk) {
      return new Error("the model can be deleted only if it is existing and has a non-empty primary key");
    }

    const modelEvent = new ModelEvent(this, model, ModelEventTypeDelete);

    const deleteErr = ensureSyncHookResult(
      (modelEvent.App as BaseApp).OnModelDelete().Trigger(modelEvent, () =>
        (modelEvent.App as BaseApp).OnModelDeleteExecute().Trigger(modelEvent, () =>
          baseLockRetrySync(() => {
            try {
              (modelEvent.App as BaseApp)
                .db()
                .run(`delete from {{${model.TableName()}}} where [[id]] = ?`, [normalizeDbValue(pk)]);
              return null;
            } catch (error) {
              return error as Error;
            }
          }, defaultMaxLockRetries),
        ),
      ),
      "OnModelDelete",
    );

    if (deleteErr) {
      const errorEvent = new ModelErrorEvent(modelEvent, deleteErr);
      const afterErr = ensureSyncHookResult(
        (modelEvent.App as BaseApp).OnModelAfterDeleteError().Trigger(errorEvent, () => errorEvent.Error),
        "OnModelAfterDeleteError",
      );
      return afterErr ?? errorEvent.Error;
    }

    if ((modelEvent.App as BaseApp).TxInfo()) {
      (modelEvent.App as BaseApp).TxInfo()!.OnComplete((txErr) => {
        if (txErr) {
          const errorEvent = new ModelErrorEvent(modelEvent, txErr);
          const result = (modelEvent.App as BaseApp).OnModelAfterDeleteError().Trigger(errorEvent, () => errorEvent.Error);
          return ensureSyncHookResult(result, "OnModelAfterDeleteError") ?? null;
        }
        const result = (modelEvent.App as BaseApp).OnModelAfterDeleteSuccess().Trigger(modelEvent, () => null);
        return ensureSyncHookResult(result, "OnModelAfterDeleteSuccess") ?? null;
      });
      return null;
    }

    const afterErr = ensureSyncHookResult(
      (modelEvent.App as BaseApp).OnModelAfterDeleteSuccess().Trigger(modelEvent, () => null),
      "OnModelAfterDeleteSuccess",
    );
    return afterErr ?? null;
  }

  private saveSettings(settings: Settings): Error | null {
    const now = NowDateTime().String();
    const raw = JSON.stringify(settings.toRaw());
    const encryptionKey = process.env[this.#encryptionEnv] ?? "";
    const value = encryptionKey ? encrypt(Buffer.from(raw, "utf8"), encryptionKey) : raw;

    if (settings.IsNew()) {
      this.db().run("insert into _params (id, value, created, updated) values (?, ?, ?, ?)", [settings.PK(), value, now, now]);
      settings.MarkAsNotNew();
    } else {
      const changes = this.db().run("update _params set value = ?, updated = ? where id = ?", [value, now, settings.PK()]);
      if (changes.changes === 0) {
        this.db().run("insert into _params (id, value, created, updated) values (?, ?, ?, ?)", [
          settings.PK(),
          value,
          now,
          now,
        ]);
      }
      settings.MarkAsNotNew();
    }

    return null;
  }

  private prepareCollectionForSave(collection: Collection): void {
    if (!collection.type) {
      collection.type = "base";
    }

    if (collection.isNew()) {
      collection.initDefaultId();
      collection.created = NowDateTime();
    }
    collection.updated = NowDateTime();

    collection.Fields = NewFieldsList(...collection.Fields);
    collection.initDefaultFields();
    if (collection.isAuth()) {
      collection.unsetMissingOAuth2MappedFields();
    }
    collection.updateGeneratedIdIfExists(this);

    // normalize indexes table name
    for (let i = 0; i < collection.indexes.length; i += 1) {
      const parsed = parseIndex(collection.indexes[i] ?? "");
      if (parsed.tableName === collection.name) {
        continue;
      }

      parsed.tableName = collection.name;

      const normalized = parsed.build();
      if (!normalized) {
        continue; // leave to the model validator to decide whether to return an error
      }

      collection.indexes[i] = normalized;
    }

    normalizeCollectionFields(collection);
  }

  private async saveCollection(collection: Collection, runValidation: boolean, prepared = false): Promise<Error | null> {
    const original = collection.isNew() ? null : this.findCollectionById(collection.LastSavedPK());

    if (!prepared) {
      this.prepareCollectionForSave(collection);
    }

    if (runValidation) {
      const validationErr = await this.Validate(collection);
      if (validationErr) {
        return validationErr;
      }
    }

    if (collection.isView()) {
      let viewFields: FieldsList;
      let query = collection.ViewQuery;
      try {
        viewFields = await this.CreateViewFields(query);
      } catch (error) {
        return error as Error;
      }

      // delete old renamed view
      if (original) {
        const deleteErr = await this.RunInTransaction((txApp) => txApp.DeleteView(original.name));
        if (deleteErr) {
          return deleteErr;
        }
      }

      try {
        query = await normalizeViewQueryId(this, query);
      } catch (error) {
        return new Error(`failed to normalize view query id: ${(error as Error).message}`);
      }

      const saveViewErr = await this.SaveView(collection.name, query);
      if (saveViewErr) {
        return saveViewErr;
      }

      collection.Fields = viewFields;
    }

    const fieldsJson = JSON.stringify(collection.Fields.toJSON());
    const indexesJson = JSON.stringify(collection.indexes ?? []);
    const optionsJson = JSON.stringify(collection.options ?? {});
    const now = collection.updated.toString();
    const created = collection.created.toString();

    if (collection.isNew()) {
      const err = await runWithLockRetry(
        this.db(),
        `insert into _collections
          (id, system, type, name, fields, indexes, listRule, viewRule, createRule, updateRule, deleteRule, options, created, updated)
         values
          (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          collection.id,
          collection.system ? 1 : 0,
          collection.type,
          collection.name,
          fieldsJson,
          indexesJson,
          collection.listRule ?? null,
          collection.viewRule ?? null,
          collection.createRule ?? null,
          collection.updateRule ?? null,
          collection.deleteRule ?? null,
          optionsJson,
          created,
          now,
        ],
      );
      if (err) return err;
      collection.markNew(false);
    } else {
      const err = await runWithLockRetry(
        this.db(),
        `update _collections
          set system = ?, type = ?, name = ?, fields = ?, indexes = ?, listRule = ?, viewRule = ?, createRule = ?, updateRule = ?, deleteRule = ?, options = ?, updated = ?
         where id = ?`,
        [
          collection.system ? 1 : 0,
          collection.type,
          collection.name,
          fieldsJson,
          indexesJson,
          collection.listRule ?? null,
          collection.viewRule ?? null,
          collection.createRule ?? null,
          collection.updateRule ?? null,
          collection.deleteRule ?? null,
          optionsJson,
          now,
          collection.id,
        ],
      );
      if (err) return err;
    }

    const syncErr = await this.syncRecordTableSchemaInternal(collection, original);
    if (syncErr) {
      return syncErr;
    }

    const reloadErr = this.ReloadCachedCollections();
    if (reloadErr) {
      this.Logger().Warn("Failed to reload collections cache", "error", reloadErr);
    }

    // trigger an update for all views with changed fields as a result of the current collection save
    // (only log the error to allow users to adjust the problematic view queries from the UI)
    const depViewsErr = await resaveViewsWithChangedFields(this, collection.id);
    if (depViewsErr) {
      this.Logger().Warn(
        `Dependent view collection(s) may need to be updated after ${collection.name} collection change`,
        "error",
        depViewsErr,
      );
    }

    return null;
  }

  private saveCollectionSync(collection: Collection, runValidation: boolean, prepared = false): Error | null {
    const original = collection.isNew() ? null : this.findCollectionById(collection.LastSavedPK());

    if (!prepared) {
      this.prepareCollectionForSave(collection);
    }

    if (runValidation) {
      const validationErr = this.ValidateSync(collection);
      if (validationErr) {
        return validationErr;
      }
    }

    if (collection.isView()) {
      let viewFields: FieldsList;
      let query = collection.ViewQuery;
      try {
        viewFields = this.CreateViewFieldsSync(query);
      } catch (error) {
        return error as Error;
      }

      if (original) {
        const deleteErr = this.DeleteView(original.name);
        if (deleteErr) {
          return deleteErr;
        }
      }

      try {
        query = normalizeViewQueryIdSync(this, query);
      } catch (error) {
        return new Error(`failed to normalize view query id: ${(error as Error).message}`);
      }

      const saveViewErr = this.SaveViewSync(collection.name, query);
      if (saveViewErr) {
        return saveViewErr;
      }

      collection.Fields = viewFields;
    }

    const fieldsJson = JSON.stringify(collection.Fields.toJSON());
    const indexesJson = JSON.stringify(collection.indexes ?? []);
    const optionsJson = JSON.stringify(collection.options ?? {});
    const now = collection.updated.toString();
    const created = collection.created.toString();

    if (collection.isNew()) {
      this.db().run(
        `insert into _collections
          (id, system, type, name, fields, indexes, listRule, viewRule, createRule, updateRule, deleteRule, options, created, updated)
         values
          (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          collection.id,
          collection.system ? 1 : 0,
          collection.type,
          collection.name,
          fieldsJson,
          indexesJson,
          collection.listRule ?? null,
          collection.viewRule ?? null,
          collection.createRule ?? null,
          collection.updateRule ?? null,
          collection.deleteRule ?? null,
          optionsJson,
          created,
          now,
        ],
      );
      collection.markNew(false);
    } else {
      this.db().run(
        `update _collections
          set system = ?, type = ?, name = ?, fields = ?, indexes = ?, listRule = ?, viewRule = ?, createRule = ?, updateRule = ?, deleteRule = ?, options = ?, updated = ?
         where id = ?`,
        [
          collection.system ? 1 : 0,
          collection.type,
          collection.name,
          fieldsJson,
          indexesJson,
          collection.listRule ?? null,
          collection.viewRule ?? null,
          collection.createRule ?? null,
          collection.updateRule ?? null,
          collection.deleteRule ?? null,
          optionsJson,
          now,
          collection.id,
        ],
      );
    }

    const syncErr = this.syncRecordTableSchemaSyncInternal(collection, original);
    if (syncErr) {
      return syncErr;
    }

    const reloadErr = this.ReloadCachedCollections();
    if (reloadErr) {
      this.Logger().Warn("Failed to reload collections cache", "error", reloadErr);
    }

    // trigger an update for all views with changed fields as a result of the current collection save
    // (only log the error to allow users to adjust the problematic view queries from the UI)
    const depViewsErr = resaveViewsWithChangedFieldsSync(this, collection.id);
    if (depViewsErr) {
      this.Logger().Warn(
        `Dependent view collection(s) may need to be updated after ${collection.name} collection change`,
        "error",
        depViewsErr,
      );
    }

    return null;
  }

  private deleteCollection(collection: Collection, sync: boolean): Error | null | Promise<Error | null> {
    if (collection.system) {
      return new Error(`[${collection.name}] system collections cannot be deleted`);
    }
    const pk = collection.LastSavedPK();
    if (!pk) {
      return new Error("the model can be deleted only if it is existing and has a non-empty primary key");
    }

    if (collection.integrityChecksEnabled()) {
      // ensure that there aren't any existing references.
      // note: the select is outside of the transaction to prevent SQLITE_LOCKED error when mixing read&write in a single transaction
      let references: Map<Collection, unknown[]>;
      try {
        references = this.FindCollectionReferences(collection, collection.id);
      } catch (error) {
        return new Error(`[${collection.name}] failed to check collection references: ${(error as Error).message}`);
      }
      if (references.size > 0) {
        const names = Array.from(references.keys()).map((ref) => ref.name);
        return new Error(`[${collection.name}] failed to delete due to existing relation references: ${names.join(", ")}`);
      }
    }

    // delete the related view or records table
    const dropTable = (txApp: App) => {
      const dropErr = dropCollectionIndexes(txApp, collection);
      if (dropErr) {
        return dropErr;
      }
      return collection.isView() ? txApp.DeleteView(collection.name) : txApp.DeleteTable(collection.name);
    };

    const removeModel = (txApp: App, viewErr: Error | null) => {
      if (viewErr) {
        return new Error(`[${collection.name}] failed to delete due to existing view dependency: ${viewErr.message}`);
      }
      txApp.db().run("delete from _collections where id = ?", [pk]);
      return null;
    };

    const finish = (deleteErr: Error | null) => {
      if (deleteErr) return deleteErr;
      const reloadErr = this.ReloadCachedCollections();
      if (reloadErr) {
        this.Logger().Warn("Failed to reload collections cache", "error", reloadErr);
      }
      return null;
    };

    // trigger views resave to check for dependencies
    if (sync) {
      return finish(
        this.RunInTransactionSync((txApp) => {
          const err = dropTable(txApp);
          if (err) return err;
          const viewErr = collection.integrityChecksEnabled() ? resaveViewsWithChangedFieldsSync(txApp, collection.id) : null;
          return removeModel(txApp, viewErr);
        }),
      );
    }
    return this.RunInTransaction(async (txApp) => {
      const err = dropTable(txApp);
      if (err) return err;
      const viewErr = collection.integrityChecksEnabled() ? await resaveViewsWithChangedFields(txApp, collection.id) : null;
      return removeModel(txApp, viewErr);
    }).then(finish);
  }

  private async validateCollection(collection: Collection, original: Collection | null): Promise<Error | null> {
    return validateCollection(this, collection, original);
  }

  private validateCollectionSync(collection: Collection, original: Collection | null): Error | null {
    return validateCollectionSync(this, collection, original);
  }

  private async syncRecordTableSchemaInternal(
    newCollection: Collection,
    oldCollection: Collection | null,
  ): Promise<Error | null> {
    return syncRecordTableSchema(this, newCollection, oldCollection);
  }

  private syncRecordTableSchemaSyncInternal(newCollection: Collection, oldCollection: Collection | null): Error | null {
    return syncRecordTableSchemaSync(this, newCollection, oldCollection);
  }

  // registerAutobackupHooks registers the autobackup app serve hooks.
  private registerBaseHooks(): void {
    this.OnModelAfterDeleteSuccess().Bind({
      Id: "__pbFilesManagerDelete__",
      Func: async (event) => {
        const model = event.Model;
        if (!model) {
          return event.Next();
        }

        const baseFilesPath = resolveBaseFilesPath(model);
        if (!baseFilesPath || !supportFiles(model)) {
          return event.Next();
        }

        let fsys;
        try {
          fsys = await this.NewFilesystemAsync();
        } catch (error) {
          this.Logger().Error("Failed to initialize filesystem for delete hook", "error", String(error));
          return event.Next();
        }

        await using managedFsys = fsys;
        const prefix = baseFilesPath.replace(/\/+$/g, "") + "/";
        const failed = await managedFsys.DeletePrefix(prefix);
        if (failed.length > 0) {
          this.Logger().Error("Failed to delete storage prefix", "prefix", prefix);
        }

        return event.Next();
      },
    });

    this.OnServe().Bind({
      Id: "__pbCronStart__",
      Priority: 999,
      Func: (event) => {
        if (runsClusterSingletons()) {
          this.Cron().Start();
        }
        return event.Next();
      },
    });

    this.OnBootstrapClear().Bind({
      Id: "__pbCronStop__",
      Priority: 999,
      Func: (event) => {
        this.Cron().Stop();
        return event.Next();
      },
    });

    this.Cron().Add("__pbDBOptimize__", "0 */12 * * *", () => {
      try {
        this.db().query("PRAGMA wal_checkpoint(TRUNCATE)").run();
      } catch (error) {
        this.Logger().Warn("Failed to run periodic PRAGMA wal_checkpoint for the main DB", "error", String(error));
      }

      try {
        this.auxDb().query("PRAGMA wal_checkpoint(TRUNCATE)").run();
      } catch (error) {
        this.Logger().Warn("Failed to run periodic PRAGMA wal_checkpoint for the auxiliary DB", "error", String(error));
      }

      try {
        // Include all tables, even those not recently queried.
        this.db().query("PRAGMA optimize=0x1fffe").run();
      } catch (error) {
        this.Logger().Warn("Failed to run periodic PRAGMA optimize for the main DB", "error", String(error));
      }
      try {
        this.auxDb().query("PRAGMA optimize=0x1fffe").run();
      } catch (error) {
        this.Logger().Warn("Failed to run periodic PRAGMA optimize for the auxiliary DB", "error", String(error));
      }
    });

    // Count before/after deletion, as drivers need not return affected rows.
    let totalDeletedSinceVacuum = 0;
    this.Cron().Add("__pbLogsCleanup__", "0 */6 * * *", () => {
      let oldCount = 0;
      let newCount = 0;
      try {
        oldCount = this.CountLogs();
      } catch (error) {
        this.Logger().Warn("Failed to count logs before delete", "error", error);
      }
      const createdBefore = NowDateTime()
        .addDate(0, 0, -1 * this.settings().logs.maxDays)
        .time();
      const deleteErr = this.DeleteOldLogs(createdBefore);
      if (deleteErr) {
        this.Logger().Warn("Failed to delete old logs", "error", deleteErr);
      }
      try {
        newCount = this.CountLogs();
      } catch (error) {
        this.Logger().Warn("Failed to count logs after delete", "error", error);
      }
      // Try to free up unused disk space if a lot of logs have been deleted.
      totalDeletedSinceVacuum += Math.max(oldCount - newCount, 0);
      if (totalDeletedSinceVacuum >= 50000) {
        totalDeletedSinceVacuum = 0;
        const error = this.AuxVacuum();
        if (error) this.Logger().Warn("Failed to VACUUM aux database after cleanup", "error", error);
      }
      // Force a checkpoint to limit WAL growth after slower deletes or vacuum.
      try {
        this.auxDb().query("PRAGMA wal_checkpoint(TRUNCATE)").run();
      } catch (error) {
        this.Logger().Warn("Failed to run PRAGMA wal_checkpoint after logs cleanup", "error", error);
      }
    });
  }

  // registerAutobackupHooks registers the autobackup app serve hooks.
  private registerAutobackupHooks(): void {
    registerAutobackupHooksHelper(this);
  }

  private registerSettingsHooks(): void {
    const systemHookIdSettings = "__pbSettingsSystemHook__";

    const saveFunc = (me: ModelEvent): Error | Promise<Error | null> | null => {
      const handleNextSync = (nextErr: Error | null): Error | null => {
        if (nextErr) {
          return nextErr;
        }

        const model = me.Model;
        if (model && model.PK() === ParamsKeySettings) {
          const postErr = me.App.settings().PostScan();
          const reloadErr = me.App.ReloadSettings();
          if (postErr && reloadErr) {
            return new Error(`${postErr.message}; ${reloadErr.message}`);
          }
          return postErr ?? reloadErr ?? null;
        }

        return null;
      };

      const handleNextAsync = async (nextErr: Error | null): Promise<Error | null> => {
        if (nextErr) {
          return nextErr;
        }

        const model = me.Model;
        if (model && model.PK() === ParamsKeySettings) {
          const postErr = me.App.settings().PostScan();
          // PocketBun-only async path: keep settings save hooks non-blocking when save pipeline is async.
          const reloadErr = await (me.App as BaseApp).ReloadSettingsAsync();
          if (postErr && reloadErr) {
            return new Error(`${postErr.message}; ${reloadErr.message}`);
          }
          return postErr ?? reloadErr ?? null;
        }

        return null;
      };

      const nextResult = me.Next();
      if (nextResult instanceof Promise) {
        return nextResult.then((err) => handleNextAsync(err as Error | null));
      }

      return handleNextSync(nextResult as Error | null);
    };

    this.OnModelAfterCreateSuccess([ParamsTableName]).Bind({
      Id: systemHookIdSettings,
      Priority: -999,
      Func: saveFunc,
    });

    this.OnModelAfterUpdateSuccess([ParamsTableName]).Bind({
      Id: systemHookIdSettings,
      Priority: -999,
      Func: saveFunc,
    });

    this.OnModelDelete([ParamsTableName]).Bind({
      Id: systemHookIdSettings,
      Priority: -999,
      Func: (me) => {
        const model = me.Model;
        if (model && model.PK() === ParamsKeySettings) {
          return new Error("the app params settings cannot be deleted");
        }
        return me.Next();
      },
    });

    this.OnCollectionUpdate().Bind({
      Id: systemHookIdSettings,
      Priority: 99,
      Func: (event) => {
        let oldCollection: Collection;
        try {
          oldCollection = event.App.FindCachedCollectionByNameOrId(event.Collection?.id ?? "");
        } catch (error) {
          return error as Error;
        }

        const syncRenamedRateLimitRules = (): boolean => {
          if (!event.Collection || oldCollection.name === event.Collection.name) {
            return false;
          }

          let hasChange = false;
          const rules = event.App.settings().rateLimits.rules;
          for (const rule of rules) {
            if (rule.label && rule.label.startsWith(`${oldCollection.name}:`)) {
              rule.label = rule.label.replace(`${oldCollection.name}:`, `${event.Collection.name}:`);
              hasChange = true;
            }
          }

          if (hasChange) {
            event.App.settings().rateLimits.rules = rules;
          }

          return hasChange;
        };

        const handleNextSync = (nextErr: Error | null): Error | null => {
          if (nextErr) {
            return nextErr;
          }

          if (syncRenamedRateLimitRules()) {
            const saveErr = event.App.SaveSync(event.App.settings());
            if (saveErr) {
              return saveErr;
            }
          }

          return null;
        };

        const handleNextAsync = async (nextErr: Error | null): Promise<Error | null> => {
          if (nextErr) {
            return nextErr;
          }

          if (syncRenamedRateLimitRules()) {
            const saveErr = await event.App.Save(event.App.settings());
            if (saveErr) {
              return saveErr;
            }
          }

          return null;
        };

        const nextResult = event.Next();
        if (isPromiseLike(nextResult)) {
          return nextResult.then((nextErr) => handleNextAsync(nextErr as Error | null));
        }

        return handleNextSync(nextResult as Error | null);
      },
    });
  }

  private registerCollectionHooks(): void {
    const systemHookIdCollection = "__pbCollectionSystemHook__";
    // Deviation: scope model-level collection bridges to collection models only.
    // Collection model events expose `_collections` via ModelEvent.Tags().
    const collectionModelTag = "_collections";

    this.OnModelValidate([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionValidate().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelCreate([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionCreate().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelCreateExecute([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionCreateExecute().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelAfterCreateSuccess([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionAfterCreateSuccess().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelAfterCreateError([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionErrorEventFromModelErrorEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionAfterCreateError().Trigger(ce, (event) =>
          runHookNextWithSync(
            me,
            event,
            syncModelErrorEventWithCollectionErrorEvent,
            syncCollectionErrorEventWithModelErrorEvent,
          ),
        );
        return syncAfterHookResult(result, () => syncModelErrorEventWithCollectionErrorEvent(me, ce));
      },
    });

    this.OnModelUpdate([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionUpdate().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelUpdateExecute([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionUpdateExecute().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelAfterUpdateSuccess([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionAfterUpdateSuccess().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelAfterUpdateError([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionErrorEventFromModelErrorEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionAfterUpdateError().Trigger(ce, (event) =>
          runHookNextWithSync(
            me,
            event,
            syncModelErrorEventWithCollectionErrorEvent,
            syncCollectionErrorEventWithModelErrorEvent,
          ),
        );
        return syncAfterHookResult(result, () => syncModelErrorEventWithCollectionErrorEvent(me, ce));
      },
    });

    this.OnModelDelete([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionDelete().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelDeleteExecute([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionDeleteExecute().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelAfterDeleteSuccess([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionEventFromModelEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionAfterDeleteSuccess().Trigger(ce, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithCollectionEvent, syncCollectionEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithCollectionEvent(me, ce));
      },
    });

    this.OnModelAfterDeleteError([collectionModelTag]).Bind({
      Id: systemHookIdCollection,
      Priority: -99,
      Func: (me) => {
        const { event: ce, ok } = newCollectionErrorEventFromModelErrorEvent(me);
        if (!ok || !ce) {
          return me.Next();
        }
        const result = this.OnCollectionAfterDeleteError().Trigger(ce, (event) =>
          runHookNextWithSync(
            me,
            event,
            syncModelErrorEventWithCollectionErrorEvent,
            syncCollectionErrorEventWithModelErrorEvent,
          ),
        );
        return syncAfterHookResult(result, () => syncModelErrorEventWithCollectionErrorEvent(me, ce));
      },
    });
  }

  private registerRecordHooks(): void {
    const onRecordValidateHook = this.OnRecordValidate();
    const onRecordCreateHook = this.OnRecordCreate();
    const onRecordCreateExecuteHook = this.OnRecordCreateExecute();
    const onRecordAfterCreateSuccessHook = this.OnRecordAfterCreateSuccess();
    const onRecordAfterCreateErrorHook = this.OnRecordAfterCreateError();
    const onRecordUpdateHook = this.OnRecordUpdate();
    const onRecordUpdateExecuteHook = this.OnRecordUpdateExecute();
    const onRecordAfterUpdateSuccessHook = this.OnRecordAfterUpdateSuccess();
    const onRecordAfterUpdateErrorHook = this.OnRecordAfterUpdateError();
    const onRecordDeleteHook = this.OnRecordDelete();
    const onRecordDeleteExecuteHook = this.OnRecordDeleteExecute();
    const onRecordAfterDeleteSuccessHook = this.OnRecordAfterDeleteSuccess();
    const onRecordAfterDeleteErrorHook = this.OnRecordAfterDeleteError();

    this.OnModelValidate([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        if (!onRecordValidateHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordValidateHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelCreate([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record create handlers can run for the current tags.
        if (!onRecordCreateHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordCreateHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelCreateExecute([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record create-execute handlers can run for the current tags.
        if (!onRecordCreateExecuteHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordCreateExecuteHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelAfterCreateSuccess([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record after-create-success handlers can run for the current tags.
        if (!onRecordAfterCreateSuccessHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordAfterCreateSuccessHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelAfterCreateError([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record error event conversion when no record after-create-error handlers can run for the current tags.
        if (!onRecordAfterCreateErrorHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordErrorEventFromModelErrorEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordAfterCreateErrorHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelErrorEventWithRecordErrorEvent, syncRecordErrorEventWithModelErrorEvent),
        );
        return syncAfterHookResult(result, () => syncModelErrorEventWithRecordErrorEvent(me, re));
      },
    });

    this.OnModelUpdate([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        if (!onRecordUpdateHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordUpdateHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelUpdateExecute([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record update-execute handlers can run for the current tags.
        if (!onRecordUpdateExecuteHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordUpdateExecuteHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelAfterUpdateSuccess([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record after-update-success handlers can run for the current tags.
        if (!onRecordAfterUpdateSuccessHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordAfterUpdateSuccessHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelAfterUpdateError([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record error event conversion when no record after-update-error handlers can run for the current tags.
        if (!onRecordAfterUpdateErrorHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordErrorEventFromModelErrorEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordAfterUpdateErrorHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelErrorEventWithRecordErrorEvent, syncRecordErrorEventWithModelErrorEvent),
        );
        return syncAfterHookResult(result, () => syncModelErrorEventWithRecordErrorEvent(me, re));
      },
    });

    this.OnModelDelete([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record delete handlers can run for the current tags.
        if (!onRecordDeleteHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordDeleteHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelDeleteExecute([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        if (!onRecordDeleteExecuteHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordDeleteExecuteHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    onRecordDeleteExecuteHook.Bind({
      Id: systemHookIdRecord,
      Priority: 99,
      Func: (event) => (event.App as BaseApp).handleRecordDeleteExecute(event),
    });

    this.OnModelAfterDeleteSuccess([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record event conversion when no record after-delete-success handlers can run for the current tags.
        if (!onRecordAfterDeleteSuccessHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordEventFromModelEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordAfterDeleteSuccessHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelEventWithRecordEvent, syncRecordEventWithModelEvent),
        );
        return syncAfterHookResult(result, () => syncModelEventWithRecordEvent(me, re));
      },
    });

    this.OnModelAfterDeleteError([RecordModelTypeHookTag]).Bind({
      Id: systemHookIdRecord,
      Priority: -99,
      Func: (me) => {
        // Deviation: skip model->record error event conversion when no record after-delete-error handlers can run for the current tags.
        if (!onRecordAfterDeleteErrorHook.CanTriggerOn(me.Tags())) {
          return me.Next();
        }
        const { event: re, ok } = newRecordErrorEventFromModelErrorEvent(me);
        if (!ok || !re) {
          return me.Next();
        }
        const result = onRecordAfterDeleteErrorHook.Trigger(re, (event) =>
          runHookNextWithSync(me, event, syncModelErrorEventWithRecordErrorEvent, syncRecordErrorEventWithModelErrorEvent),
        );
        return syncAfterHookResult(result, () => syncModelErrorEventWithRecordErrorEvent(me, re));
      },
    });

    onRecordValidateHook.Bind({
      Id: systemHookIdRecord,
      Priority: 99,
      Func: (e) => {
        if (!e.Record) {
          return e.Next();
        }
        return e.Record.callFieldInterceptors(e.App, InterceptorActionValidate, () => {
          const runNext = (): Error | null | Promise<Error | null> => {
            const nextResult = e.Next();
            if (nextResult instanceof Promise) {
              return nextResult.then((result) => result as Error | null);
            }
            return nextResult as Error | null;
          };

          if (e.AllowAsync && (e.App as BaseApp).hasAsyncRecordValidator(e.Record as RecordModel)) {
            return (e.App as BaseApp).validateRecordAsync(e.Record as RecordModel).then((err) => {
              if (err) {
                return err;
              }
              return runNext();
            });
          }

          const err = (e.App as BaseApp).validateRecord(e.Record as RecordModel);
          if (err) {
            return err;
          }
          return runNext();
        });
      },
    });
  }

  // Ported from pocketbase/core/record_model_superusers.go.
  private registerSuperuserHooks(): void {
    registerSuperuserHooks(this);
  }

  private registerOTPHooks(): void {
    recordRefHooks(this, CollectionNameOTPs, CollectionTypeAuth);

    this.Cron().Add("__pbOTPCleanup__", "0 * * * *", () => {
      // PocketBun async deviation: queued cron callbacks can run during teardown.
      // Skip cleanup when the app is not bootstrapped and catch async rejections.
      if (!this.isBootstrapped()) {
        return;
      }

      void this.DeleteExpiredOTPs()
        .then((err) => {
          if (err) {
            this.Logger().Warn("Failed to delete expired OTP sessions", "error", err);
          }
        })
        .catch((error) => {
          this.Logger().Warn("Failed to delete expired OTP sessions", "error", error);
        });
    });

    // delete all record OTPs on tokenKey change to minimize the risk of hijacking attacks
    this.OnRecordUpdateExecute().Bind({
      Func: (e) => {
        const record = e.Record;
        const isAuth = record?.collection().IsAuth() ?? false;
        // Deviation: capture the original tokenKey before e.Next() because PostScan updates originals during save.
        const wasNew = isAuth && record ? record.Original().IsNew() : true;
        const oldTokenKey = isAuth && record ? record.Original().TokenKey() : "";

        const nextResult = e.Next();
        const handleResult = (err: Error | null) => {
          if (err || !isAuth || !record) {
            return err;
          }

          if (!wasNew && oldTokenKey !== record.TokenKey()) {
            return e.App.DeleteAllOTPsByRecord(record).then((deleteErr) =>
              deleteErr
                ? new Error(
                    `[${record.collection().Name}] failed to delete all previos OTPs for record ${JSON.stringify(
                      record.Id,
                    )}: ${deleteErr.message}`,
                  )
                : null,
            );
          }

          return null;
        };

        if (nextResult instanceof Promise) {
          return nextResult.then((err) => handleResult(err as Error | null));
        }

        return handleResult(nextResult as Error | null);
      },
      Priority: 99,
    });
  }

  private registerMFAHooks(): void {
    recordRefHooks(this, CollectionNameMFAs, CollectionTypeAuth);

    this.Cron().Add("__pbMFACleanup__", "0 * * * *", () => {
      // PocketBun async deviation: queued cron callbacks can run during teardown.
      // Skip cleanup when the app is not bootstrapped and catch async rejections.
      if (!this.isBootstrapped()) {
        return;
      }

      void this.DeleteExpiredMFAs()
        .then((err) => {
          if (err) {
            this.Logger().Warn("Failed to delete expired MFA sessions", "error", err);
          }
        })
        .catch((error) => {
          this.Logger().Warn("Failed to delete expired MFA sessions", "error", error);
        });
    });

    this.OnRecordUpdate().Bind({
      Func: (e) => {
        const record = e.Record;
        const isAuth = record?.collection().IsAuth() ?? false;
        // Deviation: capture the original hash before e.Next() because PostScan updates originals during save.
        const oldHash = isAuth && record ? record.Original().GetString(`${FieldNamePassword}:hash`) : "";

        const nextResult = e.Next();
        const handleResult = (err: Error | null) => {
          if (err || !isAuth || !record) {
            return err;
          }

          const newHash = record.GetString(`${FieldNamePassword}:hash`);
          if (oldHash !== newHash) {
            return e.App.DeleteAllMFAsByRecord(record).then((deleteErr) => {
              if (deleteErr) {
                return new Error(
                  `[${record.collection().Name}] failed to delete all previos MFAs for record ${JSON.stringify(
                    record.Id,
                  )}: ${deleteErr.message}`,
                );
              }
              return null;
            });
          }

          return null;
        };

        if (nextResult instanceof Promise) {
          return nextResult.then((err) => handleResult(err as Error | null));
        }

        return handleResult(nextResult as Error | null);
      },
      Priority: 99,
    });

    // delete all pre-existing external auths on verified upgrade
    this.OnRecordUpdateExecute().Bind({
      Func: (e) => {
        const record = e.Record;
        if (!record?.collection().IsAuth()) {
          return e.Next();
        }

        const hasUpgradedVerified = !record.Original().IsNew() && !record.Original().Verified() && record.Verified();
        if (!hasUpgradedVerified) {
          return e.Next();
        }

        const originalApp = e.App;
        return e.App.RunInTransaction(async (txApp) => {
          e.App = txApp;
          try {
            const externalAuths = txApp.FindAllExternalAuthsByRecord(record);
            if (externalAuths.length > 0) {
              const deleteErr = await txApp.DeleteAllExternalAuthsByRecord(record);
              if (deleteErr) {
                return deleteErr;
              }

              // force refresh tokens reset (if not already)
              record.RefreshTokenKey();
            }

            const nextResult = e.Next();
            return nextResult instanceof Promise
              ? (((await nextResult) as Error | null) ?? null)
              : ((nextResult as Error | null) ?? null);
          } finally {
            e.App = originalApp;
          }
        });
      },
      Priority: 99,
    });
  }

  // Ported from pocketbase/core/external_auth_model.go.
  private registerExternalAuthHooks(): void {
    recordRefHooks(this, CollectionNameExternalAuths, CollectionTypeAuth);

    this.OnRecordValidate([CollectionNameExternalAuths]).Bind({
      Func: (e) => {
        if (!e.Record) {
          return e.Next();
        }

        const providerNames = Object.keys(Providers);
        const provider = e.Record.GetString("provider");
        const providerErr =
          required(provider) ?? (providerNames.includes(provider) ? null : newError("validation_in_invalid", "Invalid value."));
        if (providerErr) {
          return new ValidationErrors({ provider: providerErr });
        }

        return e.Next();
      },
      Priority: 99,
    });
  }

  private registerAuthOriginHooks(): void {
    recordRefHooks(this, CollectionNameAuthOrigins, CollectionTypeAuth);

    // delete existing auth origins on password change
    this.OnRecordUpdate().Bind({
      Func: (e) => {
        const record = e.Record;
        const isAuth = record?.collection().IsAuth() ?? false;
        // Deviation: capture the original hash before e.Next() because PostScan updates originals during save.
        const oldHash = isAuth && record ? record.Original().GetString(`${FieldNamePassword}:hash`) : "";

        const nextResult = e.Next();
        const handleResult = (err: Error | null) => {
          if (err || !isAuth || !record) {
            return err;
          }

          const newHash = record.GetString(`${FieldNamePassword}:hash`);
          if (oldHash !== newHash) {
            const deleteResult = e.App.DeleteAllAuthOriginsByRecord(record);
            if (deleteResult instanceof Promise) {
              return deleteResult.then((deleteErr) => {
                if (deleteErr) {
                  e.App.Logger().Warn(
                    "Failed to delete all previous auth origin fingerprints",
                    "error",
                    deleteErr,
                    "recordId",
                    record.Id,
                    "collectionId",
                    record.collection().id,
                  );
                }
                return null;
              });
            }
            if (deleteResult) {
              e.App.Logger().Warn(
                "Failed to delete all previous auth origin fingerprints",
                "error",
                deleteResult,
                "recordId",
                record.Id,
                "collectionId",
                record.collection().id,
              );
            }
          }

          return null;
        };

        if (nextResult instanceof Promise) {
          return nextResult.then((err) => handleResult(err as Error | null));
        }

        return handleResult(nextResult as Error | null);
      },
      Priority: 99,
    });
  }

  private registerNotifyWatcherHooks(): void {
    registerNotifyWatcherHooks(this);
  }

  async SaveView(dangerousViewName: string, dangerousSelectQuery: string): Promise<Error | null> {
    return SaveView(this, dangerousViewName, dangerousSelectQuery);
  }

  SaveViewSync(dangerousViewName: string, dangerousSelectQuery: string): Error | null {
    return SaveViewSync(this, dangerousViewName, dangerousSelectQuery);
  }

  DeleteView(dangerousViewName: string): Error | null {
    return DeleteView(this, dangerousViewName);
  }

  async CreateViewFields(dangerousSelectQuery: string): Promise<FieldsList> {
    return CreateViewFields(this, dangerousSelectQuery);
  }

  CreateViewFieldsSync(dangerousSelectQuery: string): FieldsList {
    return CreateViewFieldsSync(this, dangerousSelectQuery);
  }

  async DryRunView(dangerousSelectQuery: string, sampleSize: number) {
    return DryRunView(this, dangerousSelectQuery, sampleSize);
  }

  TableInfo(tableName: string) {
    return TableInfo(this.db(), tableName);
  }

  TableColumns(tableName: string): string[] {
    return TableColumns(this.db(), tableName);
  }

  TableIndexes(tableName: string): Record<string, string> {
    return TableIndexes(this.db(), tableName);
  }

  // DeleteTable drops the specified table.
  //
  // This method is a no-op if a table with the provided name doesn't exist.
  //
  // NB! Be aware that this method is vulnerable to SQL injection and the
  // "dangerousTableName" argument must come only from trusted input!
  DeleteTable(dangerousTableName: string): Error | null {
    if (!dangerousTableName) {
      return new Error("Missing table name");
    }

    try {
      this.db().run(`drop table if exists {{${dangerousTableName}}}`);
      return null;
    } catch (error) {
      return error as Error;
    }
  }

  HasTable(name: string): boolean {
    const row = this.db()
      .query("select name from sqlite_master where type in ('table','view') and lower(name) = lower(?)")
      .get(name) as { name?: string } | undefined;
    return Boolean(row?.name);
  }

  // Vacuum executes VACUUM on the data database.
  Vacuum(): Error | null {
    try {
      this.db().run("VACUUM");
      return null;
    } catch (error) {
      return error as Error;
    }
  }

  // AuxVacuum executes VACUUM on the auxiliary database.
  AuxVacuum(): Error | null {
    try {
      this.auxDb().run("VACUUM");
      return null;
    } catch (error) {
      return error as Error;
    }
  }

  IsCollectionNameUnique(name: string, excludeId?: string): boolean {
    return IsCollectionNameUniqueQuery(this, name, excludeId);
  }
}

const baseAppMethodAliases = [
  ["cron", "Cron"],
  ["isDev", "IsDev"],
  ["subscriptionsBroker", "SubscriptionsBroker"],
  ["logger", "Logger"],
  ["modelQuery", "ModelQuery"],
  ["auxModelQuery", "AuxModelQuery"],
  ["collectionQuery", "CollectionQuery"],
  ["logQuery", "LogQuery"],
  ["findLogById", "FindLogById"],
  ["logsStats", "LogsStats"],
  ["countLogs", "CountLogs"],
  ["deleteOldLogs", "DeleteOldLogs"],
  ["txInfo", "TxInfo"],
  ["newMailClient", "NewMailClient"],
  ["newFilesystem", "NewFilesystem"],
  ["newFilesystemAsync", "NewFilesystemAsync"],
  ["newBackupsFilesystem", "NewBackupsFilesystem"],
  ["newBackupsFilesystemAsync", "NewBackupsFilesystemAsync"],
  ["createBackup", "CreateBackup"],
  ["restoreBackup", "RestoreBackup"],
  ["restart", "Restart"],
  ["restartAsync", "RestartAsync"],
  ["save", "Save"],
  ["saveNoValidate", "SaveNoValidate"],
  ["saveSync", "SaveSync"],
  ["saveNoValidateSync", "SaveNoValidateSync"],
  ["auxSave", "AuxSave"],
  ["auxSaveNoValidate", "AuxSaveNoValidate"],
  ["auxSaveSync", "AuxSaveSync"],
  ["auxSaveNoValidateSync", "AuxSaveNoValidateSync"],
  ["delete", "Delete"],
  ["deleteSync", "DeleteSync"],
  ["auxDelete", "AuxDelete"],
  ["auxDeleteSync", "AuxDeleteSync"],
  ["validate", "Validate"],
  ["validateSync", "ValidateSync"],
  ["runInTransaction", "RunInTransaction"],
  ["runInTransactionSync", "RunInTransactionSync"],
  ["runInTransactionAsync", "RunInTransactionAsync"],
  ["auxRunInTransaction", "AuxRunInTransaction"],
  ["auxRunInTransactionSync", "AuxRunInTransactionSync"],
  ["isTransactional", "IsTransactional"],
  ["unsafeWithoutHooks", "UnsafeWithoutHooks"],
  ["recordQuery", "RecordQuery"],
  ["findAllCollections", "FindAllCollections"],
  ["reloadCachedCollections", "ReloadCachedCollections"],
  ["findCachedCollectionByNameOrId", "FindCachedCollectionByNameOrId"],
  ["findCollectionReferences", "FindCollectionReferences"],
  ["findCachedCollectionReferences", "FindCachedCollectionReferences"],
  ["hasTable", "HasTable"],
  ["findRecordByViewFile", "FindRecordByViewFile"],
  ["findRecordsByIds", "FindRecordsByIds"],
  ["findAllRecords", "FindAllRecords"],
  ["findFirstRecordByData", "FindFirstRecordByData"],
  ["findRecordsByFilter", "FindRecordsByFilter"],
  ["countRecords", "CountRecords"],
  ["expandRecord", "ExpandRecord"],
  ["expandRecords", "ExpandRecords"],
  ["canAccessRecord", "CanAccessRecord"],
  ["findAuthRecordByEmail", "FindAuthRecordByEmail"],
  ["findAllExternalAuthsByRecord", "FindAllExternalAuthsByRecord"],
  ["findAllExternalAuthsByCollection", "FindAllExternalAuthsByCollection"],
  ["findFirstExternalAuthByExpr", "FindFirstExternalAuthByExpr"],
  ["deleteAllExternalAuthsByRecord", "DeleteAllExternalAuthsByRecord"],
  ["findAllOTPsByRecord", "FindAllOTPsByRecord"],
  ["findAllOTPsByCollection", "FindAllOTPsByCollection"],
  ["findOTPById", "FindOTPById"],
  ["deleteAllOTPsByRecord", "DeleteAllOTPsByRecord"],
  ["deleteExpiredOTPs", "DeleteExpiredOTPs"],
  ["findAllMFAsByRecord", "FindAllMFAsByRecord"],
  ["findAllMFAsByCollection", "FindAllMFAsByCollection"],
  ["findMFAById", "FindMFAById"],
  ["deleteAllMFAsByRecord", "DeleteAllMFAsByRecord"],
  ["deleteExpiredMFAs", "DeleteExpiredMFAs"],
  ["findAllAuthOriginsByRecord", "FindAllAuthOriginsByRecord"],
  ["findAllAuthOriginsByCollection", "FindAllAuthOriginsByCollection"],
  ["findAuthOriginById", "FindAuthOriginById"],
  ["findAuthOriginByRecordAndFingerprint", "FindAuthOriginByRecordAndFingerprint"],
  ["deleteAllAuthOriginsByRecord", "DeleteAllAuthOriginsByRecord"],
  ["truncateCollection", "TruncateCollection"],
  ["importCollectionsByMarshaledJSON", "ImportCollectionsByMarshaledJSON"],
  ["importCollectionsByMarshaledJSONSync", "ImportCollectionsByMarshaledJSONSync"],
  ["importCollections", "ImportCollections"],
  ["importCollectionsSync", "ImportCollectionsSync"],
  ["syncRecordTableSchema", "SyncRecordTableSchema"],
  ["syncRecordTableSchemaSync", "SyncRecordTableSchemaSync"],
  ["deleteView", "DeleteView"],
  ["saveView", "SaveView"],
  ["saveViewSync", "SaveViewSync"],
  ["createViewFields", "CreateViewFields"],
  ["createViewFieldsSync", "CreateViewFieldsSync"],
  ["dryRunView", "DryRunView"],
  ["tableInfo", "TableInfo"],
  ["tableColumns", "TableColumns"],
  ["tableIndexes", "TableIndexes"],
  ["deleteTable", "DeleteTable"],
  ["vacuum", "Vacuum"],
  ["auxVacuum", "AuxVacuum"],
  ["isCollectionNameUnique", "IsCollectionNameUnique"],
] as const;

for (const [aliasName, sourceName] of baseAppMethodAliases) {
  defineBaseAppMethodAlias(aliasName, sourceName);
}

function defineBaseAppMethodAlias(aliasName: string, sourceName: string): void {
  if (aliasName in BaseApp.prototype) {
    return;
  }

  Object.defineProperty(BaseApp.prototype, aliasName, {
    configurable: true,
    enumerable: false,
    writable: true,
    value(this: Record<string, unknown>, ...args: unknown[]) {
      const method = this[sourceName];
      if (typeof method !== "function") {
        throw new Error(`BaseApp.${sourceName} is not available`);
      }
      return method.apply(this, args);
    },
  });
}

function isRecordProxy(value: unknown): value is RecordProxy {
  return typeof (value as RecordProxy | null)?.ProxyRecord === "function";
}

function resolveRecordProxy(model: Model): { record: RecordModel; model: RecordModel | RecordProxy } | null {
  if (model instanceof RecordModel) {
    return { record: model, model };
  }

  if (isRecordProxy(model)) {
    try {
      const record = model.ProxyRecord();
      return { record, model };
    } catch {
      return null;
    }
  }

  return null;
}

function appendWhere(baseSql: string, clause: string): string {
  if (!clause) {
    return baseSql;
  }
  if (/\bwhere\b/i.test(baseSql)) {
    return `${baseSql} AND ${clause}`;
  }
  return `${baseSql} WHERE ${clause}`;
}

function runHookNextWithSync<TModelEvent extends { Next: () => unknown }, TEvent>(
  modelEvent: TModelEvent,
  event: TEvent,
  syncToEvent: (modelEvent: TModelEvent, event: TEvent) => void,
  syncToModel: (event: TEvent, modelEvent: TModelEvent) => void,
): unknown {
  syncToEvent(modelEvent, event);
  const result = modelEvent.Next();
  if (isPromiseLike(result)) {
    return result.then((value) => {
      syncToModel(event, modelEvent);
      return value;
    });
  }
  syncToModel(event, modelEvent);
  return result;
}

function syncAfterHookResult(result: unknown, sync: () => void): unknown {
  if (isPromiseLike(result)) {
    return result.then((value) => {
      sync();
      return value;
    });
  }
  sync();
  return result;
}

function ensureSyncHookResult(result: unknown, context: string): Error | null {
  if (isPromiseLike(result)) {
    return new Error(`async handlers are not supported in sync ${context}`);
  }
  return result instanceof Error ? result : null;
}

function isPromiseLike<T = unknown>(value: unknown): value is Promise<T> {
  if (value == null) {
    return false;
  }
  return (typeof value === "object" || typeof value === "function") && typeof (value as { then?: unknown }).then === "function";
}

function appendOrderBy(baseSql: string, clause: string): string {
  if (!clause) {
    return baseSql;
  }
  if (/\border\s+by\b/i.test(baseSql)) {
    return `${baseSql}, ${clause}`;
  }
  return `${baseSql} ORDER BY ${clause}`;
}

function applyLimitOffset(sql: string, limit: number, offset: number): string {
  if (limit > 0) {
    return offset > 0 ? `${sql} LIMIT ${limit} OFFSET ${offset}` : `${sql} LIMIT ${limit}`;
  }
  if (offset > 0) {
    return `${sql} LIMIT -1 OFFSET ${offset}`;
  }
  return sql;
}

function resolveBaseTokenKey(collection: Collection, tokenType: string): string {
  switch (tokenType) {
    case TokenTypeAuth:
      return collection.AuthToken.Secret;
    case TokenTypeFile:
      return collection.FileToken.Secret;
    case TokenTypeVerification:
      return collection.VerificationToken.Secret;
    case TokenTypePasswordReset:
      return collection.PasswordResetToken.Secret;
    case TokenTypeEmailChange:
      return collection.EmailChangeToken.Secret;
    default:
      return "";
  }
}

function printSQLLog(durationMs: number, sql: string): void {
  const safeDuration = Number.isFinite(durationMs) ? durationMs : 0;
  const line = `[${safeDuration.toFixed(2)}ms] ${sql}\n`;

  if (Bun.enableANSIColors) {
    process.stderr.write(`\u001b[90m${line}\u001b[0m`);
    return;
  }

  process.stderr.write(line);
}

function applySettingsLoggerReload(app: App): void {
  const logger = app.Logger();
  const loggerHandler = logger.Handler();
  if (loggerHandler instanceof BatchHandler) {
    loggerHandler.SetLevel(getLoggerMinLevel(app));
  }

  // try to clear old logs not matching the new settings
  const createdBefore = NowDateTime().addDate(0, 0, -1 * app.settings().logs.maxDays);
  try {
    app
      .auxDb()
      .run(`delete from {{${LogsTableName}}} where [[created]] <= ? or [[level]] < ?`, [
        createdBefore.toString(),
        app.settings().logs.minLevel,
      ]);
  } catch (error) {
    logger.Warn("Failed to cleanup old logs", "error", error);
  }

  // no logs are allowed -> try to reclaim preserved disk space after delete operation
  if (app.settings().logs.maxDays === 0) {
    try {
      app.auxDb().run("VACUUM");
    } catch (error) {
      logger.Warn("Failed to VACUUM aux database", "error", error);
    }
  }
}

// getLoggerMinLevel returns the logger min level based on the app configurations.
function getLoggerMinLevel(app: App): slog.Level {
  if (app.IsDev()) {
    return new slog.Level(-99999);
  }

  return new slog.Level(app.settings().logs.minLevel);
}

function isLogWriterClosed(err: Error): boolean {
  const message = err.message ?? "";
  return message.includes("log writer closed") || message.includes("log writer is closed");
}

function normalizeDbValue(value: unknown): SQLQueryBindings {
  if (value == null) {
    return null;
  }
  if (value instanceof JSONRaw) {
    return value.toString();
  }
  if (value instanceof DateTime) {
    return value.toString();
  }
  if (value instanceof GeoPoint) {
    return value.toString();
  }
  if (value instanceof Uint8Array) {
    return value;
  }
  if (Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value === "object") {
    const hasToJSON = (value as { toJSON?: () => unknown }).toJSON;
    if (typeof hasToJSON === "function") {
      return JSON.stringify(hasToJSON.call(value));
    }
    return JSON.stringify(value);
  }
  return value as SQLQueryBindings;
}

function exportGenericModel(model: Model, app: App): Record<string, unknown> {
  if (typeof model.DBExport === "function") {
    return model.DBExport(app);
  }

  const data: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(model as Record<string, unknown>)) {
    if (typeof value === "function" || value === undefined) {
      continue;
    }
    data[snakecase(key)] = value;
  }
  return data;
}

function resolveCachedCollection(app: App, identifier: string): Collection | null {
  try {
    return app.FindCachedCollectionByNameOrId(identifier);
  } catch {
    return null;
  }
}

function isSafeIdentifier(value: string): boolean {
  return /^[A-Za-z0-9_]+$/.test(value);
}

// cascadeRecordDelete triggers cascade deletion for the provided references.
// NB! This method is expected to be called from inside of a transaction.
async function cascadeRecordDelete(app: App, mainRecord: RecordModel, refs: Map<Collection, Field[]>): Promise<Error | null> {
  // Sort references so cascade events always fire in the same order.
  // This is not necessary for correctness but makes test output deterministic.
  const sortedRefs = Array.from(refs.keys()).sort((a, b) => a.name.localeCompare(b.name));

  for (const refCollection of sortedRefs) {
    const fields = refs.get(refCollection);
    if (!fields || refCollection.isView()) {
      continue;
    }

    const refTableName = columnify(refCollection.name);

    for (const field of fields) {
      if (!(field instanceof RelationField)) {
        return new Error(`only RelationField is supported at the moment, got ${field.Type()}`);
      }

      const prefixedFieldName = `${refTableName}.${columnify(field.GetName())}`;
      // fetch only the related ids because they will be queried anyway right
      // before delete to ensure that we are working with fresh record data
      const query = (app.db() as DbxDatabase).select(`${refTableName}.id`).from(refTableName);

      if (!field.IsMultiple()) {
        query.andWhere(HashExp({ [prefixedFieldName]: mainRecord.Id }));
      } else {
        query.andWhere({
          sql: `EXISTS (SELECT 1 FROM ${JSONEach(prefixedFieldName)} as {{__je__}} WHERE [[__je__.value]] = ?)`,
          params: [mainRecord.Id],
        });
      }

      if (refCollection.Id === mainRecord.collection().Id) {
        query.andWhere(Not(HashExp({ [`${refTableName}.id`]: mainRecord.Id })));
      }

      // trigger cascade for each batchSize rel items until there is none
      const batchSize = 8000;
      for (;;) {
        const refIds = query.limit(batchSize).column() as string[];
        const total = refIds.length;
        if (total === 0) {
          break;
        }

        const err = await deleteRefRecords(app, mainRecord, refCollection, refIds, field);
        if (err) {
          return err;
        }

        if (total < batchSize) {
          break;
        }
      }
    }
  }

  return null;
}

// deleteRefRecords checks if related records have to be deleted (if CascadeDelete is set)
// OR just unsets the record id from relation field values (if they are not required).
// NB! This method is expected to be called from inside of a transaction.
async function deleteRefRecords(
  app: App,
  mainRecord: RecordModel,
  refCollection: Collection,
  refIds: string[],
  field: RelationField,
): Promise<Error | null> {
  for (const refId of refIds) {
    let refRecord: RecordModel;
    try {
      refRecord = app.FindRecordById(refCollection, refId);
    } catch (error) {
      if (error instanceof Error && error.message === "record not found") {
        continue; // already deleted
      }
      return error as Error;
    }
    let ids = refRecord.GetStringSlice(field.Name);

    // unset the record id
    for (let i = ids.length - 1; i >= 0; i -= 1) {
      if (ids[i] === mainRecord.Id) {
        ids = ids.slice(0, i).concat(ids.slice(i + 1));
        break;
      }
    }

    // cascade delete the reference
    // (only if there are no other active references in case of multiple select)
    if (field.CascadeDelete && ids.length === 0) {
      const deleteErr = await app.Delete(refRecord);
      if (deleteErr) {
        return deleteErr;
      }
      continue;
    }

    if (field.Required && ids.length === 0) {
      return new Error(
        `the record cannot be deleted because it is part of a required reference in record ${refRecord.Id} (${refRecord.collection().Name} collection)`,
      );
    }

    // save the reference changes
    // (without validation because another relation may reference a previously deleted record)
    refRecord.Set(field.Name, ids);
    const saveErr = await app.SaveNoValidate(refRecord);
    if (saveErr) {
      return saveErr;
    }
  }

  return null;
}

function resolveBaseFilesPath(model: Model): string {
  const manager = model as { BaseFilesPath?: () => string };
  if (typeof manager.BaseFilesPath !== "function") {
    return "";
  }
  return manager.BaseFilesPath();
}

function resolveCollectionForFiles(model: Model): Collection | null {
  if (model instanceof Collection) {
    return model;
  }
  if (model instanceof RecordModel) {
    return model.collection();
  }
  const proxy = model as RecordProxy;
  if (typeof proxy.ProxyRecord === "function") {
    try {
      const record = proxy.ProxyRecord();
      return record ? record.collection() : null;
    } catch {
      return null;
    }
  }
  return null;
}

function supportFiles(model: Model): boolean {
  const collection = resolveCollectionForFiles(model);
  if (!collection) {
    return true;
  }
  for (const field of collection.Fields) {
    if (field.Type() === FieldTypeFile) {
      return true;
    }
  }
  return false;
}
