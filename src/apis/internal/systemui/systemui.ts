// Ported from pocketbase/apis/internal/systemui/systemui.go and templates/{layout,oauth2RedirectConfirm,oauth2RedirectFailure,oauth2RedirectSuccess}.html.
import { readdirSync } from "node:fs";
import { DistDirFS } from "../../../ui/embed.ts";

// Always available system pages, including when the Admin UI is disabled.
// These fixed upstream templates need only HTML-escaped values, not a template engine.
function escape(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&#34;", "'": "&#39;" })[char]!);
}
function render(body: string, data: Record<string, string>): string {
  let css = "";
  try {
    const matches = readdirSync(DistDirFS.root + "/assets").filter((name) => /^index.*\.css$/.test(name));
    if (matches.length === 1) css = `<link rel="stylesheet" type="text/css" href="/_/assets/${escape(matches[0]!)}">`;
  } catch {
    /* Upstream permits system pages without UI assets. */
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(data.PageTitle ?? "")}</title>${css}</head><body>${body.replace(/{{\s*\.(\w+)\s*}}/g, (_, key: string) => escape(data[key] ?? ""))}</body></html>`;
}

export function RenderOAuth2RedirectConfirm(data: Record<string, string>): string {
  return render(
    `<div class="wrapper p-base txt-center">
    <h3>{{ .PageTitle }}</h3>

    <main class="m-t-base txt-lg">
        ${
          !data.ConnectionIP || data.ConnectionIP === data.RedirectIP
            ? `
            <p>The host that initiated the authentication differs from the redirect.</p>
            <p><strong>If you don't trust the origin of the request, please cancel the authentication.</strong></p>
        `
            : `
            <p>We need an extra confirmation to ensure that it was you who initiated the request.</p>
            <p>The client IP (<strong>{{ .ConnectionIP }}</strong>) that started the authentication is different from the one that was just authorized (<strong>{{ .RedirectIP }}</strong>).</p>
            <p><strong>If you don't recognize the above IP addresses, please cancel the authentication.</strong></p>
        `
        }
    </main>

    <form action="/api/oauth2-redirect/confirm" method="POST" class="wrapper sm m-t-base">
        <input type="hidden" name="state" value="{{ .State }}">
        <div class="grid">
            <div class="col-sm-6">
                <button type="submit" class="btn lg block outline danger">Cancel authentication</button>
            </div>
            <div class="col-sm-6">
                <button type="submit" name="key" value="{{ .Key }}" class="btn lg block">Confirm authentication</button>
            </div>
        </div>
    </nav>
</div>`,
    data,
  );
}

export function RenderOAuth2RedirectFailure(data: Record<string, string>): string {
  return render(
    `<div class="wrapper p-base txt-center">
    <h3>{{ .PageTitle }}</h3>
    <main class="m-t-base txt-lg">
        <p>You can close this window and go back to the app to try again.</p>
    </main>
    <script>window.close()</script>
</div>`,
    data,
  );
}

export function RenderOAuth2RedirectSuccess(data: Record<string, string>): string {
  return render(
    `<div class="wrapper p-base txt-center">
    <h3>{{ .PageTitle }}</h3>
    <main class="m-t-base txt-lg">
        <p>You can close this window and go back to the app.</p>
    </main>
    <script>window.close()</script>
</div>`,
    data,
  );
}
