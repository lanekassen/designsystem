# @lanekassen/ds-react

React components for Lånekassen's design system.

> [!NOTE]
> This package is ready for use, but has not yet reached v1. Until then,
> **minor** releases (`0.x.0`) may contain breaking changes, while **patch**
> releases (`0.x.y`) contain new features and bugfixes. Check the
> changelog before upgrading to a new minor version.

## Getting Started

The package works in both single-page and server-rendered applications. The
imports below require a bundler that resolves imports from `node_modules`, such
as [Vite](https://vite.dev/).

### 1. Install the packages

The components are styled by `@lanekassen/ds-css`, so install both packages.

```console
pnpm add @lanekassen/ds-react @lanekassen/ds-css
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

### 3. Set up the font

Lånekassen uses [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans),
which is not included in the package. Self-host it with Fontsource, so the
font is served from your own application instead of a third party. Follow [Fontsource's installation guide for Nunito Sans](https://fontsource.org/fonts/nunito-sans/use?tab=web).

### 4. Use the components

```tsx
import { Button } from "@lanekassen/ds-react";

<Button variant="secondary">Button</Button>;
```

## Additional modules

Besides the components, the package includes modules for forms, tables and
utilities.

| Module | Contents | Requires |
| --- | --- | --- |
| [`@lanekassen/ds-react/form`](https://design.lanekassen.no/?path=/docs/utvikling-react-form--docs) | Pre-bound form components built on [TanStack Form](https://tanstack.com/form/latest) | `@tanstack/react-form` |
| [`@lanekassen/ds-react/table`](https://design.lanekassen.no/?path=/docs/utvikling-react-table--docs) | Pre-bound table components built on [TanStack Table](https://tanstack.com/table/latest) | `@tanstack/react-table` |
| [`@lanekassen/ds-react/utils`](https://design.lanekassen.no/?path=/docs/utvikling-react-utils--docs) | Formatting and validation of dates, amounts, account numbers and national identity numbers | – |

The TanStack packages are optional peer dependencies, so install the ones you
use:

```console
pnpm add @tanstack/react-form @tanstack/react-table
```
