import { readFileSync, existsSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const path = "docs/index.html";
const html = readFileSync(path, "utf8");
assert.ok(
  !/<script[^>]*\ssrc=|<link[^>]*href="(?!data:)/.test(html),
  "External assets found",
);
assert.ok((html.match(/data:image\/webp/g) || []).length >= 5);
assert.ok(html.includes("白いキューブをねらえ"));
assert.ok(existsSync("docs/.nojekyll"));
const licenses = ["vue", "@lucide/vue", "@fontsource/dela-gothic-one"];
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
