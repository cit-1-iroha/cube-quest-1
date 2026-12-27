<script setup>
import { Expand } from "@lucide/vue";
import { images } from "./images";

defineProps({ shot: { type: Object, required: true } });
defineEmits(["expand"]);
</script>

<template>
  <figure>
    <button
      class="photo"
      :aria-label="'画面例を拡大　' + shot.legend"
      @click="$emit('expand', shot)"
    >
      <img
        :src="images[shot.image]"
        :alt="shot.legend"
        :width="shot.width"
        :height="shot.height"
      />
    </button>
    <figcaption><Expand :size="15" />{{ shot.legend }}</figcaption>
  </figure>
</template>
