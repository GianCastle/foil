import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../core/cx.js';

type EyebrowTag = 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface EyebrowProps extends HTMLAttributes<HTMLElement> {
  as?: EyebrowTag;
  marker?: ReactNode;
}

export function Eyebrow({ as: Tag = 'p', marker, className, children, ...rest }: EyebrowProps) {
  return (
    <Tag className={cx('foil-eyebrow', className)} {...rest}>
      {marker}
      {children}
    </Tag>
  );
}
