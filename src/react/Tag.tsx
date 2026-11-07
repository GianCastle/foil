import type { AnchorHTMLAttributes, HTMLAttributes } from 'react';
import { cx } from '../core/cx.js';
import { TAG_VARIANT, type TagVariant } from '../core/variants.js';

interface TagLook {
  variant?: TagVariant;
}

type TagLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & TagLook & { href: string };
type TagLabelProps = HTMLAttributes<HTMLSpanElement> & TagLook & { href?: undefined };

export type TagProps = TagLinkProps | TagLabelProps;

export function Tag({ className, variant = TAG_VARIANT.soft, ...rest }: TagProps) {
  const classes = cx('foil-tag', className);
  return rest.href === undefined ? (
    <span className={classes} data-variant={variant} {...rest} />
  ) : (
    <a className={classes} data-variant={variant} {...rest} />
  );
}
