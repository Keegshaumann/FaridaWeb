// Prerenders every public route of the built SPA into static HTML so that
// search engines and AI crawlers reading raw HTML see the full page content
// (title, meta, headings, text, JSON-LD) without executing JavaScript.
// The client bundle still loads afterwards and takes over as a normal SPA.
//
// Usage: node scripts/prerender.mjs   (run AFTER `npm run build`)
// Requires Microsoft Edge (used headless via puppeteer-core; no download).

import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const PORT = 4180;

// Windows Edge first (the usual build machine), then Windows Chrome, then
// macOS Edge/Chrome so the static build can also be regenerated from a Mac.
// Set PRERENDER_BROWSER to a full path to force a particular one.
const BROWSER_PATHS = [
  process.env.PRERENDER_BROWSER,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const candidates = BROWSER_PATHS.filter((p) => existsSync(p));
if (candidates.length === 0) throw new Error("No Edge/Chrome browser found for prerendering");

// Blog slugs come straight from the data file so new posts prerender automatically.
const blogData = readFileSync(join(DIST, "..", "src", "app", "data", "blog-posts.ts"), "utf8");
const blogSlugs = [...blogData.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);

// Condition guides (W60, 15 Nov 2026), from their data file the same way: the
// top-level `slug: "..."` line of each guide in src/app/data/conditions.ts.
const conditionData = readFileSync(join(DIST, "..", "src", "app", "data", "conditions.ts"), "utf8");
const conditionSlugs = [...conditionData.matchAll(/^    slug: "([^"]+)",$/gm)].map((m) => m[1]);
if (conditionSlugs.length === 0) throw new Error("No condition guide slugs found in conditions.ts");

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/conditions",
  ...conditionSlugs.map((s) => `/conditions/${s}`),
  "/contact",
  "/blog",
  ...blogSlugs.map((s) => `/blog/${s}`),
  "/services/prosthetics",
  "/services/custom-orthotics",
  "/services/off-the-shelf-orthotics",
  "/services/compression",
  "/services/mobility-aids",
  "/services/breast-prosthetics",
  "/services/home-visits",
  "/privacy-policy",
  "/terms-and-conditions",
  // Written out as dist/404.html, not /404/index.html, because Apache's
  // "ErrorDocument 404 /404.html" in .htaccess serves it for every address the
  // server does not recognise. It must be a real, branded page: before this
  // existed the server answered 200 with the homepage for any made-up address.
  "/404",
];

// Routes that are not published at <route>/index.html.
const OUTPUT_OVERRIDES = { "/404": "404.html" };

const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".gif": "image/gif",
  ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml",
  ".woff2": "font/woff2", ".ico": "image/x-icon",
};

// Minimal static server over dist with SPA fallback (mirrors the Apache config).
const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, `http://localhost:${PORT}`).pathname);
  let file = join(DIST, urlPath);
  if (!existsSync(file) || extname(file) === "") file = join(DIST, "index.html");
  try {
    const body = readFileSync(file);
    res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(PORT, resolve));

// Being installed is not the same as being able to start: an Edge that is
// mid-update, or blocked by policy, exits immediately and puppeteer reports
// only "Failed to launch the browser process". Try each installed browser in
// turn and use the first that actually opens, so a broken Edge does not stop
// the whole static build from being regenerated.
let browser;
const launchFailures = [];
for (const executablePath of candidates) {
  try {
    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ["--no-sandbox", "--disable-gpu"],
    });
    console.log(`Prerendering with ${executablePath}`);
    break;
  } catch (err) {
    launchFailures.push(`${executablePath}: ${err.message.split("\n")[0]}`);
  }
}
if (!browser) {
  throw new Error(`No installed browser would launch for prerendering:\n  ${launchFailures.join("\n  ")}`);
}

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
// External resources (fonts, analytics) are irrelevant to the snapshot and can
// hang forever against the local server — block everything non-local.
await page.setRequestInterception(true);
page.on("request", (req) => {
  req.url().startsWith(`http://localhost:${PORT}`) ? req.continue() : req.abort();
});

let ok = 0;
for (const route of ROUTES) {
  try {
    await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForSelector("h1, h2", { timeout: 20000 });
    await new Promise((r) => setTimeout(r, 5000));

    const html = await page.evaluate(() => {
      // Strip ephemeral UI so the snapshot is clean page content; the live
      // bundle re-creates these on load.
      for (const sel of ["#cookie-consent", "#whatsapp-widget"]) {
        document.querySelectorAll(sel).forEach((n) => n.remove());
      }
      // Drop the unused pre-hydration loading-shell CSS from the snapshot.
      document.querySelectorAll("style").forEach((s) => {
        if (s.textContent.includes("#app-shell")) s.remove();
      });
      return "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
    });

    const outFile = OUTPUT_OVERRIDES[route]
      ? join(DIST, OUTPUT_OVERRIDES[route])
      : join(route === "/" ? DIST : join(DIST, ...route.split("/").filter(Boolean)), "index.html");
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, html, "utf8");
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    const visibleHtml = html.replace(/<script[\s\S]*?<\/script>/g, "");

    // A crashed route still renders an h1 or h2, so the h1/h2 wait above passes and
    // the route is written out as "ok". Catch the router error boundary explicitly:
    // shipping a page that says "Unexpected Application Error" is far worse than
    // failing the build.
    for (const marker of ["Unexpected Application Error", "is not defined", "is not a function"]) {
      if (visibleHtml.includes(marker)) {
        throw new Error(
          `page rendered a runtime error ("${marker}"). The route crashed; ` +
            `it must not be published.`
        );
      }
    }

    // Guard against silently losing content to collapsed widgets. Radix-style
    // components unmount closed panels, so a page can lose every FAQ answer and
    // still render an h1. Google also treats marking up invisible content as a
    // structured-data violation, so schema and visible text must agree.
    // Tags are stripped so an answer that carries a [source](url) link (rendered
    // as <a>) still matches its plain-text schema copy (T-17, 14 Nov 2026).
    const visible = visibleHtml.replace(/<[^>]+>/g, "");
    const answers = [];
    for (const m of html.matchAll(
      /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
    )) {
      let parsed;
      try {
        parsed = JSON.parse(m[1]);
      } catch {
        console.warn(`WARN ${route}: a JSON-LD block does not parse`);
        continue;
      }
      const walk = (node) => {
        if (Array.isArray(node)) return node.forEach(walk);
        if (!node || typeof node !== "object") return;
        if (node["@type"] === "FAQPage") {
          for (const q of node.mainEntity ?? []) {
            const text = q?.acceptedAnswer?.text;
            if (text) answers.push(text);
          }
        }
        Object.values(node).forEach(walk);
      };
      walk(parsed);
    }
    const hidden = answers.filter((a) => !visible.includes(a.slice(0, 60)));
    if (hidden.length) {
      throw new Error(
        `${hidden.length} of ${answers.length} FAQ answers are in the JSON-LD but not in the ` +
          `rendered HTML. A collapsed accordion is almost certainly unmounting them.`
      );
    }
    const faqNote = answers.length ? `, ${answers.length} FAQ answers visible` : "";

    console.log(`ok  ${route}  (${Math.round(html.length / 1024)} KB, ~${words} words raw${faqNote})`);
    ok++;
  } catch (err) {
    console.error(`FAIL ${route}: ${err.message}`);
  }
}

await browser.close();
server.close();
console.log(`\nPrerendered ${ok}/${ROUTES.length} routes.`);
if (ok !== ROUTES.length) process.exit(1);
