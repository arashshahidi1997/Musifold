// Quarto post-render script: writes _site/sw.js from docs/sw.js with the precache list.
// The list is every file in the output folder except the worker itself; the version is a hash of
// their paths and contents, so any change to the site gives a new cache name. External scripts
// (the MathJax CDN on pages with math) are collected from the rendered HTML.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = Deno.env.get("QUARTO_PROJECT_OUTPUT_DIR") ?? "_site";

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const SKIP = new Set(["sw.js", "robots.txt", "sitemap.xml"]);
const files = walk(out)
  .map((p) => relative(out, p).split(sep).join("/"))
  .filter((f) => !SKIP.has(f) && !f.endsWith(".map"))
  .sort();

const hash = createHash("sha256");
const external = new Set<string>();
for (const f of files) {
  const data = readFileSync(join(out, f));
  hash.update(f + "\0").update(data);
  if (f.endsWith(".html")) {
    for (const m of data.toString("utf8").matchAll(/<script[^>]+src="(https:\/\/(?:cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)\/[^"]+)"/g)) {
      external.add(m[1]);
    }
  }
}
// "./" is the start_url; index.html alone would not match a request for the folder.
const precache = ["./", ...files.map((f) => f.split("/").map(encodeURIComponent).join("/"))];
const build = { version: hash.digest("hex").slice(0, 12), files: precache, external: [...external].sort() };

const template = readFileSync("sw.js", "utf8");
writeFileSync(join(out, "sw.js"), template.replace("__BUILD__", () => JSON.stringify(build, null, 1)));
console.log(`build-pwa: ${precache.length} files, ${build.external.length} external, version ${build.version}`);
