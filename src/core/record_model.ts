// Ported from pocketbase/core/record_model.go

import { toBoolValue, toNumberValue, toStringValue } from "../internal/compat/cast.ts";
import { toUniqueStringSlice } from "../tools/list/list.ts";
import { Store } from "../tools/store/store.ts";
import { DateTime, GeoPoint, JSONArray, JSONMap, JSONRaw, ParseDateTime } from "../tools/types/index.ts";
import { Collection, CollectionNameSuperusers } from "./collection_model.ts";
import type { DriverValuer, Field, GetterFinder, RecordInterceptor, SetterFinder } from "./field.ts";
import type { FileField } from "./field_file.ts";
import { attachRecordAuthMethods } from "./record_model_auth.ts";

export type RecordData = { [key: string]: unknown };

export type RecordExportOptions = {
  includeHidden?: boolean;
  ignoreEmailVisibility?: boolean;
};

export const FieldNameId = "id";
export const FieldNamePassword = "password";
export const FieldNameTokenKeyChanged = "tokenKeyChanged";
export const FieldNameTokenKey = "tokenKey";
export const FieldNameEmailVisibility = "emailVisibility";
export const FieldNameEmail = "email";
export const FieldNameVerified = "verified";
export const FieldNameCollectionId = "collectionId";
export const FieldNameCollectionName = "collectionName";
export const FieldNameExpand = "expand";
export const RecordModelTypeHookTag = "__pb_record_model__";

export const internalCustomFieldKeyPrefix = "@pbInternal";

export class Record {
  id: string;

  // installRecordJSVMAliases adds these methods to the prototype.
  // The postScan alias throws on failure.
  declare postScan: () => void;
  declare original: Record["Original"];

  #collection: Collection;
  #data: Map<string, unknown> | null = null;
  #originalData: Map<string, unknown>;
  #lastSavedPK = "";
  #isNew: boolean;
  #exportCustomData = false;
  #ignoreEmailVisibility = false;
  #ignoreUnchangedFields = false;
  #customVisibility: Map<string, boolean> | null = null;
  #expand: Store<string, unknown> | null = null;
  #hookTags: string[] | null = null;
  #fieldInterceptors: RecordInterceptor[] | null = null;

  static fromRow(collection: Collection, row: RecordData): Record {
    const record = new Record(collection, undefined, false);

    for (const field of collection.Fields) {
      const name = field.GetName();
      const raw = Object.prototype.hasOwnProperty.call(row, name) ? normalizeRowValue(row[name]) : null;
      const prepared = field.PrepareValue(record, raw);
      record.#originalData.set(name, prepared);
      if (name === FieldNameId) {
        record.id = toStringValue(prepared);
        record.markNew(false);
      }
    }

    return record;
  }

  constructor(collection: Collection, data?: RecordData, isNew = false) {
    this.#collection = collection;
    this.#data = null;
    this.#originalData = new Map();
    this.id = "";
    this.#isNew = isNew;

    if (isNew) {
      this.#data = new Map();
      for (const field of collection.Fields) {
        const name = field.GetName();
        if (name === FieldNameId) {
          continue;
        }
        const prepared = field.PrepareValue(this, null);
        this.#originalData.set(name, prepared);
        // Deviation: mirror defaults into #data to emulate Go's store.GetOk fallback behavior.
        this.#data.set(name, prepared);
      }

      if (data) {
        this.Load(data);
      }
      return;
    }

    if (data) {
      const entries = Object.entries(data);
      if (entries.length > 0) {
        this.#data = new Map(entries);
        this.#originalData = new Map(entries);
      }
      this.id = typeof data.id === "string" ? data.id : "";
      this.#lastSavedPK = this.id;
    }
  }

  collection(): Collection {
    return this.#collection;
  }

  get Id(): string {
    return this.id;
  }

  set Id(value: string) {
    this.id = toStringValue(value);
    if (!this.#data) {
      this.#data = new Map();
    }
    this.#data.set(FieldNameId, this.id);
  }

  getRawDataValue(field: string): unknown {
    return this.#data?.get(field);
  }

  getRawDataBool(field: string): boolean {
    return Boolean(this.#data?.get(field));
  }

  GetRaw(field: string): unknown {
    if (this.#data) {
      const value = this.#data.get(field);
      if (value !== undefined) {
        return value;
      }
    }
    if (field === FieldNameId) {
      return this.id;
    }
    if (field === FieldNameExpand) {
      return this.Expand();
    }
    return this.#originalData.get(field);
  }

  getRaw(field: string): unknown {
    return this.GetRaw(field);
  }

  SetRaw(field: string, value: unknown): void {
    if (field === FieldNameExpand) {
      if (value && typeof value === "object") {
        this.SetExpand(value as RecordData);
      } else {
        this.SetExpand(null);
      }
      return;
    }
    if (!this.#data) {
      this.#data = new Map();
    }
    this.#data.set(field, value);
    if (field === FieldNameId) {
      this.id = toStringValue(value);
    }
  }

  setRaw(field: string, value: unknown): void {
    this.SetRaw(field, value);
  }

  // IsNew indicates what type of db query (insert or update)
  // should be used with the model instance.
  IsNew(): boolean {
    return this.#isNew;
  }

  isNew(): boolean {
    return this.IsNew();
  }

  markNew(value = true): void {
    this.#isNew = value;
    this.#lastSavedPK = value ? "" : this.id;
  }

  // PostScan implements the [dbx.PostScanner] interface.
  //
  // It essentially refreshes/updates the current Record original state
  // as if the model was fetched from the database for the first time.
  //
  // In other words, m.Original().FieldsData() will have the same values
  // as m.Record().FieldsData().
  PostScan(): Error | null {
    if (!this.id) {
      return new Error("missing record primary key");
    }
    if (this.#data) {
      for (const [key, value] of this.#data) {
        this.#originalData.set(key, value);
      }
      this.#data = null;
    }
    // Assigning the public id field directly bypasses the Id setter and #data.
    this.#originalData.set(FieldNameId, this.id);
    this.markNew(false);
    return null;
  }

  Get(field: string): unknown {
    if (field === FieldNameExpand) {
      return this.Expand();
    }

    for (const f of this.#collection.Fields) {
      const finder = f as unknown as GetterFinder;
      if (typeof finder.FindGetter !== "function") {
        continue;
      }
      const getter = finder.FindGetter(field);
      if (getter) {
        return getter(this);
      }
    }

    return this.GetRaw(field);
  }

  get(field: string): unknown {
    return this.Get(field);
  }

  GetBool(field: string): boolean {
    return toBoolValue(this.Get(field));
  }

  getBool(field: string): boolean {
    return this.GetBool(field);
  }

  GetString(field: string): string {
    return toStringValue(this.Get(field));
  }

  getString(field: string): string {
    return this.GetString(field);
  }

  GetInt(field: string): number {
    return Math.trunc(toNumberValue(this.Get(field)));
  }

  getInt(field: string): number {
    return this.GetInt(field);
  }

  // GetInt64 returns the data value for "field" as an int64.
  // JavaScript numbers cannot distinguish Go's int and int64 ranges, so this
  // compatibility helper intentionally has the same runtime result as GetInt.
  GetInt64(field: string): number {
    return this.GetInt(field);
  }

  getInt64(field: string): number {
    return this.GetInt64(field);
  }

  GetFloat(field: string): number {
    return toNumberValue(this.Get(field));
  }

  getFloat(field: string): number {
    return this.GetFloat(field);
  }

  GetDateTime(field: string) {
    return ParseDateTime(this.Get(field));
  }

  getDateTime(field: string) {
    return this.GetDateTime(field);
  }

  GetGeoPoint(field: string): GeoPoint {
    const point = new GeoPoint();
    void point.Scan(this.Get(field));
    return point;
  }

  getGeoPoint(field: string): GeoPoint {
    return this.GetGeoPoint(field);
  }

  GetStringSlice(field: string): string[] {
    return toUniqueStringSlice(this.Get(field));
  }

  getStringSlice(field: string): string[] {
    return this.GetStringSlice(field);
  }

  GetUnsavedFiles(key: string): unknown[] {
    const normalizedKey = key.endsWith(":unsaved") ? key : `${key}:unsaved`;
    const value = this.Get(normalizedKey);
    return Array.isArray(value) ? value : [];
  }

  getUnsavedFiles(key: string): unknown[] {
    return this.GetUnsavedFiles(key);
  }

  GetUploadedFiles(key: string): unknown[] {
    console.warn("Please replace GetUploadedFiles with GetUnsavedFiles");
    return this.GetUnsavedFiles(key);
  }

  getUploadedFiles(key: string): unknown[] {
    return this.GetUploadedFiles(key);
  }

  UnmarshalJSONField(key: string, result: unknown): Error | null {
    try {
      const parsed = JSON.parse(this.GetString(key));
      if (result && typeof result === "object" && parsed && typeof parsed === "object") {
        Object.assign(result as RecordData, parsed as RecordData);
      }
      return null;
    } catch (error) {
      return error as Error;
    }
  }

  unmarshalJSONField(key: string, result: unknown): void {
    const err = this.UnmarshalJSONField(key, result);
    if (err) {
      throw err;
    }
  }

  Set(field: string, value: unknown): void {
    if (field === FieldNameExpand) {
      this.SetRaw(field, value);
      return;
    }

    const found = this.SetIfFieldExists(field, value);
    if (!found) {
      this.SetRaw(field, value);
    }
  }

  set(field: string, value: unknown): void {
    this.Set(field, value);
  }

  Load(data: RecordData): void {
    for (const [key, value] of Object.entries(data)) {
      this.Set(key, value);
    }
  }

  // LastSavedPK returns the last saved primary key of the model.
  //
  // Its value is updated to the latest PK value after MarkAsNotNew() or PostScan() calls.
  LastSavedPK(): string {
    return this.#lastSavedPK;
  }

  PK(): string {
    return this.Id;
  }

  // MarkAsNew clears the pk field and marks the current model as "new"
  // (aka. forces m.IsNew() to be true).
  MarkAsNew(): void {
    this.markNew(true);
  }

  // MarkAsNotNew sets the pk field to the Id value and marks the current model
  // as NOT "new" (aka. forces m.IsNew() to be false).
  MarkAsNotNew(): void {
    this.markNew(false);
  }

  // Original returns a shallow copy of the current record model populated
  // with its ORIGINAL db data state (aka. right after PostScan())
  // and everything else reset to the defaults.
  //
  // If record was created using NewRecord() the original will be always
  // a blank record (until PostScan() is invoked).
  Original(): Record {
    // Deviation: Original() immediately overwrites the constructor-managed
    // record state, so avoid the heavier isNew=true field-default initialization.
    const original = new Record(this.#collection, undefined, false);
    original.#originalData = new Map(this.#originalData);
    const savedId = original.#originalData.get(FieldNameId);
    if (typeof savedId === "string" && savedId) {
      original.id = savedId;
      original.markNew(false);
    } else {
      original.id = "";
      original.#isNew = true;
    }
    return original;
  }

  Fresh(): Record {
    const fresh = this.Original();

    for (const field of this.#collection.Fields) {
      const name = field.GetName();
      fresh.SetRaw(name, this.GetRaw(name));
    }

    return fresh;
  }

  Clone(): Record {
    const clone = this.Original();
    clone.#data = this.#data ? new Map(this.#data) : null;
    clone.#exportCustomData = this.#exportCustomData;
    clone.#ignoreEmailVisibility = this.#ignoreEmailVisibility;
    clone.#ignoreUnchangedFields = this.#ignoreUnchangedFields;
    clone.#customVisibility = this.#customVisibility ? new Map(this.#customVisibility) : null;
    if (this.#expand) {
      clone.SetExpand(this.#expand.toJSON());
    }
    clone.Id = this.id;
    return clone;
  }

  FieldsData(): RecordData {
    const result: RecordData = {};
    for (const field of this.#collection.Fields) {
      const name = field.GetName();
      result[name] = this.Get(name);
    }
    return result;
  }

  CustomData(): RecordData {
    const result: RecordData = {};
    const knownFields = new Set<string>();
    for (const field of this.#collection.Fields) {
      knownFields.add(field.GetName());
    }

    for (const [key, value] of this.#originalData) {
      if (knownFields.has(key) || key.startsWith(internalCustomFieldKeyPrefix)) {
        continue;
      }
      result[key] = value;
    }
    if (this.#data) {
      for (const [key, value] of this.#data) {
        if (knownFields.has(key) || key.startsWith(internalCustomFieldKeyPrefix)) {
          continue;
        }
        result[key] = value;
      }
    }

    return result;
  }

  Expand(): RecordData {
    if (!this.#expand) {
      return {};
    }
    return this.#expand.toJSON();
  }

  HasExpand(): boolean {
    return this.#expand !== null;
  }

  SetExpand(expand: RecordData | null): void {
    if (!this.#expand) {
      this.#expand = new Store<string, unknown>();
    }
    this.#expand.reset(expand ?? {});
  }

  MergeExpand(expand: RecordData): void {
    if (!expand || Object.keys(expand).length === 0) {
      return;
    }

    if (!this.#expand) {
      this.#expand = new Store(expand);
      return;
    }

    const oldExpand = Object.fromEntries(this.#expand.getAll()) as RecordData;

    for (const [key, next] of Object.entries(expand)) {
      const old = oldExpand[key];
      if (!old) {
        oldExpand[key] = next;
        continue;
      }

      let wasOldSlice = false;
      let oldSlice: Record[] = [];
      if (old instanceof Record) {
        oldSlice = [old];
      } else if (Array.isArray(old)) {
        wasOldSlice = true;
        oldSlice = old.filter((item): item is Record => item instanceof Record);
      } else {
        oldExpand[key] = next;
        continue;
      }

      let wasNewSlice = false;
      let newSlice: Record[] = [];
      if (next instanceof Record) {
        newSlice = [next];
      } else if (Array.isArray(next)) {
        wasNewSlice = true;
        newSlice = next.filter((item): item is Record => item instanceof Record);
      } else {
        continue;
      }

      const oldIndexed = new Map<string, Record>();
      for (const oldRecord of oldSlice) {
        oldIndexed.set(oldRecord.Id, oldRecord);
      }

      for (const newRecord of newSlice) {
        const oldRecord = oldIndexed.get(newRecord.Id);
        if (oldRecord) {
          oldRecord.MergeExpand(newRecord.Expand());
        } else {
          oldSlice.push(newRecord);
        }
      }

      if (wasOldSlice || wasNewSlice || oldSlice.length === 0) {
        oldExpand[key] = oldSlice;
      } else {
        oldExpand[key] = oldSlice[0];
      }
    }

    this.#expand.reset(oldExpand);
  }

  ExpandedOne(relField: string): Record | null {
    const rel = this.#expand?.get(relField);
    if (rel instanceof Record) {
      return rel;
    }
    if (Array.isArray(rel)) {
      return rel.find((item): item is Record => item instanceof Record) ?? null;
    }
    return null;
  }

  expandedOne(relField: string): Record | null {
    return this.ExpandedOne(relField);
  }

  ExpandedAll(relField: string): Record[] {
    const rel = this.#expand?.get(relField);
    if (rel instanceof Record) {
      return [rel];
    }
    if (Array.isArray(rel)) {
      return rel.filter((item): item is Record => item instanceof Record);
    }
    return [];
  }

  expandedAll(relField: string): Record[] {
    return this.ExpandedAll(relField);
  }

  FindFileFieldByFile(filename: string): FileField | null {
    for (const field of this.#collection.Fields) {
      if (field.Type() !== "file") {
        continue;
      }

      const fileField = field as FileField;
      const filenames = this.GetStringSlice(fileField.GetName());
      if (filenames.includes(filename)) {
        return fileField;
      }
    }

    return null;
  }

  Hide(...fieldNames: string[]): this {
    if (!this.#customVisibility) {
      this.#customVisibility = new Map();
    }
    for (const name of fieldNames) {
      this.#customVisibility.set(name, false);
    }
    return this;
  }

  Unhide(...fieldNames: string[]): this {
    if (!this.#customVisibility) {
      this.#customVisibility = new Map();
    }
    for (const name of fieldNames) {
      this.#customVisibility.set(name, true);
    }
    return this;
  }

  WithCustomData(state: boolean): this {
    this.#exportCustomData = state;
    return this;
  }

  // PocketBun perf helper: exposes whether custom data export is enabled so
  // record JSON response fast paths can conservatively fall back to full Pick().
  hasExportCustomData(): boolean {
    return this.#exportCustomData;
  }

  IgnoreEmailVisibility(state: boolean): this {
    this.#ignoreEmailVisibility = state;
    return this;
  }

  ignoreUnchangedFields(state: boolean): this {
    return this.IgnoreUnchangedFields(state);
  }

  IgnoreUnchangedFields(state: boolean): this {
    this.#ignoreUnchangedFields = state;
    return this;
  }

  SetIfFieldExists(key: string, value: unknown): Field | null {
    for (const field of this.#collection.Fields) {
      const finder = field as unknown as SetterFinder;
      if (typeof finder.FindSetter === "function") {
        const setter = finder.FindSetter(key);
        if (setter) {
          setter(this, value);
          return field;
        }
      }

      if (key === field.GetName()) {
        const prepared = field.PrepareValue(this, value);
        this.SetRaw(key, prepared);
        return field;
      }
    }

    return null;
  }

  ReplaceModifiers(data: RecordData): RecordData {
    const dataKeys = Object.keys(data);
    if (dataKeys.length === 0) {
      return data;
    }

    const dataCopy: RecordData = { ...data };
    const recordCopy = this.Fresh();

    if (dataKeys.length === 1) {
      const onlyKey = dataKeys[0];
      if (!onlyKey) {
        return dataCopy;
      }

      if (this.#collection.isAuth() && onlyKey === FieldNamePassword) {
        delete dataCopy[onlyKey];
        dataCopy[FieldNamePassword] = toStringValue(data[onlyKey]);
        return dataCopy;
      }

      const field = recordCopy.SetIfFieldExists(onlyKey, data[onlyKey]);
      if (field) {
        delete dataCopy[onlyKey];
        dataCopy[field.GetName()] = recordCopy.Get(field.GetName());
      }
      return dataCopy;
    }

    const sortedKeys = dataKeys
      .map((key, index) => ({ key, index }))
      .sort((a, b) => {
        const lenDiff = a.key.length - b.key.length;
        if (lenDiff !== 0) {
          return lenDiff;
        }
        return a.index - b.index;
      })
      .map((entry) => entry.key);

    for (const key of sortedKeys) {
      // PocketBun perf deviation (behavior-compatible): avoid duplicate bcrypt hashing
      // in the auth create/update flow.
      //
      // `ReplaceModifiers` is followed by form load, where `password` is hashed again.
      // For plain `password` keys the observable resolved value is the casted plain string,
      // so we can skip setter execution here and preserve the same exported body value.
      //
      // Keep in sync with RecordUpsert.LoadAsync (src/forms/record_upsert.ts), which is
      // the canonical hashing point for CRUD request bodies.
      if (this.#collection.isAuth() && key === FieldNamePassword) {
        delete dataCopy[key];
        dataCopy[FieldNamePassword] = toStringValue(data[key]);
        continue;
      }

      const field = recordCopy.SetIfFieldExists(key, data[key]);
      if (field) {
        delete dataCopy[key];
        dataCopy[field.GetName()] = recordCopy.Get(field.GetName());
      }
    }

    return dataCopy;
  }

  TableName(): string {
    return this.#collection.name;
  }

  HookTags(): string[] {
    const cached = this.#hookTags;
    if (cached && cached[0] === this.#collection.name && cached[1] === this.#collection.id) {
      return cached;
    }
    // Deviation: append a stable type tag so model-level system hooks can skip
    // non-record events without running conversion handlers.
    const tags = [this.#collection.name, this.#collection.id, RecordModelTypeHookTag];
    this.#hookTags = tags;
    return tags;
  }

  BaseFilesPath(): string {
    const id = this.LastSavedPK() || this.id;
    return `${this.#collection.BaseFilesPath()}/${id}`;
  }

  callFieldInterceptors(
    app: unknown,
    actionName: string,
    actionFunc: () => Error | null | Promise<Error | null>,
  ): Error | null | Promise<Error | null> {
    const interceptors = this.#resolveFieldInterceptors();
    if (interceptors.length === 0) {
      return actionFunc();
    }

    // Keep upstream execution order while skipping non-matching interceptors inline
    // instead of allocating action-filtered arrays per record instance.
    let index = interceptors.length - 1;
    const run = (): Error | null | Promise<Error | null> => {
      while (index >= 0) {
        const current = interceptors[index];
        index -= 1;
        if (!current) {
          continue;
        }
        if (current.CanInterceptAction?.(actionName) === false) {
          continue;
        }
        return current.Intercept(app, this, actionName, run);
      }
      return actionFunc();
    };

    return run();
  }

  callFieldInterceptorsSync(app: unknown, actionName: string, actionFunc: () => Error | null): Error | null {
    const result = this.callFieldInterceptors(app, actionName, actionFunc);
    if (result instanceof Promise) {
      return new Error("async field interceptors are not supported in sync save");
    }
    return result ?? null;
  }

  #resolveFieldInterceptors(): RecordInterceptor[] {
    if (this.#fieldInterceptors) {
      return this.#fieldInterceptors;
    }

    const interceptors: RecordInterceptor[] = [];
    for (const field of this.#collection.Fields) {
      const interceptor = field as unknown as RecordInterceptor;
      if (typeof interceptor.Intercept === "function") {
        interceptors.push(interceptor);
      }
    }

    this.#fieldInterceptors = interceptors;
    return interceptors;
  }

  DBExport(): RecordData {
    const result: RecordData = {};
    const original = this.#ignoreUnchangedFields && !this.IsNew() ? this.Original() : null;
    for (const field of this.#collection.Fields) {
      const name = field.GetName();
      if (original && valuesEqual(this.Get(name), original.Get(name))) {
        continue;
      }
      const driver = field as unknown as DriverValuer;
      if (typeof driver.DriverValue === "function") {
        const [value, err] = driver.DriverValue(this);
        if (err) {
          throw err;
        }
        result[name] = value;
      } else {
        result[name] = this.GetRaw(name);
      }
    }
    return result;
  }

  tokenKey(): string {
    return this.TokenKey();
  }

  isSuperuser(): boolean {
    return this.#collection.name === CollectionNameSuperusers;
  }

  IsSuperuser(): boolean {
    return this.isSuperuser();
  }

  #getWithFinders(field: string, getterFinders: GetterFinder[]): unknown {
    if (field === FieldNameExpand) {
      return this.Expand();
    }
    for (let i = 0; i < getterFinders.length; i += 1) {
      const getter = getterFinders[i]!.FindGetter(field);
      if (getter) {
        return getter(this);
      }
    }
    return this.GetRaw(field);
  }

  export(options: RecordExportOptions = {}): RecordData {
    return this.#exportInternal(Boolean(options.includeHidden), Boolean(options.ignoreEmailVisibility), false);
  }

  // PocketBun perf helper: exports a plain JSON-ready object with nested Records
  // and custom toJSON values (DateTime, GeoPoint, JSONRaw, etc.) unwrapped so
  // JSON.stringify stays on JavaScriptCore's fast path without per-field toJSON callbacks.
  // When allowedFields is provided, projects only the matching top-level fields
  // while preserving field visibility, auth email checks, and key order.
  exportJSONPayload(allowedFields?: ReadonlySet<string> | null): RecordData {
    return this.#exportInternal(false, false, true, allowedFields ?? null);
  }

  #exportInternal(
    includeHidden: boolean,
    ignoreEmailVisibilityOption: boolean,
    plainJSON: boolean,
    allowedFields: ReadonlySet<string> | null = null,
  ): RecordData {
    const exportData: RecordData = {};
    const isAuth = this.#collection.isAuth();
    const ignoreEmailVisibility = ignoreEmailVisibilityOption || this.#ignoreEmailVisibility;
    const checkEmail = isAuth && (!allowedFields || allowedFields.has(FieldNameEmail));
    const hideEmail = checkEmail && !ignoreEmailVisibility && !this.GetBool(FieldNameEmailVisibility);
    const customVisibility = this.#customVisibility;
    const hasCustomVisibility = customVisibility !== null && customVisibility.size > 0;
    const fields = this.#collection.Fields;
    let hasIdField = false;

    // Collect GetterFinder fields once to avoid an O(N^2) field scan inside export().
    let getterFinders: GetterFinder[] | null = null;
    for (let i = 0; i < fields.length; i += 1) {
      const candidate = fields[i] as unknown as GetterFinder;
      if (typeof candidate.FindGetter === "function") {
        if (!getterFinders) {
          getterFinders = [];
        }
        getterFinders.push(candidate);
      }
    }

    for (let i = 0; i < fields.length; i += 1) {
      const field = fields[i]!;
      const name = field.GetName();
      if (allowedFields && !allowedFields.has(name)) {
        continue;
      }
      if (isAuth && (name === FieldNamePassword || name === FieldNameTokenKey || (hideEmail && name === FieldNameEmail))) {
        continue;
      }
      const custom = hasCustomVisibility ? customVisibility.get(name) : undefined;
      const isVisible = custom ?? (includeHidden ? true : !field.GetHidden());
      if (!isVisible) {
        continue;
      }
      if (name === FieldNameId) {
        hasIdField = true;
      }
      const value = getterFinders ? this.#getWithFinders(name, getterFinders) : this.GetRaw(name);
      exportData[name] = plainJSON ? normalizeJSONExportValue(value) : value;
    }

    if (this.#exportCustomData) {
      for (const [key, value] of Object.entries(this.CustomData())) {
        if (allowedFields && !allowedFields.has(key)) {
          continue;
        }
        if (isAuth && (key === FieldNamePassword || key === FieldNameTokenKey || (hideEmail && key === FieldNameEmail))) {
          continue;
        }
        const customFlag = hasCustomVisibility ? customVisibility.get(key) : undefined;
        if (customFlag === false) {
          continue;
        }
        if (key === FieldNameId) {
          hasIdField = true;
        }
        exportData[key] = plainJSON ? normalizeJSONExportValue(value) : value;
      }
    }

    if (isAuth && (!allowedFields || allowedFields.has(FieldNameTokenKeyChanged))) {
      const originalTokenKey = this.#originalData.get(FieldNameTokenKey);
      if (
        !this.IsNew() &&
        typeof originalTokenKey === "string" &&
        originalTokenKey &&
        originalTokenKey !== this.TokenKey() &&
        customVisibility?.get(FieldNameTokenKeyChanged) !== false
      ) {
        exportData[FieldNameTokenKeyChanged] = true;
      }
    }

    if (!hasIdField && (!allowedFields || allowedFields.has(FieldNameId))) {
      exportData[FieldNameId] = this.id;
    }

    if (!allowedFields || allowedFields.has(FieldNameCollectionId)) {
      const collectionIdVisible = hasCustomVisibility ? customVisibility.get(FieldNameCollectionId) : undefined;
      if (!hasCustomVisibility || collectionIdVisible !== false) {
        exportData[FieldNameCollectionId] = this.#collection.id;
      }
    }
    if (!allowedFields || allowedFields.has(FieldNameCollectionName)) {
      const collectionNameVisible = hasCustomVisibility ? customVisibility.get(FieldNameCollectionName) : undefined;
      if (!hasCustomVisibility || collectionNameVisible !== false) {
        exportData[FieldNameCollectionName] = this.#collection.name;
      }
    }

    if ((!allowedFields || allowedFields.has(FieldNameExpand)) && this.#expand) {
      const expandVisible = hasCustomVisibility ? customVisibility.get(FieldNameExpand) : undefined;
      if (!hasCustomVisibility || expandVisible !== false) {
        const rawExpand = this.#expand.toJSON();
        if (plainJSON) {
          const exportedExpand: RecordData = {};
          for (const [key, value] of Object.entries(rawExpand)) {
            exportedExpand[key] = normalizeJSONExportValue(value);
          }
          exportData[FieldNameExpand] = exportedExpand;
        } else {
          exportData[FieldNameExpand] = rawExpand;
        }
      }
    }

    return exportData;
  }

  publicExport(): RecordData {
    return this.#exportInternal(false, false, false);
  }

  PublicExport(): RecordData {
    return this.publicExport();
  }

  toJSON(): RecordData {
    return this.exportJSONPayload();
  }

  MarshalJSON(): string {
    return JSON.stringify(this.exportJSONPayload());
  }

  marshalJSON(): string {
    return this.MarshalJSON();
  }

  UnmarshalJSON(data: string | Uint8Array): Error | null {
    try {
      const text = typeof data === "string" ? data : new TextDecoder().decode(data);
      const parsed = text ? (JSON.parse(text) as RecordData) : {};
      this.Load(parsed);
      return null;
    } catch (error) {
      return error as Error;
    }
  }

  unmarshalJSON(data: string | Uint8Array): void {
    const err = this.UnmarshalJSON(data);
    if (err) {
      throw err;
    }
  }
}

attachRecordAuthMethods(Record);

export function NewRecord(collection: Collection, data: RecordData = {}): Record {
  return new Record(collection, data, true);
}

const recordMethodAliases = [
  ["postScan", "PostScan"],
  ["load", "Load"],
  ["lastSavedPK", "LastSavedPK"],
  ["pk", "PK"],
  ["markAsNew", "MarkAsNew"],
  ["markAsNotNew", "MarkAsNotNew"],
  ["original", "Original"],
  ["fresh", "Fresh"],
  ["clone", "Clone"],
  ["fieldsData", "FieldsData"],
  ["customData", "CustomData"],
  ["expand", "Expand"],
  ["hasExpand", "HasExpand"],
  ["setExpand", "SetExpand"],
  ["mergeExpand", "MergeExpand"],
  ["findFileFieldByFile", "FindFileFieldByFile"],
  ["hide", "Hide"],
  ["unhide", "Unhide"],
  ["withCustomData", "WithCustomData"],
  ["ignoreEmailVisibility", "IgnoreEmailVisibility"],
  ["ignoreUnchangedFields", "IgnoreUnchangedFields"],
  ["setIfFieldExists", "SetIfFieldExists"],
  ["replaceModifiers", "ReplaceModifiers"],
  ["tableName", "TableName"],
  ["hookTags", "HookTags"],
  ["baseFilesPath", "BaseFilesPath"],
  ["dbExport", "DBExport"],
  ["isSuperuser", "IsSuperuser"],
  ["publicExport", "PublicExport"],
  ["email", "Email"],
  ["setEmail", "SetEmail"],
  ["emailVisibility", "EmailVisibility"],
  ["setEmailVisibility", "SetEmailVisibility"],
  ["verified", "Verified"],
  ["setVerified", "SetVerified"],
  ["tokenKey", "TokenKey"],
  ["setTokenKey", "SetTokenKey"],
  ["refreshTokenKey", "RefreshTokenKey"],
  ["setPassword", "SetPassword"],
  ["setPasswordAsync", "SetPasswordAsync"],
  ["setRandomPassword", "SetRandomPassword"],
  ["setRandomPasswordAsync", "SetRandomPasswordAsync"],
  ["validatePassword", "ValidatePassword"],
  ["validatePasswordAsync", "ValidatePasswordAsync"],
] as const;

installRecordJSVMAliases();

function installRecordJSVMAliases(): void {
  // PocketBun JSVM compatibility: expose PocketBase's lower-camel server-side
  // JavaScript names directly on Record instances instead of using bind facades.
  for (const [aliasName, sourceName] of recordMethodAliases) {
    defineRecordMethodAlias(aliasName, sourceName);
  }
}

function defineRecordMethodAlias(aliasName: string, sourceName: string): void {
  if (aliasName in Record.prototype) {
    return;
  }

  Object.defineProperty(Record.prototype, aliasName, {
    configurable: true,
    enumerable: false,
    writable: true,
    value(this: { [key: string]: unknown }, ...args: unknown[]) {
      const method = this[sourceName];
      if (typeof method !== "function") {
        throw new Error(`Record.${sourceName} is not available`);
      }
      const result = method.apply(this, args);
      if (result instanceof Error) {
        throw result;
      }
      return result;
    },
  });
}

const utf8Decoder = new TextDecoder();

function normalizeRowValue(value: unknown): unknown {
  if (value instanceof Uint8Array) {
    return utf8Decoder.decode(value);
  }
  if (value instanceof ArrayBuffer) {
    return utf8Decoder.decode(new Uint8Array(value));
  }
  if (ArrayBuffer.isView(value)) {
    return utf8Decoder.decode(new Uint8Array(value.buffer, value.byteOffset, value.byteLength));
  }
  return value;
}

function valuesEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) {
    return true;
  }

  try {
    return JSON.stringify(left) === JSON.stringify(right);
  } catch {
    return false;
  }
}

const defaultRecordToJSON: unknown = Object.getOwnPropertyDescriptor(Record.prototype, "toJSON")?.value;
const defaultDateTimeToJSON: unknown = Object.getOwnPropertyDescriptor(DateTime.prototype, "toJSON")?.value;
const defaultGeoPointToJSON: unknown = Object.getOwnPropertyDescriptor(GeoPoint.prototype, "toJSON")?.value;
const defaultJSONRawToJSON: unknown = Object.getOwnPropertyDescriptor(JSONRaw.prototype, "toJSON")?.value;
const defaultJSONArrayToJSON: unknown = Object.getOwnPropertyDescriptor(JSONArray.prototype, "toJSON")?.value;
const defaultJSONMapToJSON: unknown = Object.getOwnPropertyDescriptor(JSONMap.prototype, "toJSON")?.value;

export function canFastExportRecord(value: unknown): value is Record {
  return value instanceof Record && hasDefaultToJSON(value, defaultRecordToJSON);
}

function hasDefaultToJSON(value: object, defaultToJSON: unknown): boolean {
  return !Object.prototype.hasOwnProperty.call(value, "toJSON") && (value as { toJSON?: unknown }).toJSON === defaultToJSON;
}

function normalizeJSONExportValue(value: unknown): unknown {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (value instanceof Record) {
    return hasDefaultToJSON(value, defaultRecordToJSON) ? value.exportJSONPayload() : value;
  }
  if (value instanceof DateTime) {
    return hasDefaultToJSON(value, defaultDateTimeToJSON) ? value.toJSON() : value;
  }
  if (value instanceof GeoPoint) {
    return hasDefaultToJSON(value, defaultGeoPointToJSON) ? value.toJSON() : value;
  }
  if (value instanceof JSONRaw) {
    return hasDefaultToJSON(value, defaultJSONRawToJSON) ? value.toJSON() : value;
  }
  if (value instanceof JSONArray) {
    return hasDefaultToJSON(value, defaultJSONArrayToJSON) ? normalizeJSONExportArray(value) : value;
  }
  if (value instanceof JSONMap) {
    return hasDefaultToJSON(value, defaultJSONMapToJSON) ? value.toJSON() : value;
  }
  if (Array.isArray(value)) {
    if (typeof (value as { toJSON?: unknown }).toJSON === "function") {
      return value;
    }
    return normalizeJSONExportArray(value);
  }
  return value;
}

function normalizeJSONExportArray(values: unknown[]): unknown[] {
  let normalized: unknown[] | null = null;
  for (let i = 0; i < values.length; i += 1) {
    const item = values[i];
    const next = normalizeJSONExportValue(item);
    if (next !== item && !normalized) {
      normalized = values.slice(0, i);
    }
    if (normalized) {
      normalized.push(next);
    }
  }
  return normalized ?? (values instanceof JSONArray ? Array.from(values) : values);
}
