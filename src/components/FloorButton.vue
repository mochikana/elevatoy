<script setup lang="ts">
import type { Floor } from '../consts/config';

defineProps<{
  floor: Floor
  selected: boolean
}>();

const emit = defineEmits<{
  select: [value: number]
}>();
</script>

<template>
  <button
    type="button"
    class="flex h-12 w-12 items-center justify-center rounded-full border bg-gray-100 font-bold text-gray-800 hover:bg-gray-200 active:bg-gray-300"
    :class="selected ? 'border-2 border-cyan-400' : 'border-gray-400'"
    @click="emit('select', floor.value)"
  >
    {{ floor.label }}
  </button>
</template>
