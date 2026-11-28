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

export const TAG_VARIANT = {
  soft: 'soft',
  solid: 'solid',
} as const;

export type TagVariant = (typeof TAG_VARIANT)[keyof typeof TAG_VARIANT];

export const BUTTON_SHAPE = {
  square: 'square',
  pill: 'pill',
} as const;

export type ButtonShape = (typeof BUTTON_SHAPE)[keyof typeof BUTTON_SHAPE];

export const SECTION_SIZE = {
  regular: 'regular',
  compact: 'compact',
} as const;

export type SectionSize = (typeof SECTION_SIZE)[keyof typeof SECTION_SIZE];
