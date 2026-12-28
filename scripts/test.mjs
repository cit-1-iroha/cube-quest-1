import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { parseRoute } from "../src/state.js";
import { graphs, layout } from "../src/blueprints.js";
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
      lesson.coverAlt,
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
test("各章に専用の章扉イラストがある", () => {
  const covers = [];
  for (const { id, cover } of lessons) {
    assert.equal(cover, `./images/chapters/${id}.webp`);
    const data = readFileSync("public/" + cover);
    assert.equal(data.toString("ascii", 8, 12), "WEBP");
    assert.ok(!covers.some((other) => data.equals(other)), cover);
    covers.push(data);
  }
});
test("すべての手順と表だけの節に、説明付きの画面例がある", () => {
  const files = new Set(readdirSync("public/images/steps"));
  for (const section of lessons.flatMap((lesson) => lesson.sections)) {
    const steps = section.steps ?? [];
    assert.ok(steps.length || section.image, section.heading);
    for (const step of steps) assert.ok(step.text.trim());
    for (const shot of section.image ? [...steps, section] : steps) {
      assert.ok(shot.image && shot.legend.trim(), section.heading);
      const file = shot.image;
      assert.match(file, /^\.\/images\/(?:steps\/)?[\w-]+\.webp$/);
      const data = readFileSync("public/" + file);
      assert.equal(data.toString("ascii", 8, 12), "WEBP", file);
      assert.ok(shot.width > 0 && shot.height > 0, file);
      if (file.startsWith("./images/steps/"))
        assert.ok(files.delete(file.split("/").pop()), file);
    }
  }
  assert.deepEqual([...files], []);
});
test("第1章でワールドの当たり判定を作り、第2章から弾を扱う", () => {
  assert.equal(lessons[0].kind, "world");
  const world = JSON.stringify(lessons[0].sections);
  for (const term of [
    "Fab",
    "岩",
    "建物",
    "木",
    "緑の線",
    "Auto Convex Collision",
    "Use Complex Collision As Simple",
    "カプセル",
  ])
    assert.ok(world.includes(term), term);
  assert.equal(lessons[1].kind, "flight");
  assert.match(lessons[1].intro, /第1章/);
  assert.ok(lessons.every(({ kind }) => kind !== "cover"));
});
test("命中はダメージ通知で判定し、敵ごとの体力管理を行わない", () => {
  assert.doesNotMatch(JSON.stringify(lessons), /\bHP\b|三発|初期体力|耐久力/);
  assert.equal(lessons[2].kind, "hit");
  assert.equal(lessons[8].kind, "defeat");
  assert.match(lessons[8].check, /一発/);
});
test("本文の配線図は入出力の型が合い、実行線とデータ線の両端がつながる", () => {
  const names = lessons
    .flatMap((l) => l.sections.map((s) => s.graph))
    .filter(Boolean);
  assert.deepEqual(names, [
    "receive",
    "trial",
    "stop",
    "send",
    "defeat",
    "cast",
    "impact",
  ]);
  for (const name of names) {
    const { blocks, paths } = layout(graphs[name]);
    const pins = blocks.flatMap((b) => b.pins).filter((p) => p.wire);
    assert.equal(pins.length, paths.length * 2, name);
    for (const pin of pins) {
      assert.ok(
        pins.some(
          (other) =>
            other.side !== pin.side &&
            other.wire === pin.wire &&
            other.type === pin.type,
        ),
        name,
      );
    }
    if (name === "cast" || name === "impact") {
      assert.ok(blocks.some((b) => b.title === "Play Sound at Location"));
      assert.ok(paths.some((p) => p.type === "vector"));
    }
  }
});
test("章と節の直リンクと従来の終了画面は章番号を保つ", () => {
  for (const lesson of lessons) {
    const hash = "#mission-" + lesson.id;
    assert.equal(parseRoute(hash, lessons), lesson.id);
    lesson.sections.forEach((_, i) =>
      assert.equal(parseRoute(hash + "-part-" + (i + 1), lessons), lesson.id),
    );
  }
  assert.equal(parseRoute("#clear", lessons), lessons.length);
});
test("初回表示、章一覧、無効なURLではオープニングを表示する", () => {
  for (const hash of [
    "#top",
    "#missions",
    "",
    "#mission-99",
    "#mission-x",
    "#mission-0",
  ])
    assert.equal(parseRoute(hash, lessons), null);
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
  assert.match(JSON.stringify(lessons[1]), /Fab/);
  assert.doesNotMatch(
    JSON.stringify(lessons),
    /Sound Cue|サウンドキュー|ミッション|休憩|講師|minutes/i,
  );
  const audio = JSON.stringify(lessons[10]);
  assert.match(audio, /Sound Wave/);
  assert.match(audio, /Play Sound at Location/);
});
