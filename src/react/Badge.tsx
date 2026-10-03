import type { HTMLAttributes } from 'react';
import { cx } from '../core/cx.js';
import { STATUS, STATUS_GLYPH, type Status } from '../core/status.js';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status?: Status;
}

export function Badge({ status = STATUS.neutral, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx('foil-badge', className)} data-status={status} {...rest}>
      <span className="foil-badge__glyph" aria-hidden="true">
        {STATUS_GLYPH[status]}
      </span>
      {children}
    </span>
  );
}
