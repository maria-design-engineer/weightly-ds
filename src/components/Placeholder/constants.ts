/** Ось Size кита: mobile — кнопки 42, desktop — кнопки 34. */
export const PLACEHOLDER_SIZES = ['mobile', 'desktop'] as const

export type PlaceholderSize = (typeof PLACEHOLDER_SIZES)[number] | 'l' | 'm'
