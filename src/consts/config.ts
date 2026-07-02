export interface Floor {
  value: number
  label: string
  speech_ja: string
  speech_en: string
}

export const FLOORS: Floor[] = [
  { value: 10, label: 'R', speech_ja: '屋上階です', speech_en: 'Roof floor.' },
  { value: 9, label: '9', speech_ja: '9階です', speech_en: '9th floor.' },
  { value: 8, label: '8', speech_ja: '8階です', speech_en: '8th floor.' },
  { value: 7, label: '7', speech_ja: '7階です', speech_en: '7th floor.' },
  { value: 6, label: '6', speech_ja: '6階です', speech_en: '6th floor.' },
  { value: 5, label: '5', speech_ja: '5階です', speech_en: '5th floor.' },
  { value: 4, label: '4', speech_ja: '4階です', speech_en: '4th floor.' },
  { value: 3, label: '3', speech_ja: '3階です', speech_en: '3rd floor.' },
  { value: 2, label: '2', speech_ja: '2階です', speech_en: '2nd floor.' },
  { value: 1, label: '1', speech_ja: '1階です', speech_en: '1st floor.' },
  { value: -1, label: 'B1', speech_ja: '地下1階です', speech_en: 'Basement 1.' },
  { value: -2, label: 'B2', speech_ja: '地下2階です', speech_en: 'Basement 2.' },
] as const

export const DOOR_TRANSITION_DURATION = 1000
export const FLOOR_MOVE_DURATION = 5000

export const SPEECH = {
  doorOpening: { ja: 'ドアが開きます', en: 'Doors opening.' },
  doorClosing: { ja: 'ドアが閉まります', en: 'Doors closing.' },
  up: { ja: '上へまいります', en: 'Going up.' },
  down: { ja: '下へまいります', en: 'Going down.' },
} as const

export const PREFERRED_VOICE_NAMES: Record<string, string[]> = {
  'ja-JP': ['Kyoko', 'Google 日本語', 'Microsoft Nanami Online (Natural) - Japanese (Japan)'],
  'en-US': ['Samantha', 'Google US English', 'Microsoft Aria Online (Natural) - English (United States)'],
}

export const VOICE_VOLUME: Record<string, number> = {
  'ja-JP': 1,
  'en-US': 0.6,
}

export const SPEECH_PAUSE_DURATION = 300
