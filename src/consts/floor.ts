export interface Floor {
  value: number
  label: string
}

export const FLOORS: Floor[] = [
  { value: 10, label: 'R' },
  { value: 9, label: '9' },
  { value: 8, label: '8' },
  { value: 7, label: '7' },
  { value: 6, label: '6' },
  { value: 5, label: '5' },
  { value: 4, label: '4' },
  { value: 3, label: '3' },
  { value: 2, label: '2' },
  { value: 1, label: '1' },
  { value: -1, label: 'B1' },
  { value: -2, label: 'B2' },
] as const
