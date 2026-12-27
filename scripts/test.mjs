import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { parseRoute } from "../src/state.js";
const read = (file) => readFileSync("src/" + file, "utf8");
const lessons = JSON.parse(read("lessons.json"));

test("各章の本文、図、確認方法と画面例がそろっている", () => {
  assert.equal(lessons.length, 12);
  const diagrams = read("MotionPlate.vue");
  lessons.forEach((lesson, index) => {
    assert.equal(lesson.id, index + 1);
    for (const value of [
      lesson.name,
      lesson.title,
      lesson.intro,
      lesson.check,
      lesson.help,
      lesson.caption,
    ])
      assert.ok(value.trim());
    assert.ok(
      diagrams.includes("." + lesson.kind) ||
        diagrams.includes("kind === '" + lesson.kind + "'"),
      lesson.kind,
    );
    assert.ok(lesson.sections.length >= 2);
    for (const section of lesson.sections) {
      assert.ok(section.heading && section.body);
      if (section.rows)
        assert.ok(
          section.rows.every((row) => row.length === 2 && row.every(Boolean)),
        );
    }
  });
});
test("すべての手順と表だけの節に、説明付きの画面例がある", () => {
  const files = new Set(readdirSync("src/assets/steps"));
  for (const section of lessons.flatMap((lesson) => lesson.sections)) {
    const steps = section.steps ?? [];
    assert.ok(steps.length || section.image, section.heading);
    for (const step of steps) assert.ok(step.text.trim());
    for (const shot of section.image ? [...steps, section] : steps) {
      assert.ok(shot.image && shot.legend.trim(), section.heading);
      const file = shot.image + ".webp";
      const data = readFileSync("src/assets/" + file);
      assert.equal(data.toString("ascii", 8, 12), "WEBP", file);
      assert.ok(shot.width > 0 && shot.height > 0, file);
      if (file.startsWith("steps/"))
        assert.ok(files.delete(file.slice(6)), file);
      else assert.ok(read("images.js").includes(file), file);
    }
  }
  assert.deepEqual([...files], []);
});
test("章と節の直リンク、従来の終了画面、無効なURL", () => {
  for (const lesson of lessons) {
    const hash = "#mission-" + lesson.id;
    assert.equal(parseRoute(hash, lessons), lesson.id);
    lesson.sections.forEach((_, i) =>
      assert.equal(parseRoute(hash + "-part-" + (i + 1), lessons), lesson.id),
    );
  }
  for (const hash of [
    "#top",
    "#missions",
    "",
    "#mission-99",
    "#mission-x",
    "#mission-0",
  ])
    assert.equal(parseRoute(hash, lessons), 1);
  assert.equal(parseRoute("#clear", lessons), lessons.length);
});
test("進捗を保存せず、図は操作不要のCSSアニメーションで表示", () => {
  assert.doesNotMatch(
    read("state.js") + read("App.vue"),
    /localStorage|sessionStorage/,
  );
  assert.doesNotMatch(
    read("MotionPlate.vue"),
    /<button|@click|@pointer|<canvas/,
  );
  assert.doesNotMatch(
    read("MotionPlate.vue") + read("style.css"),
    /border-radius/,
  );
});
test("素材の準備後、発射と被弾に直接音を割り当てる", () => {
  assert.match(JSON.stringify(lessons[0]), /Fab/);
  assert.doesNotMatch(
    JSON.stringify(lessons),
    /Sound Cue|サウンドキュー|ミッション|休憩|講師|minutes/i,
  );
  const audio = JSON.stringify(lessons[10]);
  assert.match(audio, /Sound Wave/);
  assert.match(audio, /Play Sound at Location/);
});
