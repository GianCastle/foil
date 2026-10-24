import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../core/cx.js';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  legend?: ReactNode;
}

export function Card({ legend, className, children, ...rest }: CardProps) {
  return (
    <div className={cx('foil-card', className)} {...rest}>
      {legend !== undefined && <p className="foil-card__legend">{legend}</p>}
      {children}
    </div>
  );
}
