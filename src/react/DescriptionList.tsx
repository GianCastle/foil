import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../core/cx.js';

export interface DescriptionItem {
  term: ReactNode;
  detail: ReactNode;
}

export interface DescriptionListProps extends HTMLAttributes<HTMLDListElement> {
  items: ReadonlyArray<DescriptionItem>;
}

export function DescriptionList({ items, className, ...rest }: DescriptionListProps) {
  return (
    <dl className={cx('foil-dl', className)} {...rest}>
      {items.map((item, index) => (
        <div className="foil-dl__row" key={index}>
          <dt className="foil-dl__term">{item.term}</dt>
          <dd className="foil-dl__detail">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
