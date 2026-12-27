<script setup>
defineProps({ kind: String });
</script>
<template>
  <div class="diagram" :class="kind" aria-hidden="true">
    <template v-if="kind === 'world'">
      <div class="floor"></div>
      <div class="rock">岩</div>
      <div class="tree"></div>
      <b class="trunk">木の幹</b>
      <div class="house"><b>建物</b></div>
      <b class="door">入口</b>
      <div class="pawn"></div>
    </template>
    <template v-else-if="kind === 'chase'">
      <div class="floor"></div>
      <div class="rock">岩</div>
      <div class="pawn"></div>
      <div class="box"></div>
      <span>敵</span><span>プレイヤー</span>
    </template>
    <template v-else-if="kind === 'range'">
      <div class="lane"><span>毎秒 10 m</span><b>20 m</b><i></i></div>
      <div class="lane slow"><span>毎秒 5 m</span><b>10 m</b><i></i></div>
      <div class="mark">15 m</div>
    </template>
    <template v-else>
      <span>{{ kind === "sound" ? "発射音" : "発射口" }}</span>
      <span>{{
        kind === "sound" ? "命中音" : kind === "defeat" ? "敵" : "標的"
      }}</span>
      <div class="path"></div>
      <div class="pawn"></div>
      <div class="box"></div>
      <i class="shot"></i>
      <b v-if="kind === 'hit'" class="notice">命中</b>
      <template v-if="kind === 'sound'">
        <div class="wave"></div>
        <div class="wave impact"></div>
      </template>
    </template>
  </div>
</template>
<style scoped>
.diagram {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  aspect-ratio: 3.9;
  background-color: #f1f7ff;
  background-image:
    linear-gradient(#124e9810 1px, transparent 1px),
    linear-gradient(90deg, #124e9810 1px, transparent 1px);
  background-size: 20px 20px;
  color: #21548b;
}
.diagram * {
  position: absolute;
}
span,
b,
.mark,
.rock {
  font-weight: 600;
  font-size: clamp(11px, 2.35cqw, 16px);
  line-height: 1.4;
  white-space: nowrap;
}
span {
  bottom: 9%;
  left: 11%;
  translate: -50% 0;
}
span + span {
  left: 89%;
}
.pawn,
.box,
.wave {
  top: 45%;
  left: 11%;
  translate: -50% -50%;
  width: 6cqw;
  aspect-ratio: 1;
}
.pawn {
  background: #1165d9;
  clip-path: polygon(0 0, 100% 50%, 0 100%, 20% 50%);
}
.flight .pawn {
  animation: turn 4s -1.6s infinite;
}
@keyframes turn {
  0%,
  22%,
  100% {
    rotate: 0deg;
  }
  45%,
  80% {
    rotate: 150deg;
  }
}
.box {
  left: 89%;
  background: white;
  border: 2px solid #51769a;
  box-shadow: 0.7cqw 0.7cqw #afc6dc;
}
.path,
.lane {
  width: 78%;
  left: 11%;
  top: 45%;
  border-top: 2px dashed #99badb;
}
i {
  width: 3.6cqw;
  aspect-ratio: 1;
  translate: -50% -50%;
  background: radial-gradient(
    circle closest-side,
    #fff8b0,
    #ffb328 53%,
    #ff6613 92%,
    transparent 100%
  );
  filter: drop-shadow(0 0 0.45cqw #ff9248);
}
i::before {
  content: "";
  position: absolute;
  inset: 10% 55% 10% -170%;
  background: linear-gradient(90deg, transparent, #ff6b00, #ffcc45);
  clip-path: polygon(0 45%, 100% 0, 100% 100%);
}
.shot {
  top: 45%;
  animation: fly 4s linear -1.6s infinite;
}
@keyframes fly {
  0%,
  9% {
    left: 14%;
    opacity: 0;
  }
  10% {
    left: 14%;
    opacity: 1;
  }
  70% {
    left: 84%;
    opacity: 1;
  }
  71%,
  100% {
    left: 84%;
    opacity: 0;
  }
}
.wave {
  width: 10cqw;
  background: repeating-radial-gradient(
    circle closest-side,
    transparent 0 20%,
    #1165d9 21% 25%
  );
  animation: echo 4s -1.6s infinite;
}
.impact {
  left: 89%;
  animation-delay: -3.2s;
}
@keyframes echo {
  0%,
  9% {
    opacity: 0;
    scale: 0.4;
  }
  10% {
    opacity: 1;
  }
  30%,
  100% {
    opacity: 0;
    scale: 1.7;
  }
}
.notice {
  top: 4%;
  left: 89%;
  translate: -50%;
  color: #047459;
  animation: notice 4s step-end -1.6s infinite;
}
@keyframes notice {
  0% {
    opacity: 0;
  }
  70% {
    opacity: 1;
  }
}
.defeat .box {
  clip-path: circle(50%);
  background: #6388ac;
  box-shadow: none;
  animation: vanish 4s step-end -1.6s infinite;
}
@keyframes vanish {
  0% {
    opacity: 1;
  }
  70% {
    opacity: 0;
  }
}
.lane {
  top: 38%;
}
.lane span,
.lane b {
  bottom: 1.8cqw;
  left: 0;
  translate: none;
}
.lane b {
  left: 100%;
  translate: -50%;
}
.lane i {
  animation: travel 3s linear -2.3s infinite;
}
.slow {
  top: 85%;
  width: 39%;
}
.mark {
  top: 6%;
  height: 88%;
  left: 69.5%;
  border-left: 1px solid #7196bd;
  padding-left: 1cqw;
}
@keyframes travel {
  0%,
  10% {
    left: 0;
  }
  77%,
  100% {
    left: 100%;
  }
}
.world,
.chase {
  aspect-ratio: 2.8;
}
.floor {
  inset: 6% 4%;
  background: #b3e9d989;
}
.rock {
  inset: 40% 40% 32%;
  display: grid;
  place-items: center;
  color: white;
  background: #58748f;
  clip-path: polygon(10% 0, 80% 0, 100% 35%, 90% 100%, 5% 91%, 0 25%);
}
.world {
  --edge: #008449;
}
.world .rock {
  inset: 31% 61% 31% 22%;
  background: var(--edge);
}
.world .rock::before {
  content: "";
  position: absolute;
  inset: 2px;
  z-index: -1;
  clip-path: inherit;
  background: #58748f;
}
.tree {
  left: 56%;
  top: 73%;
  translate: -50% -50%;
  width: 17cqw;
  aspect-ratio: 1;
  background: radial-gradient(
    circle closest-side,
    #996139 30%,
    var(--edge) 31% 38%,
    #85ca8959 39% 99%,
    transparent
  );
}
.trunk {
  left: 56%;
  top: 26%;
  translate: -50%;
}
.house {
  inset: 11% 6% 11% 73%;
  background: #fff5da;
  border: 2px solid var(--edge);
  border-left: none;
  box-shadow:
    inset -1.4cqw 0 #deb17a,
    inset 0 1.4cqw #deb17a,
    inset 0 -1.4cqw #deb17a;
}
.house::before,
.house::after {
  content: "";
  position: absolute;
  left: 0;
  width: 1.4cqw;
  height: 32%;
  border-left: 2px solid var(--edge);
  background: #deb17a;
}
.house::after {
  bottom: 0;
}
.house b {
  top: 10%;
  left: 50%;
  translate: -50%;
}
.door {
  right: 28%;
  top: 24%;
}
.world .pawn {
  animation: explore 8s linear -1.6s infinite;
}
@keyframes explore {
  0% {
    left: 9%;
    top: 50%;
  }
  10%,
  20% {
    left: 19.3%;
    top: 50%;
    rotate: 0deg;
  }
  23% {
    left: 18%;
    top: 50%;
    rotate: 90deg;
  }
  34% {
    left: 18%;
    top: 83%;
    rotate: 90deg;
  }
  37% {
    left: 18%;
    top: 83%;
    rotate: 0deg;
  }
  56% {
    left: 42%;
    top: 83%;
    rotate: 0deg;
  }
  58% {
    left: 43%;
    top: 81%;
    rotate: -70deg;
  }
  68% {
    left: 47%;
    top: 52%;
    rotate: -70deg;
  }
  71% {
    left: 49%;
    top: 50%;
    rotate: 0deg;
  }
  96%,
  100% {
    left: 85%;
    top: 50%;
    rotate: 0deg;
  }
}
.chase .pawn {
  animation: walk 5s linear infinite;
}
@keyframes walk {
  0%,
  8% {
    left: 11%;
    top: 45%;
    rotate: -25deg;
  }
  30% {
    left: 34%;
    top: 20%;
    rotate: 0deg;
  }
  62% {
    left: 66%;
    top: 20%;
    rotate: 0deg;
  }
  86%,
  100% {
    left: 82%;
    top: 45%;
    rotate: 30deg;
  }
}
@media (max-width: 600px) {
  .diagram:not(.world, .chase) {
    aspect-ratio: 3;
  }
}
</style>
