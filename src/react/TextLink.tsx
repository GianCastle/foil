import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { cx } from '../core/cx.js';

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
}

const EXTERNAL_PROPS = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(function TextLink(
  { external = false, className, children, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx('foil-link', className)}
      {...(external ? EXTERNAL_PROPS : null)}
      {...rest}
    >
      {children}
      {external && (
        <span className="foil-link__mark" aria-hidden="true">
          ↗
        </span>
      )}
    </a>
  );
});
