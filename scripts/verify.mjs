import { readFileSync, existsSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const path = "docs/index.html";
const html = readFileSync(path, "utf8");
assert.ok(
  !/<script[^>]*\ssrc=|<link[^>]*href="(?!data:)/.test(html),
  "External assets found",
);
const lessons = JSON.parse(readFileSync("src/lessons.json", "utf8"));
const assets = new Set(lessons.map(({ id }) => "chapters/" + id));
for (const section of lessons.flatMap((lesson) => lesson.sections)) {
  if (section.image) assets.add(section.image);
  for (const step of section.steps ?? []) assets.add(step.image);
}
for (const asset of assets) {
  const bytes = readFileSync("src/assets/" + asset + ".webp", "base64");
  assert.ok(html.includes("data:image/webp;base64," + bytes), asset);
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
writeFileSync(
  path,
  html.replace(
    "</body>",
    () =>
      '<template id="third-party-notices">' +
      credits.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
      "</template></body>",
  ),
);
console.log("Verified local assets and included notices.");
