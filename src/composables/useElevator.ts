import { ref, type Ref } from "vue"
import { FLOORS } from "../consts/floor"

export type Direction = 'up' | 'down' | null
export type DoorState = 'closed' | 'closing' | 'opening' | 'open'

interface UseElevatorReturn {
  currentFloor: Ref<number>
  targetFloors: Ref<number[]>
  doorState: Ref<DoorState>
  direction: Ref<Direction>
  moving: Ref<boolean>
  selectFloor: (value: number) => void
  openDoor: () => void
  closeDoor: () => void
}

export function useElevator(): UseElevatorReturn {
  const currentFloor = ref(1)
  const targetFloors = ref<number[]>([])
  const doorState = ref<DoorState>('closed')
  const direction = ref<Direction>(null)
  const moving = ref(false)

  function openDoor(): void {
    if (moving.value) return
    if (doorState.value === 'open') return

    doorState.value = 'opening'

    setTimeout(() => {
      doorState.value = 'open'
    }, 1000)
  }

  function closeDoor(): void {
    if (doorState.value === 'closed') return

    doorState.value = 'closing'

    setTimeout(() => {
      doorState.value = 'closed'
    }, 1000)
  }

  function updateDirection(): void {
    const hasFloorInDirection = direction.value === 'up'
      ? targetFloors.value.some(floor => floor > currentFloor.value)
      : targetFloors.value.some(floor => floor < currentFloor.value)

    if (!hasFloorInDirection) {
      direction.value = direction.value === 'up' ? 'down' : 'up'
    }
  }

  function moveUp(): void {
    const currentIndex = FLOORS.findIndex(floor => floor.value === currentFloor.value)
    const nextFloor = FLOORS[currentIndex - 1]
    if (nextFloor) {
      currentFloor.value = nextFloor.value
    }
  }

  function moveDown(): void {
    const currentIndex = FLOORS.findIndex(floor => floor.value === currentFloor.value)
    const nextFloor = FLOORS[currentIndex + 1]
    if (nextFloor) {
      currentFloor.value = nextFloor.value
    }
  }

  function removeArrivedFloor(): void {
    const arrivedIndex = targetFloors.value.indexOf(currentFloor.value)
    if (arrivedIndex !== -1) {
      targetFloors.value.splice(arrivedIndex, 1)
    }
  }

  function move(): void {
    if (moving.value) return

    moving.value = true

    setTimeout(() => {
      if (direction.value === 'up') {
        moveUp()
      } else if (direction.value === 'down') {
        moveDown()
      }

      moving.value = false

      removeArrivedFloor()

      if (targetFloors.value.length > 0) {
        updateDirection()
        move()
      }
    }, 5000)
  }

  function selectFloor(value: number): void {
    if (!targetFloors.value.includes(value)) {
      targetFloors.value.push(value)
    }

    if (direction.value === null) {
      if (value > currentFloor.value) {
        direction.value = 'up'
      } else if (value < currentFloor.value) {
        direction.value = 'down'
      }
    }

    move()
  }

  return {
    currentFloor,
    targetFloors,
    doorState,
    direction,
    moving,
    selectFloor,
    openDoor,
    closeDoor,
  }
}
