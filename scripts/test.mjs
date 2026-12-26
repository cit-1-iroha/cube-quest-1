import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { parseRoute } from "../src/state.js";
const lessons = JSON.parse(readFileSync("src/lessons.json", "utf8"));
test("授業の番号、本文、画像を確認", () => {
  assert.equal(lessons.length, 12);
  lessons.forEach((s, i) => {
    assert.equal(s.id, i + 1);
    for (const value of [s.name, s.title, s.intro, s.check, s.help, ...s.steps])
      assert.ok(value.trim());
    assert.ok(s.steps.length > 0);
    if (s.picture) {
      assert.ok(existsSync("src/assets/" + s.picture + ".webp"));
      assert.ok(s.alt);
    }
  });
});
test("章への直リンクと一覧への復帰", () => {
  for (let s of lessons)
    assert.equal(parseRoute("#mission-" + s.id, lessons), s.id);
  for (let hash of [
    "#top",
    "#missions",
    "",
    "#mission-99",
    "#mission-x",
    "#mission-0",
  ])
    assert.equal(parseRoute(hash, lessons), "home");
  assert.equal(parseRoute("#clear", lessons), "clear");
});
test("進捗を保存せず、図は操作不要のCSSアニメーションで表示", () => {
  const read = (f) => readFileSync("src/" + f, "utf8");
  assert.doesNotMatch(
    read("state.js") + read("App.vue"),
    /localStorage|sessionStorage|validProgress|finished|clicked|dialog\('reset'/,
  );
  assert.doesNotMatch(
    read("MotionPlate.vue"),
    /<button|@click|@pointer|<canvas/,
  );
  assert.doesNotMatch(
    read("MotionPlate.vue") + read("style.css"),
    /border-radius/,
  );
  for (const l of lessons) {
    assert.ok(l.caption);
    assert.doesNotMatch(
      JSON.stringify(l),
      /だよ|よう！|しよう。|クリックしよう|比べよう|みよう|作ろう|できた！/,
    );
  }
});
test("時間割と制作の順番", () => {
  assert.equal(
    lessons.reduce((a, s) => a + s.minutes, 10),
    180,
  );
  assert.equal(lessons[5].minutes, 30);
  assert.equal(lessons[6].kind, "wire");
  assert.equal(lessons.at(-1).kind, "chase");
});
