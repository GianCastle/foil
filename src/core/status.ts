export const STATUS = {
  neutral: 'neutral',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];

export const STATUS_GLYPH: Record<Status, string> = {
  neutral: '●',
  success: '✓',
  warning: '▲',
  danger: '■',
};
