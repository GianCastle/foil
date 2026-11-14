export const THEME = {
  dark: 'dark',
  light: 'light',
} as const;

export type Theme = (typeof THEME)[keyof typeof THEME];

export const TONE = {
  plain: 'plain',
  contrast: 'contrast',
} as const;

export type Tone = (typeof TONE)[keyof typeof TONE];

export const THEME_DEFAULTS = {
  attribute: 'data-theme',
  storageKey: 'foil-theme',
  eventName: 'foil:themechange',
  fallback: THEME.light,
} as const;

export interface ThemeStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export type ThemeRoot = Pick<Element, 'getAttribute' | 'setAttribute'>;

export interface ThemeOptions {
  attribute?: string;
  storageKey?: string;
  eventName?: string;
  fallback?: Theme;
  root?: ThemeRoot;
  target?: EventTarget;
  storage?: ThemeStorage;
}

export interface ThemeController {
  get(): Theme;
  set(theme: Theme): void;
  toggle(): Theme;
  subscribe(listener: (theme: Theme) => void): () => void;
}

export const isTheme = (value: unknown): value is Theme =>
  value === THEME.dark || value === THEME.light;

export const oppositeTheme = (theme: Theme): Theme =>
  theme === THEME.dark ? THEME.light : THEME.dark;

const browserStorage = (): ThemeStorage | undefined => {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
};

export function createThemeController(options: ThemeOptions = {}): ThemeController {
  const attribute = options.attribute ?? THEME_DEFAULTS.attribute;
  const storageKey = options.storageKey ?? THEME_DEFAULTS.storageKey;
  const eventName = options.eventName ?? THEME_DEFAULTS.eventName;
  const fallback = options.fallback ?? THEME_DEFAULTS.fallback;
  const root = options.root ?? document.documentElement;
  const target = options.target ?? document;
  const storage = options.storage ?? browserStorage();

  const get = (): Theme => {
    const value = root.getAttribute(attribute);
    return isTheme(value) ? value : fallback;
  };

  const remember = (theme: Theme) => {
    try {
      storage?.setItem(storageKey, theme);
    } catch {
      return;
    }
  };

  const set = (theme: Theme) => {
    root.setAttribute(attribute, theme);
    remember(theme);
    target.dispatchEvent(new Event(eventName));
  };

  return {
    get,
    set,
    toggle: () => {
      const next = oppositeTheme(get());
      set(next);
      return next;
    },
    subscribe: listener => {
      const handle = () => listener(get());
      target.addEventListener(eventName, handle);
      return () => target.removeEventListener(eventName, handle);
    },
  };
}

export interface ThemeInitOptions {
  attribute?: string;
  storageKey?: string;
  fallback?: Theme;
  force?: Theme;
}

export function themeInitScript(options: ThemeInitOptions = {}): string {
  const attribute = JSON.stringify(options.attribute ?? THEME_DEFAULTS.attribute);
  const storageKey = JSON.stringify(options.storageKey ?? THEME_DEFAULTS.storageKey);
  const fallback = JSON.stringify(options.fallback ?? THEME_DEFAULTS.fallback);
  const force = JSON.stringify(options.force ?? null);
  return (
    `(function(){var s=null;try{s=localStorage.getItem(${storageKey})}catch(e){}` +
    `var t=${force}||(s==="dark"||s==="light"?s:${fallback});` +
    `document.documentElement.setAttribute(${attribute},t)})()`
  );
}
