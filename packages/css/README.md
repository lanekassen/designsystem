# @lanekassen/ds-css

CSS for Lånekassen's design system: component styles and the Lånekassen theme.

> [!TIP]
> Using React? Use `@lanekassen/ds-react`, which builds on this package and
> provides the markup, behaviour and accessibility attributes for you.

> [!NOTE]
> This package is ready for use, but has not yet reached v1. Until then,
> **minor** releases (`0.x.0`) may contain breaking changes, while **patch**
> releases (`0.x.y`) contain new features and bugfixes. Check the
> changelog before upgrading to a new minor version.

## Getting Started

The package works in both single-page and server-rendered applications. The
JavaScript and CSS imports below require a bundler that resolves imports from
`node_modules`, such as [Vite](https://vite.dev/). Without a bundler, use the
HTML option.

### 1. Install the package

```console
pnpm add @lanekassen/ds-css
```

### 2. Import CSS

Import the component styles and the Lånekassen theme once, at the root of your
application. This can be done through JavaScript

```js
import "@lanekassen/ds-css";
import "@lanekassen/ds-css/theme";
```

Or CSS

```css
@import "@lanekassen/ds-css";
@import "@lanekassen/ds-css/theme";
```

Or HTML, if you serve the files from the package yourself. Adjust the paths to
where the files are served from.

```html
<head>
  <link rel="stylesheet" href="/node_modules/@lanekassen/ds-css/dist/index.css" />
  <link rel="stylesheet" href="/node_modules/@lanekassen/ds-css/theme/lanekassen.css" />
</head>
```

### 3. Set up the font

Lånekassen uses [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans),
which is not included in the package. Self-host it with Fontsource, so the
font is served from your own application instead of a third party. Follow [Fontsource's installation guide for Nunito Sans](https://fontsource.org/fonts/nunito-sans/use?tab=web).

### 4. Use the components

```html
<button class="ds-button" data-variant="secondary">Button</button>
```

### 5. Add behaviour with `@digdir/designsystemet-web`

> [!NOTE]
> Skip this step if you use `@lanekassen/ds-react`, which already includes it.

This package only provides styles. Components like tabs, suggestion and tooltips
also need JavaScript. Instead of writing it yourself, consider using
[`@digdir/designsystemet-web`](https://www.npmjs.com/package/@digdir/designsystemet-web),
which adds the behaviour and accessibility features for you.

```console
pnpm add @digdir/designsystemet-web
```

```js
import "@digdir/designsystemet-web";
```

Import it once, at the root of your application. See the
[package's README](https://www.npmjs.com/package/@digdir/designsystemet-web)
for how to import only the parts you need.

## Theme

`@lanekassen/ds-css/theme` contains Lånekassen's design tokens as CSS custom
properties. Besides styling the components, you can use the tokens in your own
CSS.

```html
<style>
  .my-button {
    padding: var(--ds-size-2);
    background-color: var(--ds-color-accent-base-default);
  }
</style>
<button class="my-button">Button</button>
```

If you need your own theme, import it instead of `@lanekassen/ds-css/theme`.

## Tailwind CSS

For [Tailwind CSS v4](https://tailwindcss.com/), import the design tokens as a theme layer:

```css
@import "@lanekassen/ds-css/theme/tailwind";
@import "@lanekassen/ds-css";
@import "@lanekassen/ds-css/theme";
@import "tailwindcss";
```

This makes Lånekassen's design tokens (colors, spacing, font sizes, etc.)
available as [Tailwind utilities](https://tailwindcss.com/docs/theme).

## Credits

Component styles and the theme are built on [Designsystemet](https://designsystemet.no/), licensed under the
[MIT License](https://github.com/digdir/designsystemet/blob/main/LICENSE).

Component icons are from [Phosphor Icons](https://phosphoricons.com/), licensed under the
[MIT License](https://github.com/phosphor-icons/core/blob/main/LICENSE).
