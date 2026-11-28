import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Badge, Button, IconButton, LinkButton, STATUS, Tag, TextLink } from '../src/index.js';

describe('Button', () => {
  it('defaults to a solid medium button that does not submit', () => {
    expect(renderToStaticMarkup(<Button>Save</Button>)).toBe(
      '<button type="button" class="foil-button" data-variant="solid" data-size="md" data-shape="square">Save</button>',
    );
  });

  it('is disabled and announced as busy while busy', () => {
    const html = renderToStaticMarkup(<Button busy>Saving</Button>);
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain('disabled=""');
  });

  it('keeps the consumer class next to its own', () => {
    expect(renderToStaticMarkup(<Button className="mt-4">Go</Button>)).toContain(
      'class="foil-button mt-4"',
    );
  });
});

describe('LinkButton', () => {
  it('renders a real link with the button look', () => {
    expect(
      renderToStaticMarkup(
        <LinkButton href="/docs" variant="outline" size="sm">
          Docs
        </LinkButton>,
      ),
    ).toBe(
      '<a class="foil-button" data-variant="outline" data-size="sm" data-shape="square" href="/docs">Docs</a>',
    );
  });
});

describe('IconButton', () => {
  it('always carries an accessible name', () => {
    expect(renderToStaticMarkup(<IconButton label="Close">×</IconButton>)).toContain(
      'aria-label="Close"',
    );
  });
});

describe('TextLink', () => {
  it('stays in the same tab by default', () => {
    expect(renderToStaticMarkup(<TextLink href="/a">A</TextLink>)).toBe(
      '<a class="foil-link" href="/a">A</a>',
    );
  });

  it('opens external links safely and marks them', () => {
    const html = renderToStaticMarkup(
      <TextLink href="https://example.com" external>
        Out
      </TextLink>,
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('aria-hidden="true"');
  });
});

describe('Badge', () => {
  it('pairs every status with a glyph so color is never the only signal', () => {
    for (const status of Object.values(STATUS)) {
      const html = renderToStaticMarkup(<Badge status={status}>Label</Badge>);
      expect(html).toContain(`data-status="${status}"`);
      expect(html).toContain('foil-badge__glyph');
    }
  });
});

describe('Tag', () => {
  it('is a label without href and a link with one', () => {
    expect(renderToStaticMarkup(<Tag>css</Tag>)).toBe(
      '<span class="foil-tag" data-variant="soft">css</span>',
    );
    expect(renderToStaticMarkup(<Tag href="/tags/css/">css</Tag>)).toBe(
      '<a class="foil-tag" data-variant="soft" href="/tags/css/">css</a>',
    );
  });
});
