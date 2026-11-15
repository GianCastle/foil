import { useMemo, useSyncExternalStore, type ButtonHTMLAttributes } from 'react';
import {
  THEME_DEFAULTS,
  createThemeController,
  oppositeTheme,
  type Theme,
  type ThemeOptions,
} from '../core/theme.js';
import type { ButtonShape, ButtonVariant, Size } from '../core/variants.js';
import { Button } from './Button.js';

export interface ThemeToggleProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'onClick'
> {
  labels: Record<Theme, string>;
  switchLabel?: (next: Theme) => string;
  options?: ThemeOptions;
  variant?: ButtonVariant;
  size?: Size;
  shape?: ButtonShape;
}

const unsubscribed = () => undefined;

export function ThemeToggle({ labels, switchLabel, options, ...rest }: ThemeToggleProps) {
  const fallback = options?.fallback ?? THEME_DEFAULTS.fallback;
  const controller = useMemo(
    () => (typeof document === 'undefined' ? null : createThemeController(options)),
    [options],
  );
  const theme = useSyncExternalStore(
    notify => controller?.subscribe(notify) ?? unsubscribed,
    () => controller?.get() ?? fallback,
    () => fallback,
  );

  return (
    <Button
      aria-label={switchLabel?.(oppositeTheme(theme))}
      onClick={() => controller?.toggle()}
      {...rest}
    >
      {labels[theme]}
    </Button>
  );
}
