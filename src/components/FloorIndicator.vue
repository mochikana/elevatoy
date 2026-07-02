<script setup lang="ts">
import { computed } from 'vue';
import { FLOORS } from '../consts/config';

const props = defineProps<{
  currentFloor: number
}>();

const label = computed(() => FLOORS.find(floor => floor.value === props.currentFloor)?.label ?? props.currentFloor);
</script>

<template>
  <div class="flex h-16 w-24 items-center justify-center font-mono text-3xl text-red-500">
    {{ label }}
  </div>
</template>
