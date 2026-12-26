<script setup>
defineProps({ item: Object });
</script>
<template>
  <div class="plate" :class="item.kind" aria-hidden="true">
    <div class="scene">
      <template v-if="item.kind === 'wire'">
        <div class="signal"></div>
        <div class="block input"><b>Right Mouse Button</b>Pressed ▸</div>
        <div class="block print">
          <b>Print String</b>▸　In String　<strong>発射</strong>
        </div>
        <div class="output">発射</div>
      </template>
      <template v-else-if="item.kind === 'map' || item.kind === 'chase'">
        <div class="walkable"></div>
        <div class="island"></div>
        <template v-if="item.kind === 'map'">
          <div class="sight"></div>
          <span class="shooter"></span><span class="targetPoint"></span>
          <label>射撃位置</label><label>仮の標的</label>
        </template>
        <template v-else>
          <div class="route"></div>
          <span class="walker"></span><span class="goal"></span>
          <label>敵</label><label>プレイヤー</label>
        </template></template
      >
      <template
        v-else-if="['ball', 'life', 'target', 'fire'].includes(item.kind)"
      >
        <div
          v-for="i in item.kind === 'fire' ? 1 : 2"
          :key="i"
          class="lane"
          :class="'lane' + i"
        >
          <label>{{
            {
              ball: ["1,500 cm/s", "750 cm/s"],
              life: ["壁に衝突", "衝突なし"],
              target: ["敵", "壁"],
              fire: ["炎の軌跡と衝突範囲"],
            }[item.kind][i - 1]
          }}</label>
          <i class="rail"></i>
          <i
            v-if="item.kind === 'target' || (item.kind === 'life' && i === 1)"
            class="obstacle"
          ></i>
          <div class="bullet">
            <i v-if="['fire', 'target'].includes(item.kind)" class="tail"></i
            ><i class="orb"></i>
          </div>
          <i
            v-if="item.kind === 'target' || (item.kind === 'life' && i === 1)"
            class="burst"
          ></i>
          <b v-if="item.kind === 'life'">2.0 s</b>
        </div>
      </template>
      <template v-else-if="item.kind === 'collision'">
        <div class="sample" v-for="i in 2" :key="i">
          <label>{{ i === 1 ? "箱の判定" : "岩に沿う判定" }}</label>
          <div class="stone"></div>
          <i class="hull"></i><i class="probe"></i>
        </div>
      </template>
      <template v-else-if="['transform', 'rock'].includes(item.kind)">
        <div class="floor"></div>
        <template v-if="item.kind === 'rock'">
          <div class="stone source"></div>
          <div
            class="stone copy"
            v-for="n in 3"
            :key="n"
            :class="'copy' + n"
          ></div>
          <label>Static Mesh</label><label>マップ上の配置</label></template
        >
        <template v-else>
          <div class="stone moving"></div>
          <div class="axis"></div>
          <div class="modes">
            <span>W　移動</span><span>E　回転</span><span>R　拡縮</span>
          </div>
        </template>
      </template>
      <template v-else>
        <div class="floor"></div>
        <div class="arc">
          <i
            v-for="n in 17"
            :key="n"
            :style="{
              left: (n - 1) * 6.25 + '%',
              bottom: (1 - ((n - 9) / 8) ** 2) * 100 + '%',
            }"
          ></i
          ><i class="jumper"></i>
        </div>
        <div v-if="item.kind === 'jump'" class="arc vertical">
          <i class="jumper"></i>
        </div>
        <div class="modes">
          <span>{{ item.kind === "jump" ? "静止" : "入力" }}</span><span>{{
            item.kind === "jump" ? "助走あり" : "重力"
          }}</span
          ><span>着地</span>
        </div>
      </template>
    </div>
  </div>
</template>
<style scoped>
.plate {
  container-type: inline-size;
  overflow: hidden;
  background-color: #e7f2ff;
  background-image:
    linear-gradient(#508bcc17 1px, transparent 1px),
    linear-gradient(90deg, #508bcc17 1px, transparent 1px);
  background-size: 24px 24px;
  color: #194779;
}
.scene {
  position: relative;
  aspect-ratio: 16/9;
  font:
    600 3.25cqw/1.4 "Segoe UI",
    Meiryo,
    sans-serif;
}
.scene * {
  position: absolute;
}
.scene label {
  white-space: nowrap;
  background: #fff;
  padding: 0.6cqw 2cqw;
  top: 9%;
  left: 6%;
}
.scene label + label {
  left: auto;
  right: 6%;
}
.floor {
  inset: auto 0 0;
  height: 17%;
  background: linear-gradient(#79daca 0 9%, #bde6e5 9% 13%, #d3e9ed 13%);
}
.jumper,
.probe,
.walker,
.goal {
  width: 6cqw;
  height: 6cqw;
  background: linear-gradient(135deg, #ffad48, #fb6424);
  box-shadow: inset -1cqw -1cqw #c6471c44;
}
.arc {
  left: 14%;
  bottom: 17%;
  width: 70%;
  height: 43%;
  border-bottom: 1px solid #357aae;
}
.arc i:not(.jumper) {
  background: #407fc3;
  width: 0.8cqw;
  height: 0.8cqw;
  translate: 2.6cqw -2.6cqw;
}
.jumper {
  left: 0;
  bottom: 0;
  animation:
    arcX 4s linear infinite,
    arcY 4s infinite;
}
.vertical {
  width: 0;
}
.vertical .jumper {
  background: #3069d4;
  animation-name: arcY;
}
@keyframes arcX {
  0%,
  10% {
    left: 0;
  }
  80%,
  100% {
    left: 100%;
  }
}
@keyframes arcY {
  0%,
  10% {
    bottom: 0;
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.67, 1);
  }
  45% {
    bottom: 100%;
    animation-timing-function: cubic-bezier(0.33, 0, 0.67, 0.34);
  }
  80%,
  100% {
    bottom: 0;
  }
}
.modes {
  inset: 10% 7% auto;
  display: flex;
  justify-content: space-between;
  gap: 3%;
}
.modes span {
  position: static;
  flex: 1;
  text-align: center;
  background: white;
  padding: 1cqw 0;
  animation: phase 4s linear infinite;
}
.modes span:nth-child(2) {
  animation-delay: -2.66s;
}
.modes span:nth-child(3) {
  animation-delay: -1.33s;
}
@keyframes phase {
  0%,
  31% {
    color: white;
    background: #215ed5;
  }
  34%,
  98% {
    background: white;
    color: #214479;
  }
}
.stone,
.hull {
  --shape: polygon(0 100%, 6% 55%, 38% 55%, 55% 5%, 86% 0, 100% 100%);
  clip-path: var(--shape);
  width: 35%;
  height: 36%;
  bottom: 17%;
  left: 34%;
}
.stone {
  background: conic-gradient(
    from 75deg at 38% 55%,
    #819abc 0 13%,
    #5579a1 13% 20%,
    #345c8a 20% 42%,
    #6894b2 42% 53%,
    #96b9d1 53% 78%,
    #668caa 78%
  );
  box-shadow: inset 0 -1cqw #245e87;
}
.source {
  left: 5%;
  width: 23%;
  height: 28%;
  bottom: 37%;
  background: #3478e1;
}
.copy {
  bottom: 17%;
  width: 20%;
}
.copy1 {
  left: 31%;
  height: 20%;
}
.copy2 {
  left: 52%;
  height: 32%;
}
.copy3 {
  left: 74%;
  height: 43%;
}
.copy {
  animation: place 5s both infinite;
}
.copy2 {
  animation-delay: 0.45s;
}
.copy3 {
  animation-delay: 0.9s;
}
@keyframes place {
  0%,
  8% {
    opacity: 0.15;
    translate: 0 -7cqw;
  }
  28%,
  75% {
    opacity: 1;
    translate: 0;
  }
  95%,
  100% {
    opacity: 0.15;
    translate: 0 -7cqw;
  }
}
.moving {
  transform-origin: 50% 100%;
  animation: edit 6s infinite;
}
.axis {
  height: 1px;
  width: 82%;
  background: #ea7134;
  bottom: 17%;
  left: 9%;
}
.transform .modes span {
  animation-duration: 6s;
}
.transform .modes span:nth-child(2) {
  animation-delay: -4s;
}
.transform .modes span:nth-child(3) {
  animation-delay: -2s;
}
@keyframes edit {
  0%,
  100% {
    transform: translateX(-55%);
  }
  28%,
  34% {
    transform: translateX(30%);
  }
  60%,
  67% {
    transform: translateX(30%) rotateY(180deg);
  }
  86% {
    transform: translateX(30%) rotateY(180deg) scale(1.45);
  }
}
.sample {
  width: 50%;
  height: 100%;
  background: linear-gradient(transparent 83%, #b7dedb 83%);
  border-right: 1px solid #bfd6e6;
}
.sample + .sample {
  right: 0;
  border: 0;
}
.sample label {
  left: 50%;
  transform: translateX(-50%);
}
.sample .stone,
.sample .hull {
  left: 10%;
  width: 80%;
  height: 40%;
}
.hull {
  background: #147bff22;
  clip-path: none;
  border: 1px dashed #064cbf;
  box-shadow: inset 0 2px #166bff;
}
.sample + .sample .hull {
  clip-path: polygon(
    0 100%,
    6% 55%,
    38% 55%,
    55% 5%,
    86% 0,
    100% 100%,
    98.8% 100%,
    85% 2.6%,
    56% 7.6%,
    39% 57.6%,
    7.2% 57.6%,
    1.3% 100%
  );
  border: none;
  box-shadow: none;
  background: #1465eb;
}
.probe {
  left: 22%;
  bottom: 57%;
  animation: drop 3s infinite;
  --top: 57%;
}
.sample + .sample .probe {
  bottom: 35%;
  --top: 35%;
}
@keyframes drop {
  0%,
  9% {
    bottom: 66%;
    animation-timing-function: ease-in;
  }
  42%,
  85% {
    bottom: var(--top);
  }
}
.block {
  top: 40%;
  background: #2d4d75;
  color: white;
  width: 36%;
  padding: 0 2cqw 2.5cqw;
  line-height: 1.6;
  font-size: 3cqw;
}
.block b {
  position: static;
  display: block;
  background: #1764d5;
  margin: 0 -2cqw 2cqw;
  padding: 1.1cqw 2cqw;
  text-align: left;
}
.block strong {
  position: static;
  color: #93ffe2;
}
.input {
  left: 5%;
  text-align: right;
}
.input b {
  background: #c0484e;
}
.print {
  right: 5%;
}
.signal {
  width: 18%;
  height: 0.7cqw;
  left: 41%;
  top: 60%;
  background: #91abcc;
}
.signal:before {
  content: "";
  position: absolute;
  inset: -0.6cqw auto auto 0;
  width: 4cqw;
  height: 1.8cqw;
  background: white;
  box-shadow: 0 0 2cqw #4489ff;
  animation: travel 3.5s linear infinite;
}
@keyframes travel {
  0%,
  20% {
    left: 0;
    opacity: 0;
  }
  21% {
    opacity: 1;
  }
  47% {
    left: 85%;
    opacity: 1;
  }
  48%,
  100% {
    left: 85%;
    opacity: 0;
  }
}
.output {
  top: 10%;
  right: 17%;
  color: #086b61;
  font-size: 5cqw;
  animation: print 3.5s infinite;
}
@keyframes print {
  0%,
  46%,
  95%,
  100% {
    opacity: 0;
  }
  50%,
  79% {
    opacity: 1;
  }
}
.lane {
  height: 50%;
  width: 100%;
  top: 0;
}
.lane2 {
  top: 50%;
  border-top: 1px solid #a9cbe6;
}
.lane label {
  top: 13%;
}
.rail {
  left: 8%;
  right: 8%;
  top: 68%;
  border-top: 1px dashed #5e8dbc;
}
.bullet {
  top: 68%;
  left: 8%;
  width: 5cqw;
  height: 5cqw;
  transform: translateY(-50%);
  --end: 87%;
  animation: shoot 4s linear infinite;
}
.ball .lane2 .bullet {
  --end: 47.5%;
}
.orb {
  inset: 0;
  clip-path: circle(50%);
  background: radial-gradient(
    circle at 30% 25%,
    #fff8b8 0,
    #ff9621 34%,
    #f75016 85%
  );
}
@keyframes shoot {
  0%,
  9% {
    left: 8%;
    opacity: 1;
  }
  74%,
  84% {
    left: var(--end);
    opacity: 1;
  }
  88%,
  100% {
    left: var(--end);
    opacity: 0;
  }
}
.life .bullet {
  animation: expiry 3.2s linear infinite;
}
@keyframes expiry {
  0%,
  6.25% {
    left: 8%;
    opacity: 1;
  }
  68.75% {
    left: 87%;
    opacity: 1;
  }
  69%,
  100% {
    left: 87%;
    opacity: 0;
  }
}
.life .lane1 .bullet {
  animation-name: stopped;
}
@keyframes stopped {
  0%,
  6.25% {
    left: 8%;
    opacity: 1;
  }
  37.5%,
  68.75% {
    left: 47.5%;
    opacity: 1;
  }
  69%,
  100% {
    left: 47.5%;
    opacity: 0;
  }
}
.lane b {
  top: 15%;
  right: 6%;
  color: #2162b6;
}
.obstacle {
  top: 39%;
  left: 82%;
  height: 56%;
  width: 11%;
  background: repeating-linear-gradient(
    135deg,
    #789abb 0 1.5cqw,
    #53779c 1.5cqw 3cqw
  );
}
.life .obstacle {
  left: 52.5%;
  width: 6%;
}
.target .lane1 .obstacle {
  height: 11cqw;
  top: 48%;
  background: linear-gradient(135deg, #fff 72%, #c2dbfc 72%);
  box-shadow: 0 0 0 1px #5085cc;
  animation: vanish 4s linear infinite;
}
@keyframes vanish {
  0%,
  59% {
    opacity: 1;
    scale: 1;
  }
  64%,
  98% {
    opacity: 0;
    scale: 0.7;
  }
  100% {
    opacity: 1;
  }
}
.target .bullet {
  animation-name: hit;
}
@keyframes hit {
  0%,
  10% {
    left: 8%;
    opacity: 1;
  }
  60% {
    left: 77%;
    opacity: 1;
  }
  61%,
  100% {
    left: 77%;
    opacity: 0;
  }
}
.burst {
  left: 82%;
  top: 68%;
  width: 20cqw;
  height: 20cqw;
  background: #ff9c1a;
  translate: -50% -50%;
  clip-path: polygon(
    0 50%,
    37% 42%,
    18% 8%,
    48% 33%,
    66% 0,
    64% 38%,
    100% 16%,
    72% 54%,
    98% 78%,
    59% 66%,
    46% 100%,
    40% 69%
  );
  animation: burst 4s infinite;
  opacity: 0;
}
@keyframes burst {
  0%,
  59% {
    opacity: 0;
    scale: 0.25;
  }
  61% {
    opacity: 1;
    scale: 1;
  }
  71%,
  100% {
    opacity: 0;
    scale: 1.2;
  }
}
.life .burst {
  left: 52.5%;
  animation: burst 3.2s -0.72s infinite;
}
.tail {
  right: 35%;
  width: 320%;
  height: 145%;
  top: -22%;
  clip-path: polygon(
    0 30%,
    47% 39%,
    26% 0,
    90% 27%,
    100% 50%,
    88% 80%,
    37% 100%,
    56% 66%,
    15% 74%,
    30% 53%
  );
  background: linear-gradient(90deg, #ff534400, #ff5018 50%, #ffb920);
  transform-origin: right;
  animation: flame 0.36s ease-in-out infinite alternate;
}
@keyframes flame {
  to {
    scale: 0.76 1.18;
  }
}
.fire .lane {
  height: 100%;
}
.fire .bullet {
  top: 57%;
  width: 13%;
  height: 13cqw;
  --end: 83%;
}
.fire .rail {
  top: 57%;
}
.fire .bullet:after {
  content: "";
  position: absolute;
  inset: -1cqw;
  background: radial-gradient(
    circle closest-side,
    transparent 92%,
    #1460dd 94% 98%,
    transparent 100%
  );
}
.walkable {
  inset: 10% 4%;
  background: #8fdfbf99;
  clip-path: polygon(
    0 30%,
    10% 30%,
    20% 0,
    80% 0,
    90% 30%,
    100% 30%,
    100% 70%,
    90% 70%,
    80% 100%,
    20% 100%,
    10% 70%,
    0 70%
  );
}
.island {
  left: 33%;
  width: 33%;
  height: 40%;
  top: 30%;
  background: linear-gradient(
    130deg,
    #9bb7cc 30%,
    #6d8fab 30% 75%,
    #536d94 75%
  );
  clip-path: polygon(0 10%, 80% 0, 100% 46%, 90% 95%, 30% 100%, 5% 78%);
}
.route {
  left: 12%;
  top: 17%;
  height: 33%;
  width: 76%;
  background: #286bdf;
  clip-path: polygon(
    0 98%,
    22% 0,
    78% 0,
    100% 98%,
    99% 100%,
    77% 5%,
    23% 5%,
    1% 100%
  );
}

.walker,
.goal {
  top: 50%;
  left: 12%;
  translate: -50% -50%;
  animation: walk 5s linear infinite;
  background: #2163db;
  box-shadow: 0 0 0 0.45cqw white;
}
.goal {
  left: 88%;
  background: #087955;
  animation: none;
}

@keyframes walk {
  0%,
  6% {
    left: 12%;
    top: 50%;
  }
  28% {
    left: 29%;
    top: 18%;
  }
  68% {
    left: 71%;
    top: 18%;
  }
  90%,
  100% {
    left: 88%;
    top: 50%;
  }
}

.map .island {
  top: 41%;
  height: 24%;
}
.shooter,
.targetPoint {
  width: 5cqw;
  height: 5cqw;
  translate: -50% -50%;
  top: 50%;
  left: 14%;
  background: #155bda;
}
.targetPoint {
  left: 86%;
  background: white;
  border: 1px solid #244368;
}
.shooter {
  animation: strafe 5s ease-in-out -2.5s infinite;
}
.sight {
  left: 14%;
  top: 18%;
  width: 74.2%;
  height: 0.7cqw;
  transform-origin: left;
  rotate: 14deg;
  background: #d34c00;
  animation: aim 5s -2.5s infinite;
}
.map .scene label {
  top: 73%;
}
@keyframes strafe {
  0%,
  15%,
  95%,
  100% {
    top: 50%;
  }
  45%,
  65% {
    top: 18%;
  }
}
@keyframes aim {
  0%,
  44%,
  66%,
  100% {
    opacity: 0;
  }
  45%,
  65% {
    opacity: 1;
  }
}
.scene > .walker ~ label {
  top: 63%;
}
.jump .modes span {
  animation: none;
}
.jump .modes span:first-child {
  color: #215ed5;
}
.jump .modes span:nth-child(2) {
  color: #b54200;
}
.scene .lane label {
  background: none;
}
</style>
