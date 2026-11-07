import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Card, DescriptionList, InlineList, TAG_VARIANT, Tag } from '../src/index.js';

describe('Card', () => {
  it('renders its content without a legend element when none is given', () => {
    expect(renderToStaticMarkup(<Card>Body</Card>)).toBe('<div class="foil-card">Body</div>');
  });

  it('puts the legend before the content', () => {
    expect(renderToStaticMarkup(<Card legend="Details">Body</Card>)).toBe(
      '<div class="foil-card"><p class="foil-card__legend">Details</p>Body</div>',
    );
  });
});

describe('DescriptionList', () => {
  it('renders one grouped term and detail per item inside a dl', () => {
    const html = renderToStaticMarkup(
      <DescriptionList
        items={[
          { term: 'Owner', detail: 'Ana' },
          { term: 'Status', detail: 'Active' },
        ]}
      />,
    );
    expect(html).toBe(
      '<dl class="foil-dl">' +
        '<div class="foil-dl__row"><dt class="foil-dl__term">Owner</dt><dd class="foil-dl__detail">Ana</dd></div>' +
        '<div class="foil-dl__row"><dt class="foil-dl__term">Status</dt><dd class="foil-dl__detail">Active</dd></div>' +
        '</dl>',
    );
  });

  it('accepts another piece as the detail', () => {
    const html = renderToStaticMarkup(
      <DescriptionList
        items={[{ term: 'Stack', detail: <InlineList items={['React', 'Node']} /> }]}
      />,
    );
    expect(html).toContain('<ul class="foil-inline-list"><li>React</li><li>Node</li></ul>');
  });
});

describe('InlineList', () => {
  it('is a real list', () => {
    expect(renderToStaticMarkup(<InlineList items={['a', 'b']} />)).toBe(
      '<ul class="foil-inline-list"><li>a</li><li>b</li></ul>',
    );
  });
});

describe('Tag variant', () => {
  it('defaults to soft and can be solid', () => {
    expect(renderToStaticMarkup(<Tag>css</Tag>)).toContain('data-variant="soft"');
    expect(renderToStaticMarkup(<Tag variant={TAG_VARIANT.solid}>css</Tag>)).toContain(
      'data-variant="solid"',
    );
  });
});
