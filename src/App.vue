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
  Maximize2,
  Minimize2,
  HelpCircle,
  Keyboard,
  ChevronsRight,
} from "@lucide/vue";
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
const wrap = ref();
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
async function route() {
  const old = page.value;
  page.value = parseRoute(location.hash, lessons);

  feedback.value = "";
  if (guide.value?.open) guide.value.close();
  if (zoom.value?.open) zoom.value.close();
  await nextTick();
  const map = location.hash === "#missions";
  if (map)
    document.getElementById("missions")?.scrollIntoView({
      behavior: old === "home" && motion.value ? "smooth" : "instant",
    });
  else window.scrollTo({ top: 0, behavior: "instant" });
  if (!map) wrap.value?.focus({ preventScroll: true });
}
function reduced(e) {
  motion.value = !e.matches;
}
onMounted(() => {
  window.addEventListener("hashchange", route);
  document.addEventListener("fullscreenchange", setFull);
  noMotion.addEventListener("change", reduced);
  if (location.hash === "#missions") route();
});
onBeforeUnmount(() => {
  window.removeEventListener("hashchange", route);
  document.removeEventListener("fullscreenchange", setFull);
  noMotion.removeEventListener("change", reduced);
});
</script>
<template>
  <div class="shell" :class="{ still: !motion }">
    <header>
      <div class="nav">
        <a class="brand" href="#top"><Box />アクションゲーム制作</a>
        <nav>
          <a href="#missions" aria-label="章一覧"><Grid2X2 />章一覧</a>
          <button aria-label="操作ガイド" @click="guide.showModal()">
            <BookOpen />操作ガイド
          </button>
          <i></i>
          <button
            class="icon"
            :title="motion ? '動きを止める' : '動きを再開'"
            :aria-label="motion ? '動きを止める' : '動きを再開'"
            @click="motion = !motion"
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
        <section class="hero">
          <div class="art">
            <img
              :src="images.hero"
              alt="緑の足場に立つキャラクターの攻撃が白いキューブに命中！"
              fetchpriority="high"
            />
          </div>
          <div class="ink"></div>
          <div class="dots"></div>
          <div class="intro">
            <h1>
              <span>白いキューブを</span><strong>ねらえ<span>！</span></strong>
            </h1>
            <p>岩の脇から炎を放ち、<br />追ってくる敵を倒します。</p>
            <a class="cta" href="#mission-1"
              ><Play fill="currentColor" />第1章を開く<ChevronsRight
            /></a>
          </div>
        </section>
        <section id="missions" class="map content">
          <h2>章一覧</h2>
          <div class="cards">
            <a
              class="card"
              v-for="s in lessons"
              :key="s.id"
              :href="'#mission-' + s.id"
            >
              <div class="thumb">
                <img v-if="s.picture" :src="images[s.picture]" :alt="s.alt" />
                <MotionPlate v-else :item="s" /><em>{{ number(s.id) }}</em>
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
        <div class="lessonTitle">
          <h2>
            <span>第{{ page }}章</span> {{ current.title }}
          </h2>
          <p>{{ current.intro }}</p>
        </div>
        <div class="spread">
          <aside>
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
          <article>
            <h3>{{ page === 1 ? "処理の設計" : "手順" }}</h3>
            <ol>
              <li v-for="step in current.steps" :key="step">{{ step }}</li>
            </ol>
            <div class="check">
              <Check /><span>{{ current.check }}</span>
            </div>
            <details>
              <summary><HelpCircle />確認のポイント<ChevronDown /></summary>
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
                >{{ page === lessons.length ? "振り返りへ" : "次の章へ"
                }}<ArrowRight
              /></a>
            </div>
          </article>
        </div>
      </section>
      <section v-else class="end content">
        <h2>戦闘テストの振り返り</h2>
        <p>
          敵の接近に対して、どの位置からなら炎を当てられましたか。<br />岩の幅、弾の速さ、敵の速さから一つを選び、変更前後の違いを説明します。
        </p>
        <a class="cta" href="#missions"><Grid2X2 />章一覧へ</a>
      </section>
      <p role="status" class="notice" v-if="feedback">{{ feedback }}</p>
    </main>

    <dialog ref="guide" @click.self="guide.close()">
      <div class="pop">
        <button aria-label="閉じる" class="close" @click="guide.close()">
          <X />
        </button>
        <h3><Keyboard />操作ガイド</h3>
        <h4>プレイ中の操作</h4>
        <p>
          <kbd>W A S D</kbd> 移動　<kbd>Space</kbd> ジャンプ　<kbd>Esc</kbd>
          停止
        </p>
        <p>
          マウスでカメラの向きを変えます。第8章以降は右クリックで弾を発射します。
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
