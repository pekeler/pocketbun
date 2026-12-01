// Ported from pocketbase/core/db_context_builder.go.
import type { DbxDatabase } from "../tools/dbx/database.ts";
import { contextError } from "../internal/compat/context.ts";

// contextDBBuilder associates its context with all builder query operations.
// It shares the underlying database and attaches the context lazily to each query.
// Bun's native Database and Statement private state requires binding proxy calls.
export function contextDBBuilder(db: DbxDatabase, ctx: unknown): DbxDatabase {
  db = db.unwrap();
  return new Proxy(db, {
    get(target, key) {
      if (key === "unwrap" || key === "Unwrap") return () => target;
      const value = Reflect.get(target, key, target);
      if (typeof value !== "function") return value;
      return (...args: unknown[]) => {
        if (key === "run" || key === "exec") {
          const err = contextError(ctx);
          if (err) throw err;
        }
        const result = Reflect.apply(value, target, args) as any;
        if (key === "newQuery" || key === "select") return result.withContext(ctx);
        if (key !== "query" && key !== "prepare") return result;
        return new Proxy(result, {
          get(statement, property) {
            const method = Reflect.get(statement, property, statement);
            if (typeof method !== "function") return method;
            return (...bindings: unknown[]) => {
              const err = contextError(ctx);
              if (err) throw err;
              return Reflect.apply(method, statement, bindings);
            };
          },
        });
      };
    },
  });
}
