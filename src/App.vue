<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import {
  Box,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Check,
  BookOpen,
  Pause,
  Play,
  X,
  Grid2X2,
  ChevronDown,
  Trophy,
  Gamepad2,
  Crosshair,
  Maximize2,
  Minimize2,
  HelpCircle,
  Flag,
  Keyboard,
  ChevronsRight,
} from "@lucide/vue";
import { animate, stagger } from "animejs";
import { gsap } from "gsap";
import confetti from "canvas-confetti";
import lessons from "./lessons.json";
import { images } from "./images";
import { parseRoute, number } from "./state";
import MotionPlate from "./MotionPlate.vue";
const page = ref(parseRoute(location.hash, lessons));
const current = computed(() => lessons.find((s) => s.id === page.value));
const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const motion = ref(!noMotion.matches);
const feedback = ref("");
const full = ref(Boolean(document.fullscreenElement)),
  canFull = !!document.fullscreenEnabled;
const guide = ref(),
  zoom = ref();
const hero = ref(),
  wrap = ref();
let entry = [],
  loop,
  transition,
  navCount = 0;
function setFull() {
  full.value = !!document.fullscreenElement;
}
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    feedback.value = "全画面に切り替えられませんでした。";
  }
}
function celebrate() {
  if (!motion.value) return;
  confetti({
    particleCount: 75,
    origin: { x: 0.5, y: 0.63 },
    spread: 90,
    colors: ["#ffe533", "#19e0bf", "#1064ff", "#ff5f32", "#f7f9ff"],
    ticks: 115,
    disableForReducedMotion: true,
  });
}
function updateMotion() {
  entry.forEach((a) => a.complete());
  entry = [];
  loop?.kill();
  transition?.kill();
  if (!motion.value) {
    confetti.reset();
    return;
  }
  if (hero.value) {
    loop = gsap.to(hero.value.querySelectorAll(".shard"), {
      y: -12,
      x: 6,
      rotation: "+=8",
      duration: 2.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.37,
    });
  }
}
async function route() {
  const run = ++navCount;

  const old = page.value;
  page.value = parseRoute(location.hash, lessons);

  feedback.value = "";
  if (guide.value?.open) guide.value.close();
  if (zoom.value?.open) zoom.value.close();
  await nextTick();
  if (run !== navCount) return;
  updateMotion();
  const map = location.hash === "#missions";
  if (map)
    document.getElementById("missions")?.scrollIntoView({
      behavior: old === "home" && motion.value ? "smooth" : "instant",
    });
  else window.scrollTo({ top: 0, behavior: "instant" });
  if (!map && run > 1) wrap.value?.focus({ preventScroll: true });
  if (motion.value) {
    if (!map) {
      const items = wrap.value.querySelectorAll(".enter");
      if (items.length)
        entry.push(
          animate(items, {
            translateY: [19, 0],
            opacity: [0.2, 1],
            duration: 510,
            delay: stagger(75),
            ease: "out(3)",
          }),
        );
    }
    if (page.value === "clear") celebrate();
  }
}
function parallax(e) {
  if (!motion.value || !hero.value || e.pointerType !== "mouse") return;
  const rect = hero.value.getBoundingClientRect();
  transition = gsap.to(hero.value.querySelector(".beam"), {
    x: (e.clientX / rect.width - 0.5) * 14,
    y: ((e.clientY - rect.top) / rect.height - 0.5) * 14,
    duration: 0.55,
    overwrite: true,
  });
}
function toggleMotion() {
  motion.value = !motion.value;

  updateMotion();
}
function reduced(e) {
  if (e.matches) {
    motion.value = false;
    updateMotion();
  }
}
onMounted(() => {
  window.addEventListener("hashchange", route);
  document.addEventListener("fullscreenchange", setFull);
  noMotion.addEventListener("change", reduced);
  route();
});
onBeforeUnmount(() => {
  window.removeEventListener("hashchange", route);
  document.removeEventListener("fullscreenchange", setFull);
  noMotion.removeEventListener("change", reduced);
  loop?.kill();
  transition?.kill();
  entry.forEach((a) => a.cancel());
});
</script>
<template>
  <div class="shell" :class="{ still: !motion }">
    <header>
      <div class="nav">
        <a class="brand" href="#top" aria-label="CUBE QUEST トップ"
          ><span><Box :size="29" stroke-width="2.5" /></span>CUBE<span class="q"
            >QUEST!</span
          ></a
        >
        <nav>
          <a href="#missions" aria-label="ミッション一覧"
            ><Grid2X2 />ミッション一覧</a
          >
          <button aria-label="操作ガイド" @click="guide.showModal()">
            <BookOpen />操作ガイド
          </button>
          <i></i>
          <button
            class="icon"
            :title="motion ? '動きを止める' : '動きを再開'"
            :aria-label="motion ? '動きを止める' : '動きを再開'"
            @click="toggleMotion"
          >
            <Pause v-if="motion" fill="currentColor" /><Play
              v-else
              fill="currentColor"
            />
          </button>
          <button
            v-if="canFull"
            class="icon expand"
            :aria-label="full ? '全画面を終了' : '全画面表示'"
            @click="fullscreen"
          >
            <Minimize2 v-if="full" /><Maximize2 v-else />
          </button>
        </nav>
      </div>
    </header>
    <main ref="wrap" tabindex="-1">
      <div v-if="page === 'home'">
        <section ref="hero" class="hero" @pointermove="parallax">
          <div class="art">
            <img
              :src="images.hero"
              alt="緑の足場に立つキャラクターの攻撃が白いキューブに命中！"
              fetchpriority="high"
            />
            <div class="beam">
              <i
                v-for="i in 12"
                :key="i"
                :style="{ '--r': i * 30 + 'deg', '--t': (i % 3) * 0.17 + 's' }"
              ></i>
            </div>
            <b class="hit" aria-hidden="true">HIT!</b>
          </div>
          <div class="ink"></div>
          <div class="dots"></div>
          <div class="shard s1"></div>
          <div class="shard s2"></div>
          <div class="shard s3"></div>
          <div class="intro">
            <div class="tag enter">
              <Gamepad2 />Unreal Engine <span>ゲーム制作体験</span>
            </div>
            <h1 class="enter">
              <span>白いキューブを</span><strong>ねらえ<span>！</span></strong>
            </h1>
            <p class="enter">
              自分のマップに、道と足場を作ります。<br />最後に、追跡する敵を炎で倒します。
            </p>
            <a class="cta enter" href="#mission-1"
              ><Play fill="currentColor" />ミッション開始<ChevronsRight
            /></a>
          </div>
        </section>
        <div class="ticker" aria-hidden="true">
          <div>
            <span v-for="i in 8" :key="i"
              ><Box /> CUBE QUEST! <span class="slash">///</span> UNREAL ENGINE
              <Crosshair /> GAME WORKSHOP <span class="slash">///</span></span
            >
          </div>
        </div>
        <section id="missions" class="map content">
          <div class="sectionHead">
            <div>
              <div class="eyebrow"><i></i> MISSION SELECT</div>
              <h2>ミッション一覧</h2>
            </div>
            <span class="duration"
              >全12章　／　180分（休憩10分を含みます）</span
            >
          </div>
          <div class="cards">
            <a
              class="card"
              v-for="s in lessons"
              :key="s.id"
              :href="'#mission-' + s.id"
            >
              <div class="thumb" :class="'m' + s.id">
                <img v-if="s.picture" :src="images[s.picture]" :alt="s.alt" />
                <MotionPlate v-else :item="s" mini /><em>{{ number(s.id) }}</em>
              </div>
              <div class="caption">
                <b>{{ s.name }}</b><ArrowUpRight /></div
            ></a>
          </div>
        </section>
      </div>
      <section v-else-if="current" :key="page" class="lesson content">
        <div class="trail">
          <a href="#missions"><ArrowLeft />一覧へ</a>
          <div class="pips">
            <a
              v-for="s in lessons"
              :key="s.id"
              :class="{ active: s.id === page }"
              :aria-label="number(s.id) + ' ' + s.name"
              :aria-current="s.id === page ? 'step' : undefined"
              :href="'#mission-' + s.id"
              >{{ number(s.id) }}</a
            >
          </div>
        </div>
        <div class="lessonTitle enter">
          <div class="eyebrow">
            <i></i>MISSION {{ number(page) }} / {{ number(lessons.length)
            }}<span class="phase"
              >{{
                page <= 2
                  ? "ゲームの土台"
                  : page <= 6
                    ? "マップ制作"
                    : page <= 10
                      ? "弾と炎"
                      : "敵と追跡"
              }}　約{{ current.minutes }}分</span
            >
          </div>
          <h2>{{ current.title }}</h2>
          <p>{{ current.intro }}</p>
        </div>
        <div class="spread">
          <aside class="enter">
            <figure>
              <MotionPlate :item="current" />
              <figcaption>{{ current.caption }}</figcaption>
            </figure>
            <div v-if="current.flow" class="nodeKey">
              <b>{{ page === 10 ? "部品の組み合わせ" : "ノードのつなぎ方" }}</b>
              <div v-for="s in current.flow" :key="s">{{ s }}</div>
            </div>
            <section class="memo">
              <h4>制作の視点</h4>
              <p>{{ current.note }}</p>
            </section>
            <button
              v-if="current.picture"
              class="picture"
              @click="zoom.showModal()"
              aria-label="参考画像を拡大"
            >
              <img
                :src="images[current.picture]"
                :alt="current.alt"
              /><Maximize2 />
            </button>
          </aside>
          <article class="enter">
            <h3>
              <Flag />{{
                page === 1
                  ? "ゲームエンジンと Blueprint"
                  : page === 5
                    ? "コリジョンの実演と検証"
                    : "制作手順"
              }}
            </h3>
            <ol>
              <li v-for="(step, i) in current.steps" :key="i">
                <b>{{ i + 1 }}</b>
                <div>
                  {{ step }}
                </div>
              </li>
            </ol>
            <div class="check">
              <Check /><span>{{ current.check }}</span>
            </div>
            <details>
              <summary>
                <HelpCircle />{{
                  page === 1 ? "ジャンプの頂点と着地の違い" : "確認のポイント"
                }}<ChevronDown />
              </summary>
              <p>{{ current.help }}</p>
            </details>
            <div class="actions">
              <a :href="page > 1 ? '#mission-' + (page - 1) : '#top'"
                ><ArrowLeft />戻る</a
              >
              <a
                class="cta"
                :href="
                  page === lessons.length ? '#clear' : '#mission-' + (page + 1)
                "
                >{{ page === lessons.length ? "制作を終了" : "次のミッション"
                }}<ArrowRight
              /></a>
            </div>
          </article>
        </div>
      </section>
      <section v-else class="end content enter">
        <Trophy :size="106" />
        <div class="eyebrow">CUBE QUEST!</div>
        <h2>ゲーム制作の完了です</h2>
        <p>
          ステージの設計から、弾の生成、衝突の判定、敵の追跡までを一つのゲームに組み込みました。
        </p>
        <a class="cta" href="#missions"><Grid2X2 />ミッション一覧へ</a>
      </section>
      <p role="status" class="notice" v-if="feedback">{{ feedback }}</p>
    </main>
    <footer>
      <a href="#top"><Box /> CUBE QUEST!</a><span>3D GAME WORKSHOP</span>
    </footer>
    <dialog ref="guide" @click.self="guide.close()">
      <div class="pop">
        <button aria-label="閉じる" class="close" @click="guide.close()">
          <X />
        </button>
        <h3><Keyboard />Unreal Engine 操作ガイド</h3>
        <h4>プレイ中の操作</h4>
        <p>
          <kbd>W A S D</kbd> 移動　<kbd>Space</kbd> ジャンプ　<kbd>Esc</kbd>
          停止
        </p>
        <p>
          マウスでカメラの向きを変えます。ミッション08以降は右クリックで弾を発射します。
        </p>
        <h4>レベルの編集</h4>
        <p><kbd>W</kbd> 移動　<kbd>E</kbd> 回転　<kbd>R</kbd> 拡大縮小</p>
        <p>
          Alt を押しながら移動の矢印をドラッグすると複製できます。Ctrl ＋ Z
          で直前の変更を戻し、Ctrl ＋ S で保存します。
        </p>
        <h4>Blueprint の編集</h4>
        <p>
          イベントグラフの空白を右クリックするとノードを検索できます。ピンから線を引くと、接続可能なノードに候補を絞れます。
        </p>
      </div>
    </dialog>
    <dialog ref="zoom" class="zoom" @click="zoom.close()">
      <button aria-label="拡大を終了" class="close"><X /></button
      ><img
        v-if="current?.picture"
        :src="images[current.picture]"
        :alt="current.alt"
      />
    </dialog>
  </div>
</template>
