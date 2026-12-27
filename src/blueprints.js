// Each row holds an input and/or an output. Matching wire names join two pins.
const pin = (label, type, wire) => ({ label, type, wire });
const exec = (wire, label = "") => pin(label, "exec", wire);
const actor = (label, wire) => pin(label, "object", wire);
const value = (label) => pin(label, "number");
const node = (title, x, y, width, rows, kind = "action") => ({
  title,
  x,
  y,
  width,
  rows,
  kind,
});
const event = (title, rows) => node(title, 20, 20, 184, rows, "event");
const receive = event("Event AnyDamage", [
  [null, exec("hit")],
  [null, value("Damage")],
]);
const destroy = (x, y, wire) =>
  node("Destroy Actor", x, y, 150, [
    [exec(wire), exec()],
    [actor("Target   Self")],
  ]);
const self = (x, y, wire) =>
  node("Self", x, y, 130, [[null, actor("Self", wire)]], "pure");
const play = (x, wire, fire) =>
  node("Play Sound at Location", x, 20, 224, [
    [exec(wire), exec(fire ? undefined : "remove")],
    [actor(fire ? "Sound   発射用の音" : "Sound   命中用の音")],
    [pin("Location", "vector", "position")],
    ...(fire ? [[value("Volume Multiplier   0.6")]] : []),
  ]);
const location = (x, y, fire) =>
  node(
    fire ? "Get World Location" : "Get Actor Location",
    x,
    y,
    185,
    [
      [fire ? actor("Target", "muzzle") : actor("Target   Self")],
      [null, pin("Return Value", "vector", "position")],
    ],
    "pure",
  );
const valid = (x, y, connected) =>
  node(
    "Is Valid",
    x,
    y,
    162,
    [
      [
        exec(connected ? "start" : undefined),
        exec(connected === "stop" ? undefined : "ok", "Is Valid"),
      ],
      [actor("Input Object", connected ? "object" : undefined)],
      [
        null,
        exec(connected === "stop" ? "invalid" : undefined, "Is Not Valid"),
      ],
    ],
    "branch",
  );

export const graphs = {
  receive: {
    owner: "BP_Target",
    caption:
      "白い実行線を一本つなぎます。通知が届くたびに、In String に入力した文字が表示されます。",
    nodes: [
      receive,
      node("Print String", 294, 20, 184, [
        [exec("hit"), exec()],
        [pin("In String   命中", "string")],
      ]),
    ],
  },
  trial: {
    owner: "BP_Target",
    caption:
      "青い線で通知の送り先に箱自身を指定します。テスト後は Apply Damage と Self を削除し、Event AnyDamage から Print String への配線を残します。",
    nodes: [
      event("Event BeginPlay", [[null, exec("test")]]),
      self(74, 114, "box"),
      node("Apply Damage", 298, 20, 184, [
        [exec("test"), exec()],
        [actor("Damaged Actor", "box")],
        [value("Base Damage   1.0")],
      ]),
    ],
  },
  stop: {
    owner: "BP_Ember",
    caption:
      "Hit Actor を Is Valid で確認します。相手が見つからなければ、Is Not Valid から弾を消します。相手が見つかったときの処理は次の図に続きます。",
    nodes: [
      event("On Projectile Stop", [
        [null, exec("start")],
        [null, pin("Hit Result", "hit", "result")],
      ]),
      node(
        "Break Hit Result",
        260,
        140,
        172,
        [[pin("Hit", "hit", "result")], [null, actor("Hit Actor", "object")]],
        "pure",
      ),
      valid(492, 20, "stop"),
      destroy(706, 70, "invalid"),
    ],
  },
  send: {
    owner: "BP_Ember",
    caption:
      "前の図で Is Valid につないだ Hit Actor を、Damaged Actor にもつなぎます。通知を送った後、右端の Destroy Actor で弾を消します。",
    nodes: [
      valid(20, 20, false),
      node(
        "Break Hit Result",
        20,
        155,
        186,
        [[null, actor("Hit Actor", "target")]],
        "pure",
      ),
      node(
        "Get Instigator Controller",
        20,
        244,
        208,
        [[null, actor("Return Value", "instigator")]],
        "pure",
      ),
      self(98, 333, "cause"),
      node("Apply Damage", 322, 20, 181, [
        [exec("ok"), exec("done")],
        [actor("Damaged Actor", "target")],
        [value("Base Damage   1.0")],
        [actor("Event Instigator", "instigator")],
        [actor("Damage Causer", "cause")],
      ]),
      destroy(568, 20, "done"),
    ],
  },
  defeat: {
    owner: "BP_Chaser",
    caption:
      "敵側の配線です。通知が届いたら、Target に指定した敵自身を消します。",
    nodes: [receive, destroy(302, 20, "hit")],
  },
  cast: {
    owner: "BP_ThirdPersonCharacter",
    caption:
      "弾の生成に成功したときだけ発射音を鳴らします。黄色い線で発射口の座標を渡します。Is Not Valid 側には「生成失敗」の表示を残します。",
    nodes: [
      node("Spawn Actor BP_Ember", 20, 20, 195, [
        [null, exec("start")],
        [null, actor("Return Value", "object")],
      ]),
      valid(276, 20, "spawn"),
      play(511, "ok", true),
      node("Muzzle", 50, 178, 165, [[null, actor("Muzzle", "muzzle")]], "pure"),
      location(260, 178, true),
    ],
  },
  impact: {
    owner: "BP_Chaser",
    caption:
      "命中用の Sound Wave を Sound 欄で選びます。敵の位置で再生を始めてから、右端のノードで敵を消します。",
    nodes: [
      receive,
      location(20, 145, false),
      play(282, "hit", false),
      destroy(568, 20, "remove"),
    ],
  },
};

export function layout({ nodes }) {
  const wires = new Map();
  const blocks = nodes.map(({ rows, ...block }) => {
    const pins = [];
    rows.forEach((row, i) =>
      row.forEach((p, side) => {
        if (!p) return;
        const x = side ? block.width - 14 : 14,
          y = 50 + i * 25;
        pins.push({ ...p, x, y, side });
        if (!p.wire) return;
        if (!wires.has(p.wire)) wires.set(p.wire, { type: p.type });
        wires.get(p.wire)[side ? "from" : "to"] = {
          x: block.x + x,
          y: block.y + y,
        };
      }),
    );
    return { ...block, pins, height: 42 + rows.length * 25 };
  });
  const paths = [];
  for (const { type, from, to } of wires.values()) {
    const mid = (from.x + to.x) / 2;
    paths.push({
      type,
      d: `M ${from.x} ${from.y} C ${mid} ${from.y} ${mid} ${to.y} ${to.x} ${to.y}`,
    });
  }
  const width = Math.max(...blocks.map((b) => b.x + b.width)) + 20;
  const height = Math.max(...blocks.map((b) => b.y + b.height)) + 20;
  return { blocks, paths, width, height };
}
