// No upstream counterpart: pins the Record.Original() and embedded RequestEvent
// behavior that Go gets from its save path and from struct embedding.

import { describe, expect, it } from "bun:test";
import { newTestApp } from "../tests/app.ts";
import { RequestEvent, RequestEventKeyInfoContext } from "./event_request.ts";
import { RecordRequestEvent } from "./events.ts";
import { NewRecord } from "./record_model.ts";

describe("record original", () => {
  it("keeps the loaded state across saves", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const collection = app.findCollectionByNameOrId("demo2")!;
      const seen: string[] = [];
      app.onRecordAfterUpdateSuccess("demo2").bindFunc((e) => {
        seen.push(`${e.Record!.Original().GetString("title")}->${e.Record!.GetString("title")}`);
        return e.Next();
      });

      const created = NewRecord(collection);
      created.Set("title", "one");
      expect(await app.Save(created)).toBeNull();
      expect(created.IsNew()).toBe(false);
      expect(created.LastSavedPK()).toBe(created.Id);
      expect(created.Original().IsNew()).toBe(true);

      const record = app.findRecordById("demo2", created.Id)!;
      expect(record.LastSavedPK()).toBe(created.Id);
      for (const title of ["two", "three"]) {
        record.Set("title", title);
        expect(await app.Save(record)).toBeNull();
      }
      record.Set("title", "four");
      expect(app.SaveSync(record)).toBeNull();
      expect(seen).toEqual(["one->two", "one->three", "one->four"]);
      expect(app.findRecordById("demo2", created.Id)!.GetString("title")).toBe("four");
      expect(record.PostScan()).toBeNull();
      expect(record.Original().GetString("title")).toBe("four");
    } finally {
      await cleanup();
    }
  });

  it("promotes the RequestEvent members to request hook events", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const collection = app.findCollectionByNameOrId("demo2")!;
      const request = new RequestEvent({ app, request: new Request("http://localhost/test?a=1") });
      const event = new RecordRequestEvent(request, collection, null);
      expect(event.auth).toBeNull();
      expect(event.request).toBe(request.request);
      expect(event.hasSuperuserAuth()).toBe(false);
      const info = event.requestInfo();
      expect(info.query.a).toBe("1");
      expect(info.auth).toBeNull();
      event.auth = NewRecord(collection);
      request.Set(RequestEventKeyInfoContext, "test");
      expect(request.auth).toBe(event.auth);
      expect(event.requestInfo()).toBe(info);
      expect(info.auth).toBe(event.auth);
      expect(info.context).toBe("test");
      request.auth = null;
      expect(event.auth).toBeNull();
      expect(event.requestInfo().auth).toBeNull();
    } finally {
      await cleanup();
    }
  });
});
