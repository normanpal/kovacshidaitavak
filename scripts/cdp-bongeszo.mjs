// Shared by the spacing checker and the visual comparison: a headless Edge over CDP, and
// the site's page list (internal links from the home page, two levels deep).

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const EDGE =
  process.env.EDGE_PATH ??
  (process.platform === "win32"
    ? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
    : "microsoft-edge");

// ------------------------------------------------------------------------------------
export const varj = (ms) => new Promise((r) => setTimeout(r, ms));

export async function bongeszo(PORT = 9333) {
  const profil = mkdtempSync(join(tmpdir(), "terkoz-"));
  const proc = spawn(
    EDGE,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profil}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  let lap;
  for (let i = 0; i < 50 && !lap; i++) {
    await varj(200);
    try {
      const lista = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      lap = lista.find((t) => t.type === "page");
    } catch {}
  }
  if (!lap) throw new Error(`Az Edge nem indult el (${EDGE}).`);
  const ws = new WebSocket(lap.webSocketDebuggerUrl);
  await new Promise((r, h) => {
    ws.onopen = r;
    ws.onerror = h;
  });
  let id = 0;
  const varok = new Map();
  const esemenyek = new Map();
  ws.onmessage = (m) => {
    const u = JSON.parse(m.data);
    if (u.id && varok.has(u.id)) {
      const { r, h } = varok.get(u.id);
      varok.delete(u.id);
      u.error ? h(new Error(u.error.message)) : r(u.result);
    } else if (u.method && esemenyek.has(u.method)) {
      esemenyek.get(u.method)();
      esemenyek.delete(u.method);
    }
  };
  const kuld = (method, params = {}) =>
    new Promise((r, h) => {
      varok.set(++id, { r, h });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const esemeny = (method) => new Promise((r) => esemenyek.set(method, r));
  await kuld("Page.enable");
  await kuld("Runtime.enable");
  const kiertekel = async (kifejezes) => {
    const v = await kuld("Runtime.evaluate", { expression: kifejezes, awaitPromise: true, returnByValue: true });
    if (v.exceptionDetails) throw new Error(v.exceptionDetails.exception?.description ?? "Hiba a lapon");
    return v.result.value;
  };
  const megnyit = async (url, szelesseg) => {
    await kuld("Emulation.setDeviceMetricsOverride", {
      width: szelesseg,
      height: 900,
      deviceScaleFactor: 1,
      mobile: szelesseg < 768,
    });
    const betoltve = esemeny("Page.loadEventFired");
    await kuld("Page.navigate", { url });
    await betoltve;
    await kiertekel("document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 300)))");
  };
  const bezar = () => {
    ws.close();
    proc.kill();
    try {
      rmSync(profil, { recursive: true, force: true });
    } catch {}
  };
  return { kiertekel, megnyit, bezar, kuld };
}

export async function oldalLista(b, ALAP) {
  let oldalak;
  {
    // Internal pages linked from the home page and from those pages (two levels).
    const talalt = new Set(["/"]);
    const sor = ["/"];
    for (let szint = 0; szint < 2; szint++) {
      for (const ut of sor.splice(0)) {
        await b.megnyit(ALAP + ut, 1440);
        const linkek = await b.kiertekel(`[...document.querySelectorAll("a[href]")]
          .map((a) => new URL(a.getAttribute("href"), location.href))
          .filter((u) => u.origin === location.origin)
          .map((u) => u.pathname.replace(/\\/+$/, "") || "/")
          .filter((p) => !/^\\/(keystatic|_image|_astro|api)\\b/.test(p) && !/\\.[a-z0-9]+$/i.test(p))`);
        for (const l of linkek) {
          if (!talalt.has(l)) {
            talalt.add(l);
            sor.push(l);
          }
        }
      }
    }
    // Only pages that exist (no 404 placeholders in the menus yet).
    oldalak = [];
    for (const ut of [...talalt].sort()) {
      const v = await fetch(ALAP + ut).catch(() => undefined);
      if (v?.ok) oldalak.push(ut);
    }
  }

  return oldalak;
}
