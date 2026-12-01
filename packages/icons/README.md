# @lanekassen/ds-icons

Lånekassen's icons to be used in internal and external applications.

> [!WARNING]
> This package is in it's early stages of development. While it works
> and can be used, there are no guarantees made for API stability.

## Getting Started

Lånekassen uses [Phosphor Icons](https://phosphoricons.com/) as its icon
library. This package contains additional icons that Phosphor does not
offer.

### 1. Install the packages

```console
$ pnpm add @phosphor-icons/react @lanekassen/ds-icons
```

### 2. Use React components

Import icons from `@phosphor-icons/react/ssr` (the SSR entry point is
recommended unless you specifically need the React context). Import Lånekassen
icons from `@lanekassen/ds-icons`.

```tsx
import { InfoIcon } from "@phosphor-icons/react/ssr";
import { CalendarPostponeIcon, RemoveDebtIcon } from "@lanekassen/ds-icons";

<InfoIcon aria-hidden />;
<CalendarPostponeIcon aria-hidden />;
<RemoveDebtIcon aria-label="Remove debt" />;
```

### 3. Or use SVG files

See [Phosphor's documentation](https://github.com/phosphor-icons/core) for
usage of their SVG icons.

Lånekassen-specific icons are also available as SVG files. Prefer React
components in React apps for consistency and ease of use.

SVG files can be imported from `@lanekassen/ds-icons/svg/` and referenced with
`<use>`. Each file has `id="icon"` on its root element.

```tsx
import calendarPostponeIcon from "@lanekassen/ds-icons/svg/CalendarPostpone.svg?no-inline";

<svg aria-hidden width="1em" height="1em">
  <use href={`${calendarPostponeIcon}#icon`} />
</svg>;
```

> [!NOTE]
> `<use>` only loads files from the same origin, and not from `data:` URLs.
> Make sure your bundler does not inline the file, for example with Vite's
> `?no-inline` query as shown above.

### 4. Set size and color

Both Phosphor icons and the icons in this package are `1em` in size and use
`currentColor`, so set `font-size` and `color` on the icon or a parent element.

```tsx
<span style={{ fontSize: "1.5rem", color: "var(--ds-color-accent-text-default)" }}>
  <CalendarPostponeIcon aria-hidden />
</span>;
```

> [!TIP]
> If you're using `@lanekassen/ds-css`, and composing your own components that
> contain icons, you can apply the `ds-icon` class to the icons to ensure
> consistent sizing and alignment with Designsystemet components. The size is
> then controlled by `--ds-icon-size` instead of `font-size`.

## Accessibility

Icons do not include a default title, because the accessible name depends on
how the icon is used and on the language.

- **Meaningful icons**: Set `role="img"` on the icon, following the same
  practice as [Aksel icons](https://aksel.nav.no/god-praksis/artikler/tilgjengelig-ikonbruk).
  Set an accessible name on the icon by providing either `aria-label` or
  `aria-labelledby`.
- **Decorative icons**: Set `aria-hidden="true"` on the icon.
- Icon-only buttons must have an accessible name on the button.

## Development

Export icons from Figma as SVG and add them to `svg/` using PascalCase
filenames, for example `RemoveDebt.svg`. Then generate the React components:

```console
$ pnpm --filter @lanekassen/ds-icons generate
```

Commit both the SVG files and the generated files in `src/generated/`. Do not
edit the generated files manually.

Generation first runs [SVGO](https://svgo.dev/) (configured in
`svgo.config.js`) to optimize the SVG files in place. It removes editor
metadata, replaces all fill and stroke colors with `currentColor`, so icons
are monochrome, sets `width` and `height` to `1em`, and adds `id="icon"` to
the root element for `<use>` support.

[SVGR](https://react-svgr.com/) (configured in `svgr.config.js`) then
replaces `src/generated/` with a component for each SVG file, so removed or
renamed icons do not leave stale components. SVGR removes the root `id`, so
components do not render duplicate ids.
