import { readFileSync, existsSync, writeFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("docs/index.html", "utf8");
const app = readFileSync("docs/assets/app.js", "utf8");
assert.match(html, /<script defer src="\.\/assets\/app\.js"><\/script>/);
assert.ok(html.includes('href="./assets/style.css"'));
assert.ok(html.includes('href="./images/favicon.svg"'));
assert.doesNotMatch(html, /crossorigin|type="module"|<style\b/);
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert.ok(url.startsWith("./") && existsSync("docs/" + url), url);
}
for (const file of readdirSync("docs", { recursive: true })) {
  if (!/\.(?:html|css|js|svg)$/.test(file)) continue;
  const source = readFileSync("docs/" + file, "utf8");
  assert.doesNotMatch(source, /data:[\w.+-]+\/|;base64,/i, file);
}
const lessons = JSON.parse(readFileSync("src/lessons.json", "utf8"));
const assets = new Set(lessons.map(({ cover }) => cover));
for (const section of lessons.flatMap((lesson) => lesson.sections)) {
  if (section.image) assets.add(section.image);
  for (const step of section.steps ?? []) assets.add(step.image);
}
for (const asset of assets) assert.ok(app.includes(asset), asset);
assets.add("./images/favicon.svg");
for (const asset of assets) {
  assert.ok(
    readFileSync("docs/" + asset).equals(readFileSync("public/" + asset)),
    asset,
  );
}
assert.ok(html.includes("ゲーム制作ノート"));
assert.ok(existsSync("docs/.nojekyll"));
const licenses = ["vue", "@lucide/vue"];
let credits = "";
for (const pkg of licenses) {
  const name = "node_modules/" + pkg + "/LICENSE";
  credits +=
    "\n" +
    pkg +
    "\n" +
    readFileSync(existsSync(name) ? name : name + ".md", "utf8");
}
writeFileSync("docs/THIRD-PARTY-NOTICES.txt", credits.trim() + "\n");
console.log(
  `Verified ${assets.size} image files and local script and stylesheet links.`,
);
