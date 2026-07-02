<script setup lang="ts">
defineProps<{
  type: 'open' | 'close'
}>();

const emit = defineEmits<{
  click: []
}>();
</script>

<template>
  <button
    type="button"
    class="flex w-16 flex-col items-center justify-center gap-1 rounded border border-gray-400 bg-gray-100 py-2 text-xs font-bold text-gray-800 hover:bg-gray-200 active:bg-gray-300"
    @click="emit('click')"
  >
    <span class="flex text-base leading-none">
      <template v-if="type === 'close'">
        <i class="fa-solid fa-fw fa-play"></i>
        <i class="fa-solid fa-fw fa-play -rotate-180"></i>
      </template>
      <template v-else>
        <i class="fa-solid fa-fw fa-play -rotate-180"></i>
        <i class="fa-solid fa-fw fa-play"></i>
      </template>
    </span>
    {{ type === 'close' ? 'CLOSE' : 'OPEN' }}
  </button>
</template>
