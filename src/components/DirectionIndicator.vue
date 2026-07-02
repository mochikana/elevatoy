<script setup lang="ts">
import type { Direction } from '../composables/useElevator';

defineProps<{
  direction: Direction
  moving: boolean
}>();
</script>

<template>
  <div class="flex h-16 w-12 items-center justify-center text-3xl text-red-500">
    <template v-if="moving">
      <i v-if="direction === 'up'" class="fa-solid fa-arrow-up animate-pulse"></i>
      <i v-else-if="direction === 'down'" class="fa-solid fa-arrow-down animate-pulse"></i>
    </template>
  </div>
</template>
