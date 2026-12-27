<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  Expand,
  Keyboard,
  Link2,
  List,
  Maximize,
  Minimize,
  Pause,
  Play,
  X,
} from "@lucide/vue";
import MotionPlate from "./MotionPlate.vue";
import Blueprint from "./Blueprint.vue";
import { graphs } from "./blueprints";
import ScreenShot from "./ScreenShot.vue";
import lessons from "./lessons.json";
import { images } from "./images";
import { parseRoute } from "./state";

const chapter = ref(parseRoute(location.hash, lessons));
const lesson = computed(() => lessons[chapter.value - 1]);
const groups = {
  1: "ワールドと射撃の準備",
  4: "弾の移動と命中",
  8: "炎と敵の追跡",
  11: "効果音と調整",
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const paused = ref(reduced.matches);
const guide = ref();
const preview = ref();
const expanded = ref();
const article = ref();
const menu = ref();
const full = ref(false);
const canFull = document.fullscreenEnabled;

function changeMotion(event) {
  paused.value = event.matches;
}
function showImage(shot) {
  expanded.value = shot;
  preview.value.showModal();
}
function syncFullscreen() {
  full.value = Boolean(document.fullscreenElement);
}
async function toggleFullscreen() {
  try {
    if (full.value) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    alert(
      "全画面に切り替えられませんでした。ブラウザの全画面機能をお試しください。",
    );
  }
}
function goToChapter(id) {
  menu.value.close();
  if (location.hash === "#mission-" + id) route();
}
async function route() {
  chapter.value = parseRoute(location.hash, lessons);
  guide.value.close();
  preview.value.close();
  menu.value.close();
  await nextTick();
  document.title = lesson.value.title + "｜ゲーム制作ノート";
  if (location.hash === "#missions") {
    menu.value.showModal();
    return;
  }
  const section = document.getElementById(location.hash.slice(1));
  if (section) section.scrollIntoView();
  else window.scrollTo(0, 0);
  (section || article.value).focus({ preventScroll: true });
}
onMounted(() => {
  window.addEventListener("hashchange", route);
  document.addEventListener("fullscreenchange", syncFullscreen);
  reduced.addEventListener("change", changeMotion);
  route();
});
onBeforeUnmount(() => {
  window.removeEventListener("hashchange", route);
  document.removeEventListener("fullscreenchange", syncFullscreen);
  reduced.removeEventListener("change", changeMotion);
});
</script>

<template>
  <div id="top">
    <header>
      <div class="bar">
        <a href="#top" class="brand"><Box :size="30" />ゲーム制作ノート</a>
        <nav aria-label="表示と操作">
          <button @click="menu.showModal()"><List />章一覧</button>
          <button @click="guide.showModal()" aria-label="操作ガイド">
            <Keyboard /><span>操作ガイド</span>
          </button>
          <button
            v-if="canFull"
            class="full"
            @click="toggleFullscreen"
            :aria-label="full ? '全画面を終了' : '全画面表示'"
          >
            <Minimize v-if="full" /><Maximize v-else />
          </button>
        </nav>
      </div>
    </header>
    <main>
      <article :key="chapter" ref="article" tabindex="-1">
        <div class="byline">
          <a href="#missions" @click.prevent="menu.showModal()"
            >Unreal Engine 5 で作る魔法アクション</a
          ><span>第{{ chapter }}章</span>
        </div>
        <h1>{{ lesson.title }}</h1>
        <img
          class="cover"
          :src="images['chapters/' + chapter]"
          :alt="lesson.coverAlt"
          width="1440"
          height="600"
        />
        <p class="intro">{{ lesson.intro }}</p>
        <template
          v-for="(section, i) in lesson.sections"
          :key="section.heading"
        >
          <section
            :id="'mission-' + chapter + '-part-' + (i + 1)"
            tabindex="-1"
          >
            <h2>
              {{ section.heading
              }}<a
                :href="'#mission-' + chapter + '-part-' + (i + 1)"
                :aria-label="section.heading + 'へのリンク'"
                ><Link2 :size="18"
              /></a>
            </h2>
            <p>{{ section.body }}</p>
            <ol v-if="section.steps">
              <li v-for="step in section.steps" :key="step.image">
                <div class="step">
                  <p>{{ step.text }}</p>
                  <ScreenShot :shot="step" @expand="showImage" />
                </div>
              </li>
            </ol>
            <figure v-if="section.graph" class="wiring">
              <button @click="showImage(section)">
                <span>{{ graphs[section.graph].owner }} の配線</span>
                <Expand :size="15" />拡大
                <Blueprint :name="section.graph" />
              </button>
              <figcaption>{{ graphs[section.graph].caption }}</figcaption>
            </figure>
            <table v-if="section.rows">
              <thead>
                <tr>
                  <th v-for="head in section.rows[0]" :key="head">
                    {{ head }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in section.rows.slice(1)" :key="row[0]">
                  <th scope="row">{{ row[0] }}</th>
                  <td>{{ row[1] }}</td>
                </tr>
              </tbody>
            </table>
            <ScreenShot
              v-if="section.image"
              :shot="section"
              @expand="showImage"
            />
          </section>
          <figure v-if="i === (lesson.kind === 'world' ? 2 : 0)">
            <div class="animated" :class="{ paused }">
              <MotionPlate :kind="lesson.kind" />
              <button @click="paused = !paused" class="motion">
                <Play v-if="paused" /><Pause v-else />
                {{ paused ? "図を再生" : "図を停止" }}
              </button>
            </div>
            <figcaption>{{ lesson.caption }}</figcaption>
          </figure>
        </template>
        <div class="check">
          <CheckCircle2 />
          <div>
            <strong>動作の確認</strong>
            <p>{{ lesson.check }}</p>
          </div>
        </div>
        <details>
          <summary>想定どおりに動かないときは<ChevronDown /></summary>
          <p>{{ lesson.help }}</p>
        </details>
        <footer>
          <a v-if="chapter > 1" :href="'#mission-' + (chapter - 1)"
            ><ArrowLeft />前の章</a
          >
          <a
            v-if="chapter < lessons.length"
            class="next"
            :href="'#mission-' + (chapter + 1)"
            >次の章　{{ lessons[chapter].name }}<ArrowRight
          /></a>
          <a v-else class="next" href="#top">第1章へ戻る<ArrowRight /></a>
        </footer>
      </article>
      <aside>
        <div class="panel">
          <h2><BookOpen />章一覧</h2>
          <template v-for="lessonLink in lessons" :key="lessonLink.id">
            <h3 v-if="groups[lessonLink.id]">{{ groups[lessonLink.id] }}</h3>
            <a
              :href="'#mission-' + lessonLink.id"
              @click="goToChapter(lessonLink.id)"
              :aria-current="chapter === lessonLink.id ? 'page' : undefined"
              ><span>{{ lessonLink.id }}</span
              >{{ lessonLink.name }}</a
            >
          </template>
        </div>
        <div class="panel local">
          <h2><List />この記事の目次</h2>
          <a
            v-for="(s, i) in lesson.sections"
            :key="s.heading"
            :href="'#mission-' + chapter + '-part-' + (i + 1)"
            >{{ s.heading }}</a
          >
        </div>
      </aside>
    </main>
    <dialog ref="menu" @click.self="menu.close()" aria-label="章一覧">
      <div class="panel">
        <button class="close" @click="menu.close()" aria-label="閉じる">
          <X />
        </button>
        <h2><BookOpen />章一覧</h2>
        <a
          v-for="l in lessons"
          :key="l.id"
          :href="'#mission-' + l.id"
          @click="goToChapter(l.id)"
          :aria-current="chapter === l.id ? 'page' : undefined"
          ><span>{{ l.id }}</span
          >{{ l.name }}</a
        >
      </div>
    </dialog>
    <dialog ref="guide" @click.self="guide.close()" aria-label="操作ガイド">
      <div class="guide">
        <button class="close" @click="guide.close()" aria-label="閉じる">
          <X />
        </button>
        <h2>操作ガイド</h2>
        <h3>プレイ中</h3>
        <p>
          ▶ で開始し、画面をクリックします。W・A・S・D
          で移動し、マウスで視点を変えます。第5章から左クリックで発射します。Esc
          で編集に戻ります。
        </p>
        <h3>レベルの編集</h3>
        <p>
          W で移動、E で回転、R で拡大縮小に切り替えます。Alt
          を押しながら矢印をドラッグすると複製できます。Ctrl ＋ Z
          で取り消し、Ctrl ＋ S で保存します。
        </p>
        <h3>Blueprint の編集</h3>
        <p>
          Ctrl ＋ Space
          でコンテンツドロワーを開きます。グラフではピンから空白へドラッグしてノード名を検索します。変更後はコンパイルして保存します。
        </p>
      </div>
    </dialog>
    <dialog
      ref="preview"
      class="preview"
      aria-label="画面例"
      @click.self="preview.close()"
    >
      <button class="close" aria-label="拡大を終了" @click="preview.close()">
        <X />
      </button>
      <figure v-if="expanded?.graph">
        <div class="enlarged" tabindex="0">
          <Blueprint :name="expanded.graph" />
        </div>
        <figcaption>{{ graphs[expanded.graph].caption }}</figcaption>
      </figure>
      <figure v-else-if="expanded" @click="preview.close()">
        <img :src="images[expanded.image]" :alt="expanded.legend" />
        <figcaption>{{ expanded.legend }}</figcaption>
      </figure>
    </dialog>
  </div>
</template>
