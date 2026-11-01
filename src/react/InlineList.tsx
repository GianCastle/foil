import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../core/cx.js';

export interface InlineListProps extends HTMLAttributes<HTMLUListElement> {
  items: ReadonlyArray<ReactNode>;
}

export function InlineList({ items, className, ...rest }: InlineListProps) {
  return (
    <ul className={cx('foil-inline-list', className)} {...rest}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
