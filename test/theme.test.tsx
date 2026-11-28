import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  BUTTON_SHAPE,
  Button,
  Eyebrow,
  Section,
  THEME,
  ThemeToggle,
  createThemeController,
  themeInitScript,
  type ThemeRoot,
  type ThemeStorage,
} from '../src/index.js';

const fakeRoot = (initial: string | null = null): ThemeRoot & { value: string | null } => ({
  value: initial,
  getAttribute() {
    return this.value;
  },
  setAttribute(_name: string, next: string) {
    this.value = next;
  },
});

const fakeStorage = (): ThemeStorage & { saved: Record<string, string> } => ({
  saved: {},
  getItem(key) {
    return this.saved[key] ?? null;
  },
  setItem(key, value) {
    this.saved[key] = value;
  },
});

describe('theme controller', () => {
  it('falls back when the root carries no valid theme', () => {
    const controller = createThemeController({
      root: fakeRoot('sepia'),
      target: new EventTarget(),
      storage: fakeStorage(),
      fallback: THEME.dark,
    });
    expect(controller.get()).toBe(THEME.dark);
  });

  it('toggles, writes the attribute and remembers the choice', () => {
    const root = fakeRoot(THEME.dark);
    const storage = fakeStorage();
    const controller = createThemeController({
      root,
      storage,
      target: new EventTarget(),
      storageKey: 'app-theme',
    });
    expect(controller.toggle()).toBe(THEME.light);
    expect(root.value).toBe(THEME.light);
    expect(storage.saved['app-theme']).toBe(THEME.light);
  });

  it('notifies subscribers until they unsubscribe', () => {
    const controller = createThemeController({
      root: fakeRoot(THEME.light),
      target: new EventTarget(),
      storage: fakeStorage(),
    });
    const seen: string[] = [];
    const stop = controller.subscribe(theme => seen.push(theme));
    controller.set(THEME.dark);
    stop();
    controller.set(THEME.light);
    expect(seen).toEqual([THEME.dark]);
  });

  it('keeps working when storage throws', () => {
    const root = fakeRoot(THEME.light);
    const controller = createThemeController({
      root,
      target: new EventTarget(),
      storage: {
        getItem: () => null,
        setItem: () => {
          throw new Error('blocked');
        },
      },
    });
    controller.set(THEME.dark);
    expect(root.value).toBe(THEME.dark);
  });

  it('keeps two controllers on the same target in sync', () => {
    const shared = {
      root: fakeRoot(THEME.light),
      target: new EventTarget(),
      storage: fakeStorage(),
    };
    const first = createThemeController(shared);
    const second = createThemeController(shared);
    const seen: string[] = [];
    second.subscribe(theme => seen.push(theme));
    first.toggle();
    expect(seen).toEqual([THEME.dark]);
  });
});

describe('themeInitScript', () => {
  it('embeds the options and lets a forced theme win', () => {
    const script = themeInitScript({ storageKey: 'k', fallback: THEME.dark, force: THEME.light });
    expect(script).toContain('localStorage.getItem("k")');
    expect(script).toContain('var t="light"||');
    expect(script).toContain(':"dark")');
  });
});

describe('ThemeToggle', () => {
  it('renders the fallback label on the server', () => {
    const html = renderToStaticMarkup(
      <ThemeToggle
        labels={{ dark: 'Dark', light: 'Light' }}
        switchLabel={next => `Switch to ${next}`}
      />,
    );
    expect(html).toContain('>Light</button>');
    expect(html).toContain('aria-label="Switch to dark"');
  });
});

describe('Section', () => {
  it('wraps its content in an inner measure and carries tone and size', () => {
    expect(renderToStaticMarkup(<Section>Body</Section>)).toBe(
      '<section class="foil-section" data-tone="plain" data-size="regular">' +
        '<div class="foil-section__inner">Body</div></section>',
    );
  });

  it('can render as another landmark', () => {
    expect(
      renderToStaticMarkup(
        <Section as="header" tone="contrast" size="compact">
          Top
        </Section>,
      ),
    ).toContain('<header class="foil-section" data-tone="contrast" data-size="compact">');
  });
});

describe('Eyebrow', () => {
  it('puts the marker before the text', () => {
    expect(renderToStaticMarkup(<Eyebrow marker={<i />}>News</Eyebrow>)).toBe(
      '<p class="foil-eyebrow"><i></i>News</p>',
    );
  });
});

describe('Button shape', () => {
  it('can be a pill', () => {
    expect(renderToStaticMarkup(<Button shape={BUTTON_SHAPE.pill}>Go</Button>)).toContain(
      'data-shape="pill"',
    );
  });
});
