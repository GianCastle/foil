import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';
import { cx } from '../core/cx.js';
import {
  BUTTON_SHAPE,
  BUTTON_VARIANT,
  SIZE,
  type ButtonShape,
  type ButtonVariant,
  type Size,
} from '../core/variants.js';

interface ButtonLook {
  variant?: ButtonVariant;
  size?: Size;
  shape?: ButtonShape;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonLook {
  busy?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = BUTTON_VARIANT.solid,
    size = SIZE.md,
    shape = BUTTON_SHAPE.square,
    busy = false,
    type = 'button',
    disabled,
    className,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('foil-button', className)}
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      aria-busy={busy || undefined}
      disabled={disabled || busy}
      {...rest}
    />
  );
});

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement>, ButtonLook {
  href: string;
}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton(
  {
    variant = BUTTON_VARIANT.solid,
    size = SIZE.md,
    shape = BUTTON_SHAPE.square,
    className,
    ...rest
  },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx('foil-button', className)}
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      {...rest}
    />
  );
});
