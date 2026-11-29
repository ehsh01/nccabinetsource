/**
 * Post-build step: prerender the home page into docs/index.html, validate JSON-LD,
 * and stamp sitemap.xml with today's date. Runs after the client build in script/build.ts.
 */
import { build as viteBuild } from "vite";
import { readFile, writeFile, rm } from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";
import { faqs } from "../client/src/content/faq";

const root = path.resolve(import.meta.dirname, "..");
const docs = path.join(root, "docs");
const ssrOut = path.join(root, "dist", "ssr");

/** framer-motion renders its `initial` state (opacity:0, offsets) inline; make static HTML visible. */
function stripMotionInitialStyles(html: string): string {
  return html.replace(/ style="([^"]*)"/g, (full, css: string) => {
    if (!/opacity:\s*0(?![.\d])/.test(css)) return full;
    const kept = css
      .split(";")
      .map((d) => d.trim())
      .filter((d) => d && !/^opacity\s*:/.test(d) && !/^transform\s*:/.test(d));
    return kept.length ? ` style="${kept.join(";")}"` : "";
  });
}

function validateJsonLd(html: string) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) throw new Error("prerender: no JSON-LD found in index.html");
  for (const [, body] of blocks) {
    const data = JSON.parse(body); // throws on invalid JSON
    const graph: any[] = data["@graph"] ?? [data];
    const faqNode = graph.find((n) => n["@type"] === "FAQPage");
    if (faqNode) {
      const q = faqNode.mainEntity.map((e: any) => [e.name, e.acceptedAnswer.text]);
      const want = faqs.map((f) => [f.q, f.a]);
      if (JSON.stringify(q) !== JSON.stringify(want)) {
        throw new Error("prerender: FAQPage JSON-LD does not match client/src/content/faq.ts");
      }
    }
    for (const n of graph) {
      if (n.aggregateRating || n.review) throw new Error("prerender: self-hosted ratings/reviews are not allowed in JSON-LD");
    }
  }
}

export async function prerender() {
  await viteBuild({
    configFile: path.join(root, "vite.config.ts"),
    logLevel: "warn",
    build: {
      ssr: path.join(root, "client", "src", "entry-server.tsx"),
      outDir: ssrOut,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { format: "esm", entryFileNames: "entry-server.mjs" } },
    },
    ssr: { noExternal: true },
  });

  const mod = await import(pathToFileURL(path.join(ssrOut, "entry-server.mjs")).href);
  const appHtml = stripMotionInitialStyles(mod.render());

  const indexPath = path.join(docs, "index.html");
  const template = await readFile(indexPath, "utf-8");
  if (!template.includes('<div id="root"></div>')) throw new Error("prerender: #root placeholder not found");
  const out = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  validateJsonLd(out);
  for (const must of ["1818 U.S. Hwy 70 SW", "Kitchen Cabinets", "in Hickory, NC", "Frequently Asked Questions", faqs[0].a]) {
    if (!out.includes(must.replace(/'/g, "&#x27;")) && !out.includes(must)) throw new Error(`prerender: missing "${must}"`);
  }
  await writeFile(indexPath, out);

  const sitemapPath = path.join(docs, "sitemap.xml");
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = await readFile(sitemapPath, "utf-8");
  await writeFile(sitemapPath, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`));

  await rm(ssrOut, { recursive: true, force: true });
  console.log(`prerendered docs/index.html (${Math.round(out.length / 1024)} KB), sitemap lastmod ${today}`);
}
