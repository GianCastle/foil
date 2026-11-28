import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../core/cx.js';
import {
  BUTTON_SHAPE,
  BUTTON_VARIANT,
  SIZE,
  type ButtonShape,
  type ButtonVariant,
  type Size,
} from '../core/variants.js';

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> {
  label: string;
  variant?: ButtonVariant;
  size?: Size;
  shape?: ButtonShape;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    variant = BUTTON_VARIANT.outline,
    size = SIZE.md,
    shape = BUTTON_SHAPE.square,
    type = 'button',
    className,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cx('foil-button', 'foil-icon-button', className)}
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      {...rest}
    />
  );
});
