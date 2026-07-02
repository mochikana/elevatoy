<script setup lang="ts">
  import { FLOORS } from './consts/config';
  import FloorButton from './components/FloorButton.vue';
  import FloorIndicator from './components/FloorIndicator.vue';
  import DirectionIndicator from './components/DirectionIndicator.vue';
  import DoorButton from './components/DoorButton.vue';
  import { useElevator } from './composables/useElevator.ts';

  const { currentFloor, targetFloors, direction, doorState, moving, selectFloor, openDoor, closeDoor } = useElevator();
</script>

<template>
  <div class="flex flex-col items-center gap-4 p-4">
    {{ doorState }}
    <div class="flex items-center rounded bg-black">
      <DirectionIndicator :direction="direction" :moving="moving" />
      <FloorIndicator :current-floor="currentFloor" />
    </div>
    <div class="grid grid-cols-3 gap-2">
      <FloorButton
        v-for="floor in FLOORS"
        :key="floor.value"
        :floor="floor"
        :selected="targetFloors.includes(floor.value)"
        @select="selectFloor"
      />
    </div>
    <div class="flex gap-2">
      <DoorButton type="open" @click="openDoor" />
      <DoorButton type="close" @click="closeDoor" />
    </div>
  </div>
</template>
