<script setup>
import { computed } from "vue";
import { graphs, layout } from "./blueprints";
const props = defineProps({ name: { type: String, required: true } });
const drawing = computed(() => layout(graphs[props.name]));
</script>

<template>
  <svg
    class="blueprint"
    :viewBox="'0 0 ' + drawing.width + ' ' + drawing.height"
    role="img"
    :aria-label="graphs[name].owner + ' の配線図'"
  >
    <g
      v-for="block in drawing.blocks"
      :key="block.title"
      :transform="'translate(' + block.x + ' ' + block.y + ')'"
    >
      <rect
        :width="block.width"
        :height="block.height"
        fill="#202833"
        stroke="#5c6b7e"
      />
      <rect :width="block.width" height="30" :class="block.kind" />
      <text x="11" y="20" font-weight="600">{{ block.title }}</text>
      <g
        v-for="(p, index) in block.pins"
        :key="index"
        :transform="'translate(' + p.x + ' ' + p.y + ')'"
      >
        <path
          v-if="p.type === 'exec'"
          d="M-5 -6 H0 L6 0 L0 6 H-5 Z"
          fill="white"
        />
        <circle v-else r="5" :class="p.type" fill="currentColor" />
        <text
          :x="p.side ? -13 : 13"
          y="5"
          :text-anchor="p.side ? 'end' : 'start'"
        >
          {{ p.label }}
        </text>
      </g>
    </g>
    <path
      v-for="(line, i) in drawing.paths"
      :key="i"
      :d="line.d"
      :class="line.type"
      stroke="currentColor"
      stroke-width="2.6"
      fill="none"
    />
  </svg>
</template>

<style scoped>
.blueprint {
  display: block;
  width: 100%;
  height: auto;
  max-width: 100%;
  background-color: #101923;
  background-image:
    linear-gradient(#859eba17 1px, transparent 1px),
    linear-gradient(90deg, #859eba17 1px, transparent 1px);
  background-size: 16px 16px;
  font:
    14px "Segoe UI",
    "Yu Gothic UI",
    sans-serif;
  color: white;
}
text {
  fill: white;
}
.event {
  fill: #992f46;
}
.pure {
  fill: #206345;
}
.action {
  fill: #215b88;
}
.branch {
  fill: #465165;
}
.vector {
  color: #ffda48;
}
.number {
  color: #9fee69;
}
.string {
  color: #ff7acb;
}
.object {
  color: #48caff;
}
.hit {
  color: #88c8bc;
}
</style>
