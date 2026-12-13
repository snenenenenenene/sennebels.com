import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { load } from "cheerio";

const site = "https://sennebels.com";
const file = readdirSync(new URL("../public/", import.meta.url)).find(name => /^[a-f0-9]{32}\.txt$/.test(name));
const key = file?.slice(0, -4);
const keyLocation = site + "/" + file;

function canonical(url) {
  if (typeof url !== "string" || !URL.canParse(url)) return false;
  const { pathname } = new URL(url);
  return url === site || (url === site + pathname && !/\/\/|\/$|^\/(api|ingest|_next)(\/|$)/.test(pathname));
}

export async function submitIndexNow(urls) {
  try {
    const urlList = [...new Set(urls.filter(canonical))];
    if (!key || !urlList.length || urlList.length > 500) return 0;
    for (let attempt = 0; attempt < 2; attempt++) {
      const { status } = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ host: "sennebels.com", key, keyLocation, urlList }),
        signal: AbortSignal.timeout(15000),
        redirect: "error",
      });
      if (attempt || (status !== 429 && status < 500)) return status;
      await wait(1000);
    }
  } catch {
    return 0;
  }
}

async function get(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (response.status !== 200) throw new Error("Production fetch failed with " + response.status);
  return response.text();
}

function content(html, url) {
  const $ = load(html);
  if ($('link[rel="canonical"]').attr("href") !== url || /noindex/i.test($('meta[name="robots"]').attr("content"))) {
    throw new Error("Check indexing directives for " + url);
  }
  $("script:not([type='application/ld+json']), style").remove();
  return JSON.stringify([
    $("title").text(), $('meta[name="description"]').attr("content"),
    $("script").text(), $("body").text().replace(/\s+/g, " ").trim(),
    $("a, img").toArray().map(el => [el.attribs.href, el.attribs.alt]),
  ]);
}

async function run() {
  if (!key || await get(keyLocation) !== key) throw new Error("Key verification failed");
  const $ = load(await get(site + "/sitemap.xml"), { xml: true });
  const urls = $("url > loc").toArray().map(el => $(el).text());
  if (!urls.length || !urls.every(canonical)) throw new Error("Invalid sitemap");
  const state = "indexnow.json";
  const previous = existsSync(state) ? JSON.parse(readFileSync(state, "utf8")) : {};
  const current = {};
  const discovery = site + "/llms.txt";
  for (const url of new Set([...urls, discovery])) {
    const body = await get(url);
    current[url] = createHash("sha256").update(url === discovery ? body : content(body, url)).digest("hex");
  }
  const changed = Object.keys({ ...previous, ...current }).filter(url => canonical(url) && current[url] !== previous[url]);
  console.log(changed.length, "changed URLs of", Object.keys(current).length);
  if (changed.length) {
    const status = await submitIndexNow(changed);
    console.log("IndexNow status", status);
    if (![200, 202].includes(status)) throw new Error("Submission failed");
  }
  writeFileSync(state, JSON.stringify(current));
}

if (import.meta.main) await run();
