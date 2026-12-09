// Ported from pocketbase/core/record_query_expand.go

import type { App } from "./app.ts";
import type { Collection } from "./collection_model.ts";
import type { RelationField as PublicRelationField } from "./model_constructors.ts";
import { findSingleColumnUniqueIndex } from "../tools/dbutils/index.ts";
import { JSONEach } from "../tools/dbutils/json.ts";
import { toUniqueStringSlice } from "../tools/list/list.ts";
import { installFieldJSVMAliases } from "./field_jsvm_aliases.ts";
import { RelationField } from "./field_relation.ts";
import { Record as RecordModel } from "./record_model.ts";

// ExpandFetchFunc defines the function that is used to fetch the expanded relation records.
export type ExpandFetchFunc = (relField: PublicRelationField, relIds: string[]) => RecordModel[];

const maxNestedRels = 6;

// Deprecated
const indirectExpandRegexOld = /^(\w+)\((\w+)\)$/;
const indirectExpandRegex = /^(\w+)_via_(\w+)$/;

// ExpandRecord expands the relations of a single Record model.
//
// If optFetchFunc is not set, then a default function will be used
// that returns all relation records.
//
// Returns a map with the failed expand parameters and their errors.
export function expandRecord(
  app: App,
  record: RecordModel,
  expands: string[],
  optFetchFunc?: ExpandFetchFunc | null,
): Record<string, Error> {
  return expandRecords(app, [record], expands, optFetchFunc ?? null);
}

// ExpandRecords expands the relations of the provided Record models list.
//
// If optFetchFunc is not set, then a default function will be used
// that returns all relation records.
//
// Returns a map with the failed expand parameters and their errors.
export function expandRecords(
  app: App,
  records: RecordModel[],
  expands: string[],
  optFetchFunc?: ExpandFetchFunc | null,
): Record<string, Error> {
  // Native callers can supply a JSVM-style callback before any field constructor installs aliases.
  if (optFetchFunc) installFieldJSVMAliases();
  const normalized = normalizeExpands(expands);
  const failed: Record<string, Error> = {};

  for (const expand of normalized) {
    const err = expandRecordsPath(app, records, expand, optFetchFunc ?? null, 1);
    if (err) {
      failed[expand] = err;
    }
  }

  return failed;
}

// notes:
// - if fetchFunc is nil, app.FindRecordsByIds will be used
// - all records are expected to be from the same collection
// - if maxNestedRels(6) is reached, the function returns nil ignoring the remaining expand path
function expandRecordsPath(
  app: App,
  records: RecordModel[],
  expandPath: string,
  fetchFunc: ExpandFetchFunc | null,
  recursionLevel: number,
): Error | null {
  if (!fetchFunc) {
    // load a default fetchFunc
    fetchFunc = (relField: RelationField, relIds: string[]) => app.FindRecordsByIds(relField.CollectionId, relIds);
  }

  if (!expandPath || recursionLevel > maxNestedRels || records.length === 0) {
    return null;
  }

  const mainCollection = records[0]?.collection();
  if (!mainCollection) {
    return null;
  }

  let relField: RelationField;

  const dotIndex = expandPath.indexOf(".");
  const parts = dotIndex === -1 ? [expandPath] : [expandPath.slice(0, dotIndex), expandPath.slice(dotIndex + 1)];
  let matches: RegExpMatchArray | null = null;

  // @todo remove the old syntax support
  if (parts[0]?.includes("(")) {
    matches = parts[0].match(indirectExpandRegexOld);
    if (matches && matches.length === 3) {
      app.Logger().Warn("Deprecated expand format", "current", matches[0], "recommended", `${matches[1]}_via_${matches[2]}`);
    }
  } else {
    matches = parts[0]?.match(indirectExpandRegex) ?? null;
  }

  if (matches && matches.length === 3) {
    const indirectCollectionId = matches[1] ?? "";
    const indirectFieldName = matches[2] ?? "";
    const indirectRel = getCollectionByModelOrIdentifier(app, indirectCollectionId);
    if (!indirectRel) {
      return new Error(`couldn't find back-related collection ${JSON.stringify(indirectCollectionId)}`);
    }

    const indirectRelField = indirectRel.Fields.GetByName(indirectFieldName) as RelationField | null;
    if (!indirectRelField || indirectRelField.CollectionId !== mainCollection.Id) {
      return new Error(
        `couldn't find back-relation field ${JSON.stringify(indirectFieldName)} in collection ${JSON.stringify(indirectRel.name)}`,
      );
    }

    // add the related id(s) as a dynamic relation field value to
    // allow further expand checks at later stage in a more unified manner
    const prepErr = prepareIndirectRelation(app, indirectRel, indirectRelField, records, parts[0] ?? "");
    if (prepErr) {
      return prepErr;
    }

    // indirect/back relation
    relField = new RelationField();
    relField.Name = parts[0] ?? "";
    relField.MaxSelect = 2147483647;
    relField.CollectionId = indirectRel.Id;
    relField.Hidden = indirectRelField.Hidden;
    if (findSingleColumnUniqueIndex(indirectRel.indexes ?? [], indirectRelField.GetName())[1]) {
      relField.MaxSelect = 1;
    }
  } else {
    // direct relation
    const found = mainCollection.Fields.GetByName(parts[0] ?? "");
    if (!(found instanceof RelationField)) {
      return new Error(
        `couldn't find relation field ${JSON.stringify(parts[0])} in collection ${JSON.stringify(mainCollection.name)}`,
      );
    }
    relField = found;
  }

  // extract the unique ids of the relations to expand
  // (the initial size assumes that most of the relations are single and unique)
  const existsSet = new Set<string>();
  const relIds: string[] = [];
  for (const record of records) {
    const ids = record.GetStringSlice(relField.Name);
    for (const id of ids) {
      if (!existsSet.has(id)) {
        existsSet.add(id);
        relIds.push(id);
      }
    }
  }

  // fetch rels
  let rels: RecordModel[];
  try {
    rels = fetchFunc(relField as PublicRelationField, relIds);
  } catch (err) {
    return err as Error;
  }

  // expand nested fields
  if (parts.length > 1 && parts[1]) {
    const err = expandRecordsPath(app, rels, parts[1], fetchFunc, recursionLevel + 1);
    if (err) {
      return err;
    }
  }

  // reindex with the rel id
  const indexed = new Map<string, RecordModel>();
  for (const rel of rels) {
    indexed.set(rel.Id, rel);
  }

  for (const model of records) {
    // init expand if not already
    // (this is done to ensure that the "expand" key will be returned in the response even if empty)
    if (!model.HasExpand()) {
      model.SetExpand(null);
    }

    const ids = model.GetStringSlice(relField.Name);
    const validRels: RecordModel[] = [];
    for (const id of ids) {
      const rel = indexed.get(id);
      if (rel) {
        validRels.push(rel);
      }
    }

    if (validRels.length === 0) {
      continue;
    }

    const expandData = model.Expand();

    // normalize access to the previously expanded rel records (if any)
    let oldExpandedRels: RecordModel[] = [];
    const oldVal = expandData[relField.Name] as unknown;
    if (oldVal instanceof RecordModel) {
      oldExpandedRels = [oldVal];
    } else if (Array.isArray(oldVal)) {
      oldExpandedRels = oldVal.filter((item): item is RecordModel => item instanceof RecordModel);
    }

    // merge expands
    for (const oldExpanded of oldExpandedRels) {
      // find a matching rel record
      for (const rel of validRels) {
        if (rel.Id !== oldExpanded.Id) {
          continue;
        }
        rel.MergeExpand(oldExpanded.Expand());
      }
    }

    // update the expanded data
    if (relField.IsMultiple()) {
      expandData[relField.Name] = validRels;
    } else {
      expandData[relField.Name] = validRels[0];
    }

    model.SetExpand(expandData);
  }

  return null;
}

function prepareIndirectRelation(
  app: App,
  indirectRel: Collection,
  indirectRelField: RelationField,
  records: RecordModel[],
  fieldName: string,
): Error | null {
  const table = indirectRel.name;
  const column = indirectRelField.GetName();

  let sql = `select id from [[${table}]]`;
  if (indirectRelField.IsMultiple()) {
    sql += ` where exists (select 1 from ${JSONEach(column)} as je where je.value = ?)`;
  } else {
    sql += ` where [[${column}]] = ?`;
  }
  sql += " limit 1000"; // the limit is arbitrary chosen and may change in the future

  const stmt = app.db().query(sql);

  for (const record of records) {
    const rows = stmt.all(record.Id) as Array<{ id?: string }>;
    const relIds: string[] = [];
    for (const row of rows) {
      const id = row?.id;
      if (typeof id === "string" && id) {
        relIds.push(id);
      }
    }
    if (relIds.length > 0) {
      record.Set(fieldName, relIds);
    }
  }

  return null;
}

// normalizeExpands normalizes expand strings and merges self containing paths
// (eg. ["a.b.c", "a.b", "   test  ", "  ", "test"] -> ["a.b.c", "test"]).
function normalizeExpands(paths: string[]): string[] {
  // normalize paths
  const normalized: string[] = [];
  for (const p of paths) {
    const trimmed = p.replace(/\s+/g, "").replace(/^[.]+|[.]+$/g, "");
    if (trimmed) {
      normalized.push(trimmed);
    }
  }

  // merge containing paths
  const result: string[] = [];
  for (let i = 0; i < normalized.length; i += 1) {
    const p1 = normalized[i]!;
    let skip = false;
    for (let j = 0; j < normalized.length; j += 1) {
      if (i === j) {
        continue;
      }
      const p2 = normalized[j]!;
      if (p2.startsWith(`${p1}.`)) {
        // skip because there is more detailed expand path
        skip = true;
        break;
      }
    }
    if (!skip) {
      result.push(p1);
    }
  }

  return toUniqueStringSlice(result);
}

function getCollectionByModelOrIdentifier(app: App, value: string | Collection): Collection | null {
  if (typeof value === "string") {
    try {
      return app.FindCachedCollectionByNameOrId(value);
    } catch {
      return null;
    }
  }
  return value ?? null;
}
