export const BUTTON_VARIANT = {
  solid: 'solid',
  outline: 'outline',
  ghost: 'ghost',
} as const;

export type ButtonVariant = (typeof BUTTON_VARIANT)[keyof typeof BUTTON_VARIANT];

export const SIZE = {
  sm: 'sm',
  md: 'md',
  lg: 'lg',
} as const;

export type Size = (typeof SIZE)[keyof typeof SIZE];
