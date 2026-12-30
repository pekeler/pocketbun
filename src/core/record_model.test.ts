// Ported from pocketbase/core/record_model_test.go

import { describe, expect, it } from "bun:test";
import { newTestApp } from "../tests/app.ts";
import { ParseDateTime } from "../tools/types/datetime.ts";
import { JSONArray } from "../tools/types/json_array.ts";
import { NewAuthCollection, NewBaseCollection } from "./collection_model.ts";
import type { GetterFunc, SetterFunc } from "./field.ts";
import { NumberField } from "./field_number.ts";
import { PasswordFieldValue } from "./field_password.ts";
import { RelationField } from "./field_relation.ts";
import { TextField } from "./field_text.ts";
import { canFastExportRecord, NewRecord, Record as RecordModel } from "./record_model.ts";

class MockField extends TextField {
  FindGetter(key: string): GetterFunc | null {
    if (key === `${this.Name}:test`) {
      return () => "modifier_get";
    }
    return null;
  }

  override FindSetter(key: string): SetterFunc | null {
    switch (key) {
      case this.Name:
        return (record, raw) => {
          record.SetRaw(this.Name, String(raw));
        };
      case `${this.Name}:test`:
        return (record) => {
          record.SetRaw(this.Name, "modifier_set");
        };
      default:
        return null;
    }
  }
}

it("Record.PostScan snapshots the directly assigned id and current fields", () => {
  const collection = NewBaseCollection("test_collection");
  const field = new TextField();
  field.Name = "test";
  collection.Fields.Add(field);
  const record = NewRecord(collection);

  // calling PostScan without id
  expect(record.PostScan()).toBeInstanceOf(Error);
  record.id = "test_id";
  record.Set("test", "abc");
  expect(record.IsNew()).toBe(true);
  expect(record.Original().PK()).toBe("");
  expect(record.Original().Get("test")).toBe("");

  expect(record.PostScan()).toBeNull();
  expect(record.IsNew()).toBe(false);
  const original = record.Original();
  expect(original.PK()).toBe("test_id");
  expect(original.IsNew()).toBe(false);
  expect(original.Get("test")).toBe("abc");

  record.id = "updated_id";
  expect(record.PostScan()).toBeNull();
  expect(record.Original().Id).toBe("updated_id");
});

describe("Record.ReplaceModifiers", () => {
  it("applies modifiers without mutating original data", () => {
    const collection = NewBaseCollection("test");
    const mockField = new MockField();
    mockField.Name = "mock";
    const numberField = new NumberField();
    numberField.Name = "number";
    collection.Fields.Add(mockField, numberField);

    const originalData = {
      mock: "a",
      number: 2.1,
    };

    const record = NewRecord(collection);
    for (const [key, value] of Object.entries(originalData)) {
      record.Set(key, value);
    }

    const result = record.ReplaceModifiers({
      "mock:test": "b",
      "number+": 3,
    });

    const expected = {
      mock: "modifier_set",
      number: 5.1,
    };

    expect(Object.keys(result).length).toBe(Object.keys(expected).length);
    for (const [key, value] of Object.entries(expected)) {
      expect(result[key]).toBe(value);
    }

    for (const [key, value] of Object.entries(originalData)) {
      expect(record.Get(key)).toBe(value);
    }
  });
});

describe("Record constructor", () => {
  it("applies field setters for initial data on new records", () => {
    const users = NewAuthCollection("users");

    const record = NewRecord(users, {
      email: "test@example.com",
      password: "secret123",
    });

    const password = record.GetRaw("password");
    expect(password).toBeInstanceOf(PasswordFieldValue);
    expect((password as PasswordFieldValue).Hash.startsWith("$2")).toBeTrue();
  });
});

describe("Record.GetInt64", () => {
  it("returns the integer representation of a field", () => {
    const collection = NewBaseCollection("test");
    const record = NewRecord(collection);
    record.SetRaw("value", "123");

    expect(record.GetInt64("value")).toBe(123);
    expect(record.getInt64("value")).toBe(123);
  });
});

describe("Record.MarshalJSON", () => {
  it("replaces invalid UTF-8 bytes before serialization", () => {
    const collection = NewBaseCollection("test");
    const field = new TextField();
    field.Name = "value";
    collection.Fields.Add(field);
    const record = NewRecord(collection);
    record.SetRaw("value", new TextDecoder().decode(Uint8Array.of(0x74, 0x65, 0x73, 0x74, 0xc3)));

    expect(record.MarshalJSON()).toContain(`"value":"test�"`);
  });
});

it("nested self-referenced cascades refresh records already changed or deleted", async () => {
  const { app, cleanup } = await newTestApp();
  try {
    const collection = NewBaseCollection("nested_cascade");
    expect(await app.Save(collection)).toBeNull();
    collection.Fields.Add(
      Object.assign(new RelationField(), {
        Name: "parents",
        CollectionId: collection.Id,
        MaxSelect: 10,
        CascadeDelete: true,
      }),
    );
    expect(await app.Save(collection)).toBeNull();
    const records = ["aaaaaaaaaaaaaaa", "bbbbbbbbbbbbbbb", "ccccccccccccccc"].map((id) => {
      const record = NewRecord(collection);
      record.Id = id;
      return record;
    });
    for (const record of records) expect(await app.Save(record)).toBeNull();
    records[1]!.Set("parents", [records[0]!.Id]);
    records[2]!.Set("parents", [records[0]!.Id, records[1]!.Id]);
    for (const record of records.slice(1)) expect(await app.Save(record)).toBeNull();
    expect(await app.Delete(records[0]!)).toBeNull();
    expect(app.RecordQuery(collection).All()).toEqual([]);
  } finally {
    await cleanup();
  }
});

it("getUnsavedFiles returns an empty list for missing and non-file fields", () => {
  const collection = NewBaseCollection("demo");
  collection.Fields.Add(Object.assign(new TextField(), { Name: "title" }));
  const record = NewRecord(collection);
  expect(record.getUnsavedFiles("")).toEqual([]);
  expect(record.getUnsavedFiles("title")).toEqual([]);
});

describe("Record JSON serialization", () => {
  it("preserves toJSON(key) semantics for custom objects, array elements, and overridden serializers", () => {
    const collection = NewBaseCollection("items");
    const record = NewRecord(collection);
    record.WithCustomData(true);
    record.Set("extra", {
      toJSON(key: string) {
        return `name:${key}`;
      },
    });
    record.Set("items", [
      {
        toJSON(key: string) {
          return `idx:${key}`;
        },
      },
      ParseDateTime("2026-01-01 00:00:00.000Z"),
    ]);

    const dtWithCustomToJSON = ParseDateTime("2026-01-01 00:00:00.000Z");
    dtWithCustomToJSON.toJSON = function (key?: string) {
      return `custom-dt:${key}`;
    } as typeof dtWithCustomToJSON.toJSON;
    record.Set("customDt", dtWithCustomToJSON);

    const jsonArrWithCustomToJSON = new JSONArray<string>("a");
    jsonArrWithCustomToJSON.toJSON = function (key?: string) {
      return [`custom-jsonarr:${key}`];
    } as typeof jsonArrWithCustomToJSON.toJSON;
    record.Set("customJsonArr", jsonArrWithCustomToJSON);

    const child = NewRecord(collection, { id: "child1", title: "child-title" });
    const arrayWithRecordAndCustomToJSON = [child] as unknown[] & { toJSON?: (key?: string) => unknown };
    arrayWithRecordAndCustomToJSON.toJSON = function (key?: string) {
      return [`custom-arr:${key}`];
    };
    record.Set("customArrWithRecord", arrayWithRecordAndCustomToJSON);

    const parsed = JSON.parse(JSON.stringify(record)) as Record<string, unknown>;
    expect(parsed.extra).toBe("name:extra");
    expect(parsed.items).toEqual(["idx:0", "2026-01-01 00:00:00.000Z"]);
    expect(parsed.customDt).toBe("custom-dt:customDt");
    expect(parsed.customJsonArr).toEqual(["custom-jsonarr:customJsonArr"]);
    expect(parsed.customArrWithRecord).toEqual(["custom-arr:customArrWithRecord"]);
  });

  it.serial("detects Record.prototype.toJSON replacement instead of treating it as the default", () => {
    const collection = NewBaseCollection("proto_json_items");
    const titleField = new TextField();
    titleField.Name = "title";
    collection.Fields.Add(titleField);
    const record = NewRecord(collection, { id: "rec1", title: "hello" });

    expect(canFastExportRecord(record)).toBe(true);
    const originalDescriptor = Object.getOwnPropertyDescriptor(RecordModel.prototype, "toJSON");
    try {
      Object.defineProperty(RecordModel.prototype, "toJSON", {
        configurable: true,
        writable: true,
        value(this: RecordModel, key?: string) {
          return { protoId: this.id, key };
        },
      });
      expect(canFastExportRecord(record)).toBe(false);
      expect(JSON.parse(JSON.stringify(record))).toEqual({ protoId: "rec1", key: "" });
    } finally {
      if (originalDescriptor) {
        Object.defineProperty(RecordModel.prototype, "toJSON", originalDescriptor);
      }
    }
    expect(canFastExportRecord(record)).toBe(true);
  });
});

it("exports tokenKeyChanged only after token rotation unless hidden", async () => {
  const { app, cleanup } = await newTestApp();
  try {
    const record = app.FindAuthRecordByEmail("nologin", "test@example.com");
    record.Set("name", "test_new");
    expect(await app.Save(record)).toBeNull();
    expect(record.PublicExport()).not.toHaveProperty("tokenKeyChanged");
    record.RefreshTokenKey();
    expect(await app.Save(record)).toBeNull();
    expect(record.PublicExport().tokenKeyChanged).toBe(true);
    record.RefreshTokenKey();
    expect(await app.Save(record)).toBeNull();
    record.Hide("tokenKeyChanged");
    expect(record.PublicExport()).not.toHaveProperty("tokenKeyChanged");
  } finally {
    await cleanup();
  }
});
