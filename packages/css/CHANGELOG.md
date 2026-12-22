# @lanekassen/ds-css

## 0.6.4

No changes in this release.

## 0.6.3

### Patch Changes

- 9a142c3: Update non-major dependencies
- 9a142c3: Update `@digdir/*` to v1.26.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.26.0))

## 0.6.2

### Patch Changes

- d12cd48: Update non-major dependencies
- d12cd48: Update `@digdir/*` to v1.25.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.25.0))

## 0.6.1

### Patch Changes

- b67cc54: Table: add support for `data-align="start | center | end"` on table cells

## 0.6.0

### Patch Changes

- a2c2fe1: Icons: replace bundled icons with Phosphor Icons

## 0.5.1

### Patch Changes

- 34ce33a: Update `@digdir/*` to v1.24.1 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.24.1))
- 34ce33a: Update non-major dependencies

## 0.5.0

### Minor Changes

- f44387c: **BREAKING CHANGE**: Tailwind theme now requires Tailwind CSS v4. It uses `@theme inline`, so Tailwind utilities reference the `--ds-*` variables directly, and `data-color`, `data-color-scheme` and `data-size` also apply to them, at any depth in the DOM.

### Patch Changes

- f44387c: Update non-major dependencies
- f44387c: Update `@digdir/*` to v1.24.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.24.0))

## 0.4.4

No changes in this release.

## 0.4.3

### Patch Changes

- e505e52: Update `@digdir/*` to v1.23.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.23.0))
- e505e52: Update non-major dependencies

## 0.4.2

### Patch Changes

- d9beee6: Theme: change heading font-weight to bold
- 6eee55e: Update non-major dependencies
- 6eee55e: Update `@digdir/*` to v1.21.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.21.0))

## 0.4.1

### Patch Changes

- ba3a860: Theme: update tokens to comply with WCAG AA contrast requirements
- 0e5621e: Update non-major dependencies
- 0e5621e: Update `@digdir/*` to v1.20.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.20.0))
- a85d802: List: change the color of unordered list markers to `--ds-color-accent-text-default`

## 0.4.0

### Minor Changes

- 266b5d2: **BREAKING CHANGE**: Removed tokens `sand` and `radiant`.

### Patch Changes

- 955de5a: Theme: Add custom font-weight `bold`
- e2cfb7b: Suggestion: add toggle list button
- e2cfb7b: FileUpload: new experimental component
- eed3911: Label: add support for `data-weight="bold"`
- 29e18dd: Alert: change border color to `--ds-color-border-subtle`
- e2cfb7b: Update `@digdir/*` to v1.19.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.19.0))
- e2cfb7b: Update non-major dependencies
- 266b5d2: Theme: change values for `accent.background-default.light` and `neutral.background-default.dark`

## 0.3.3

### Patch Changes

- bf4e398: Update non-major dependencies
- 5b8c9a2: Theme: change value for accent.background-tinted.light

## 0.3.2

### Patch Changes

- 09ecb2c: Theme: add Tailwind base layer to ensure it has lower priority than our layers

## 0.3.1

### Patch Changes

- e18ee7b: Update non-major dependencies
- 71a60db: Logo: add Logo and LogoIcon components
- 7707b27: Label: change default font-weight to semibold
- e178ab6: Progress: add support for all colors and add suppressHydrationWarning

## 0.3.0

### Minor Changes

- Progress: Adjust styling

### Patch Changes

- Update npm non-major dependencies

## 0.2.1

### Patch Changes

- Move @digdir/designsystemet-css to devDependencies as all CSS is bundled into our package

## 0.2.0

### Minor Changes

- Theme: Add tailwind export

## 0.1.1

### Patch Changes

- Re-release to test publishing of packages

## 0.1.0

### Minor Changes

- **BREAKING CHANGE**: Token `brand` is renamed to `accent`.
- **BREAKING CHANGE**: Roboto and Rubik is replaced with Nunito Sans.

## 0.0.0

### Patch Changes

- Initial release
