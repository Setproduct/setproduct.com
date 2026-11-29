// Two-width anchor check for the claymorphism guide.
// Usage: node plans/ctr-refresh/scrollcheck.mjs
// Requires: Chrome/Brave with --remote-debugging-port=9333 and `next start`.
const PORT = Number(process.env.CDP_PORT || 9333);
const BASE = process.env.SITE || "http://localhost:3112";
const SLUG = "/blog/claymorphism-design-guide";

const SHOTS = [
  { name: "old-anchor", hash: "#css-recipe-claymorphism-in-30-lines" },
  { name: "raw-url", hash: "#what-is-claymorphism" },
  { name: "new-anchor", hash: "#css-recipe-claymorphism-in-26-lines" },
];

async function cdp(ws, id, method, params) {
  return new Promise((res) => {
    const on = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id === id) { ws.removeEventListener("message", on); res(m); }
    };
    ws.addEventListener("message", on);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const probe = `(() => {
  const q = (s) => document.querySelector(s);
  const span = q('span#css-recipe-claymorphism-in-30-lines');
  const h2old = q('h2#css-recipe-claymorphism-in-26-lines');
  const h2raw = q('h2#what-is-claymorphism');
  const nav = q('nav[class*="navbar"], .navbar, nav');
  const navH = nav ? Math.round(nav.getBoundingClientRect().height) : 0;
  const navPos = nav ? getComputedStyle(nav).position : "none";
  const top = (el) => el ? Math.round(el.getBoundingClientRect().top) : null;
  return JSON.stringify({
    hash: location.hash,
    scrollY: Math.round(window.scrollY),
    oldSpanTop: top(span),
    oldH2Top: top(h2old),
    rawH2Top: top(h2raw),
    spanMargin: span ? getComputedStyle(span).scrollMarginTop : null,
    h2oldMargin: h2old ? getComputedStyle(h2old).scrollMarginTop : null,
    h2rawMargin: h2raw ? getComputedStyle(h2raw).scrollMarginTop : null,
    spanDisplay: span ? getComputedStyle(span).display : null,
    navHeight: navH, navPosition: navPos,
    viewH: window.innerHeight,
  });
})()`;

async function run() {
  const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  await cdp(ws, 1, "Page.enable", {});

  for (const width of [1440, 390]) {
    await cdp(ws, 2, "Emulation.setDeviceMetricsOverride", {
      width, height: 900, deviceScaleFactor: 1, mobile: width < 500,
    });
    for (const shot of SHOTS) {
      // Navigate twice: first to a bare copy so the hash change is real.
      await cdp(ws, 3, "Page.navigate", { url: BASE + SLUG });
      await new Promise((r) => setTimeout(r, 2500));
      await cdp(ws, 4, "Page.navigate", { url: BASE + SLUG + shot.hash });
      await new Promise((r) => setTimeout(r, 2500));
      const r = await cdp(ws, 10, "Runtime.evaluate", { expression: probe, returnByValue: true });
      console.log(width, shot.name, r.result?.result?.value);
    }
  }
  ws.close();
}

await run();
