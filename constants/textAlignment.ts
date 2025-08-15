export const TEXT_ALIGN = {
  LEFT: 'left',
  CENTER: 'center', 
  RIGHT: 'right'
} as const;

export type TextAlign = typeof TEXT_ALIGN[keyof typeof TEXT_ALIGN];

export const TEXT_ALIGN_VALUES = [
  TEXT_ALIGN.LEFT,
  TEXT_ALIGN.CENTER,
  TEXT_ALIGN.RIGHT
] as const;