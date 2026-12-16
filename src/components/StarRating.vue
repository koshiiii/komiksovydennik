<script setup lang="ts">
withDefaults(
  defineProps<{
    readonly?: boolean
    size?: number
  }>(),
  { readonly: false, size: 28 },
)

// v-model s hodnotením 0 – 5
const model = defineModel<number>({ default: 0 })
</script>

<template>
  <v-rating
    v-model="model"
    class="star-rating"
    :readonly="readonly"
    :size="size"
    length="5"
    density="compact"
    color="#c9c9c9"
    active-color="#e3262f"
    empty-icon="mdi-star-outline"
    full-icon="mdi-star"
    :aria-label="`Hodnotenie ${model} z 5`"
  />
</template>
