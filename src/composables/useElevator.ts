import { ref, type Ref } from "vue"
import { FLOORS, DOOR_TRANSITION_DURATION, FLOOR_MOVE_DURATION, SPEECH, PREFERRED_VOICE_NAMES, VOICE_VOLUME, SPEECH_PAUSE_DURATION } from "../consts/config"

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

  function getVoice(lang: string): SpeechSynthesisVoice | undefined {
    const voices = speechSynthesis.getVoices()
    const preferredNames = PREFERRED_VOICE_NAMES[lang] ?? []

    for (const name of preferredNames) {
      const voice = voices.find(voice => voice.name === name)
      if (voice) return voice
    }

    return voices.find(voice => voice.lang === lang)
  }

  function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  function speak(text: string, lang: string, retriesLeft = 10): Promise<void> {
    return new Promise(resolve => {
      const voice = getVoice(lang)

      if (!voice && retriesLeft > 0) {
        setTimeout(() => {
          speak(text, lang, retriesLeft - 1).then(resolve)
        }, 100)
        return
      }

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.voice = voice ?? null
      utterance.volume = VOICE_VOLUME[lang] ?? 1
      utterance.onend = () => resolve()

      speechSynthesis.speak(utterance)
    })
  }

  let speechQueue: Promise<void> = Promise.resolve()

  function speakBilingual(ja: string, en: string): Promise<void> {
    speechQueue = speechQueue.then(async () => {
      await speak(ja, 'ja-JP')
      await sleep(SPEECH_PAUSE_DURATION)
      await speak(en, 'en-US')
    })

    return speechQueue
  }

  function openDoor(): void {
    if (moving.value) return
    if (doorState.value === 'open') return

    doorState.value = 'opening'
    speakBilingual(SPEECH.doorOpening.ja, SPEECH.doorOpening.en)

    setTimeout(() => {
      doorState.value = 'open'
    }, DOOR_TRANSITION_DURATION)
  }

  function closeDoor(): void {
    if (doorState.value === 'closed') return

    doorState.value = 'closing'
    speakBilingual(SPEECH.doorClosing.ja, SPEECH.doorClosing.en)

    setTimeout(() => {
      doorState.value = 'closed'

      if (targetFloors.value.length > 0) {
        updateDirection()
        move()
      }
    }, DOOR_TRANSITION_DURATION)
  }

  function setDirection(newDirection: 'up' | 'down'): void {
    direction.value = newDirection

    const { ja, en } = newDirection === 'up' ? SPEECH.up : SPEECH.down
    speakBilingual(ja, en)
  }

  function updateDirection(): void {
    const hasFloorInDirection = direction.value === 'up'
      ? targetFloors.value.some(floor => floor > currentFloor.value)
      : targetFloors.value.some(floor => floor < currentFloor.value)

    if (!hasFloorInDirection) {
      setDirection(direction.value === 'up' ? 'down' : 'up')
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

      const arrivedFloor = FLOORS.find(floor => floor.value === currentFloor.value)
      if (arrivedFloor) {
        speakBilingual(arrivedFloor.speech_ja, arrivedFloor.speech_en)
      }

      openDoor()

      if (targetFloors.value.length === 0) {
        direction.value = null
      }
    }
  }

  function move(): void {
    if (moving.value) return

    if (doorState.value !== 'closed') {
      closeDoor()
      return
    }

    moving.value = true

    setTimeout(() => {
      if (direction.value === 'up') {
        moveUp()
      } else if (direction.value === 'down') {
        moveDown()
      }

      moving.value = false

      removeArrivedFloor()

      if (doorState.value === 'closed' && targetFloors.value.length > 0) {
        updateDirection()
        move()
      }
    }, FLOOR_MOVE_DURATION)
  }

  function selectFloor(value: number): void {
    if (!targetFloors.value.includes(value)) {
      targetFloors.value.push(value)
    }

    if (direction.value === null) {
      if (value > currentFloor.value) {
        setDirection('up')
      } else if (value < currentFloor.value) {
        setDirection('down')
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
