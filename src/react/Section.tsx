import type { HTMLAttributes } from 'react';
import { cx } from '../core/cx.js';
import { TONE, type Tone } from '../core/theme.js';
import { SECTION_SIZE, type SectionSize } from '../core/variants.js';

type SectionTag = 'section' | 'div' | 'header' | 'footer' | 'main' | 'article' | 'aside';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: SectionTag;
  tone?: Tone;
  size?: SectionSize;
}

export function Section({
  as: Tag = 'section',
  tone = TONE.plain,
  size = SECTION_SIZE.regular,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag className={cx('foil-section', className)} data-tone={tone} data-size={size} {...rest}>
      <div className="foil-section__inner">{children}</div>
    </Tag>
  );
}
