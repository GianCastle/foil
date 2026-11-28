<p align="center"><img src="assets/logo.svg" alt="Foil" width="480" /></p>

# Foil

A small UI kit for building software. Plain CSS tokens and typed React pieces, with no runtime dependencies.

```bash
pnpm add @gco.c/foil
```

## Use

Load the styles once, then import the pieces.

```css
@import '@gco.c/foil/styles.css';
```

```tsx
import { Badge, Button, LinkButton, STATUS } from '@gco.c/foil';

<Button onClick={save}>Save</Button>
<LinkButton href="/docs" variant="outline" size="sm">Docs</LinkButton>
<Badge status={STATUS.success}>Live</Badge>
```

The kit does not ship fonts. It asks for Archivo and falls back to the system sans. Set `--foil-font-display` to give terms and headings a display face of your own.

## Pieces

| Piece             | What it is                                                                |
| ----------------- | ------------------------------------------------------------------------- |
| `Button`          | A real `button`. Variants solid, outline, ghost. Sizes sm, md, lg         |
| `LinkButton`      | A real `a` with the button look                                           |
| `IconButton`      | A square button that requires a `label`                                   |
| `TextLink`        | An inline link, `external` opens a new tab safely                         |
| `Badge`           | A status with a glyph, so color is never the only signal                  |
| `Tag`             | A label, or a link when it gets an `href`                                 |
| `Card`            | A bordered surface, with an optional `legend` mounted on its top edge     |
| `DescriptionList` | Term and detail pairs on a real `dl`, stacks when its container is narrow |
| `InlineList`      | A real list laid out in a line, with a separator between items            |
| `Section`         | A page band with tone and size                                            |
| `Eyebrow`         | The small label above a title, with a slot for a marker                   |
| `ThemeToggle`     | A button that flips light and dark and remembers the choice               |

## Theme

The theme logic has no React in it, so a static page can use it from a plain script.

```ts
import { createThemeController, themeInitScript } from '@gco.c/foil/theme';

const theme = createThemeController({ storageKey: 'my-app-theme' });
theme.toggle();
theme.subscribe(next => console.log(next));
```

Put `themeInitScript()` inline in the head to set the stored theme before the first paint.

## How the styles work

Plain CSS, no framework and no CSS in JS.

- **Tokens** are custom properties prefixed `--foil-`. `data-theme="dark"` on the root switches the theme and `data-tone="contrast"` on any element flips a section to the dark plate.
- **Layers.** Everything lives in `@layer foil.tokens, foil.components`, so any unlayered rule in your app wins without a specificity fight.
- **One class per piece** (`.foil-button`) and variants as data attributes (`data-variant`, `data-size`), which map one to one to typed props.

With Tailwind, import Foil after it. Layer order follows first appearance, and Foil has to come later than the Tailwind reset.

```css
@import 'tailwindcss';
@import '@gco.c/foil/styles.css';
```

## Structure

```
src/
  core/     framework free constants and helpers
  styles/   tokens and one stylesheet per piece
  react/    thin adapters, markup and props only
```

Pieces depend on tokens, never on a color. Behavior lives in `core`, adapters only draw.

## Develop

```bash
pnpm install
pnpm validate
```

`validate` runs format check, lint, typecheck, tests and build. A tag `v*` publishes to npm from CI.
