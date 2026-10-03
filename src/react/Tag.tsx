import type { AnchorHTMLAttributes, HTMLAttributes } from 'react';
import { cx } from '../core/cx.js';

type TagLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type TagLabelProps = HTMLAttributes<HTMLSpanElement> & { href?: undefined };

export type TagProps = TagLinkProps | TagLabelProps;

export function Tag({ className, ...rest }: TagProps) {
  const classes = cx('foil-tag', className);
  return rest.href === undefined ? (
    <span className={classes} {...rest} />
  ) : (
    <a className={classes} {...rest} />
  );
}
