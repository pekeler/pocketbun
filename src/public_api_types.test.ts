// PocketBun-only: type-level regression coverage for the public package entrypoint.
//
// Why this file exists:
// Runtime tests don't catch exported TypeScript surface regressions. Bun's
// expectTypeOf lets us pin the package entrypoint and alias shapes that
// embedders rely on.

import { describe, expect, expectTypeOf, it } from "bun:test";
import {
  type App,
  BaseApp,
  BindApis,
  bindApis,
  BindCore,
  bindCore,
  BindDbx,
  bindDbx,
  BindFilepath,
  bindFilepath,
  BindFilesystem,
  bindFilesystem,
  BindForms,
  bindForms,
  BindHTTP,
  bindHTTP,
  BindInflector,
  bindInflector,
  BindMails,
  bindMails,
  BindOS,
  bindOS,
  BindSecurity,
  bindSecurity,
  type JSVMConfig,
  type MigrateCmdConfig,
  MustRegisterHooksPlugin,
  MustRegisterHooksPluginAsync,
  MustRegisterJSVM,
  MustRegisterJSVMAsync,
  mustRegisterMigrateCmd,
  MustRegisterServerJS,
  mustRegisterServerJS,
  MustRegisterServerJSAsync,
  mustRegisterServerJSAsync,
  New,
  newPocketBase,
  newPocketBaseWithConfig,
  NewWithConfig,
  type PocketBaseConfig,
  RegisterHooksPlugin,
  RegisterHooksPluginAsync,
  RegisterJSVM,
  RegisterJSVMAsync,
  registerMigrateCmd,
  RegisterServerJS,
  registerServerJS,
  RegisterServerJSAsync,
  registerServerJSAsync,
  requireAuth,
  requireGuestOnly,
  type ServeEvent,
  type ServerJSConfig,
  serveStatic,
  Static,
  staticWildcardParam,
  TemplateLangJS,
  templateLangJS,
  Version,
  version,
} from "../index.ts";
import { StaticWildcardParam } from "./apis/base.ts";
import { RequireAuth, RequireGuestOnly } from "./apis/middlewares.ts";
import {
  BindApis as InternalBindApis,
  BindCore as InternalBindCore,
  BindDbx as InternalBindDbx,
  BindFilepath as InternalBindFilepath,
  BindFilesystem as InternalBindFilesystem,
  BindForms as InternalBindForms,
  BindHTTP as InternalBindHTTP,
  BindInflector as InternalBindInflector,
  BindMails as InternalBindMails,
  BindOS as InternalBindOS,
  BindSecurity as InternalBindSecurity,
} from "./plugins/jsvm/binds.ts";
import {
  MustRegister as InternalMustRegisterServerJS,
  MustRegisterAsync as InternalMustRegisterServerJSAsync,
  Register as InternalRegisterServerJS,
  RegisterAsync as InternalRegisterServerJSAsync,
} from "./plugins/jsvm/jsvm.ts";
import {
  MustRegister as InternalMustRegisterMigrateCmd,
  Register as InternalRegisterMigrateCmd,
  TemplateLangJS as InternalTemplateLangJS,
} from "./plugins/migratecmd/migratecmd.ts";
import type { PocketBase } from "./pocketbase.ts";

/* eslint-disable @typescript-eslint/no-deprecated -- compatibility alias regression coverage */
describe("public api types", () => {
  it("keeps the PocketBase constructor helpers typed", () => {
    expectTypeOf(newPocketBase).returns.toEqualTypeOf<PocketBase>();
    expectTypeOf(newPocketBaseWithConfig).returns.toEqualTypeOf<PocketBase>();
    expectTypeOf<Parameters<typeof newPocketBaseWithConfig>>().toEqualTypeOf<[PocketBaseConfig]>();
    expect(newPocketBase).toBe(New);
    expect(newPocketBaseWithConfig).toBe(NewWithConfig);
    expect(version).toBe(Version);
    expectTypeOf(version).toBeString();

    expectTypeOf(New).returns.toEqualTypeOf<PocketBase>();
    expectTypeOf(NewWithConfig).returns.toEqualTypeOf<PocketBase>();
    expectTypeOf<Parameters<typeof NewWithConfig>>().toEqualTypeOf<[PocketBaseConfig]>();
    expectTypeOf(Version).toBeString();
  });

  it("keeps lowercase BaseApp hook aliases in the public type surface", () => {
    expectTypeOf(BaseApp).instance.toHaveProperty("onServe");
    expectTypeOf(BaseApp).instance.toHaveProperty("onTerminate");
    expectTypeOf(BaseApp).instance.toHaveProperty("onRecordCreate");
    expectTypeOf(BaseApp).instance.toHaveProperty("save");
    expectTypeOf(BaseApp).instance.toHaveProperty("newFilesystem");
    expectTypeOf(BaseApp).instance.toHaveProperty("findRecordsByFilter");
    expectTypeOf(BaseApp).instance.toHaveProperty("runInTransaction");
    expectTypeOf(BaseApp).instance.toHaveProperty("createBackup");
    expectTypeOf(BaseApp).instance.toHaveProperty("recordQuery");
  });

  it("keeps lowercase App aliases in the public type surface", () => {
    expectTypeOf<App>().toHaveProperty("save");
    expectTypeOf<App>().toHaveProperty("findRecordsByFilter");
    expectTypeOf<App>().toHaveProperty("runInTransaction");
    expectTypeOf<App>().toHaveProperty("createBackup");
    expectTypeOf<App>().toHaveProperty("recordQuery");
  });

  it("keeps lowercase ServeEvent aliases in the public type surface", () => {
    expectTypeOf<ServeEvent>().toHaveProperty("router");
    expectTypeOf<ServeEvent["router"]>().toEqualTypeOf<ServeEvent["Router"]>();
    expectTypeOf<ServeEvent>().toHaveProperty("installerFunc");
  });

  it("re-exports server-side JavaScript registration helpers with legacy aliases", () => {
    expect(registerServerJS).toBe(InternalRegisterServerJS);
    expect(mustRegisterServerJS).toBe(InternalMustRegisterServerJS);
    expect(registerServerJSAsync).toBe(InternalRegisterServerJSAsync);
    expect(mustRegisterServerJSAsync).toBe(InternalMustRegisterServerJSAsync);

    expect(RegisterServerJS).toBe(InternalRegisterServerJS);
    expect(MustRegisterServerJS).toBe(InternalMustRegisterServerJS);
    expect(RegisterServerJSAsync).toBe(InternalRegisterServerJSAsync);
    expect(MustRegisterServerJSAsync).toBe(InternalMustRegisterServerJSAsync);

    expect(RegisterJSVM).toBe(RegisterServerJS);
    expect(MustRegisterJSVM).toBe(MustRegisterServerJS);
    expect(RegisterJSVMAsync).toBe(RegisterServerJSAsync);
    expect(MustRegisterJSVMAsync).toBe(MustRegisterServerJSAsync);

    expect(RegisterHooksPlugin).toBe(RegisterServerJS);
    expect(MustRegisterHooksPlugin).toBe(MustRegisterServerJS);
    expect(RegisterHooksPluginAsync).toBe(RegisterServerJSAsync);
    expect(MustRegisterHooksPluginAsync).toBe(MustRegisterServerJSAsync);

    expectTypeOf<JSVMConfig>().toEqualTypeOf<ServerJSConfig>();
    expectTypeOf<ServerJSConfig>().toHaveProperty("bundleHooks");
    expectTypeOf<ServerJSConfig>().toHaveProperty("bundledHooksDir");
  });

  it("re-exports the upstream-style JSVM bind helpers from the package entrypoint", () => {
    expect(bindCore).toBe(InternalBindCore);
    expect(bindDbx).toBe(InternalBindDbx);
    expect(bindMails).toBe(InternalBindMails);
    expect(bindSecurity).toBe(InternalBindSecurity);
    expect(bindInflector).toBe(InternalBindInflector);
    expect(bindFilesystem).toBe(InternalBindFilesystem);
    expect(bindFilepath).toBe(InternalBindFilepath);
    expect(bindOS).toBe(InternalBindOS);
    expect(bindForms).toBe(InternalBindForms);
    expect(bindApis).toBe(InternalBindApis);
    expect(bindHTTP).toBe(InternalBindHTTP);

    expect(BindCore).toBe(InternalBindCore);
    expect(BindDbx).toBe(InternalBindDbx);
    expect(BindMails).toBe(InternalBindMails);
    expect(BindSecurity).toBe(InternalBindSecurity);
    expect(BindInflector).toBe(InternalBindInflector);
    expect(BindFilesystem).toBe(InternalBindFilesystem);
    expect(BindFilepath).toBe(InternalBindFilepath);
    expect(BindOS).toBe(InternalBindOS);
    expect(BindForms).toBe(InternalBindForms);
    expect(BindApis).toBe(InternalBindApis);
    expect(BindHTTP).toBe(InternalBindHTTP);
  });

  it("re-exports lower-camel package helpers with legacy aliases", () => {
    expect(serveStatic).toBe(Static);
    expect(staticWildcardParam).toBe(StaticWildcardParam);
    expect(requireGuestOnly).toBe(RequireGuestOnly);
    expect(requireAuth).toBe(RequireAuth);
    expect(registerMigrateCmd).toBe(InternalRegisterMigrateCmd);
    expect(mustRegisterMigrateCmd).toBe(InternalMustRegisterMigrateCmd);
    expect(templateLangJS).toBe(InternalTemplateLangJS);
    expect(TemplateLangJS).toBe(InternalTemplateLangJS);
    expectTypeOf<MigrateCmdConfig>().toHaveProperty("templateLang");
  });
});
