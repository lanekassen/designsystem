# @lanekassen/ds-react

## 0.6.4

### Patch Changes

- c02dc78: Type declarations are now generated with TypeScript 7. The exported API is unchanged. Declaration maps (`.d.mts.map`) are no longer published, since they pointed to unpublished source files.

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

- b67cc54: Table: merge placeholder headers in grouped columns into one header spanning rows, no longer rendering empty sort buttons
- b67cc54: Table: add plugins `columnAlignmentPlugin` and `rowHeaderPlugin` for column alignment and assigning row headers, and `tablePlugins` to register all of them at once
- b67cc54: Table: add support for `data-align="start | center | end"` on table cells

## 0.6.0

### Patch Changes

- 76510bc: Utils: `formatDate` and `formatDateTime` treat date-only strings (`YYYY-MM-DD`) as local dates instead of UTC
- 76510bc: Table: add pre-bound table components
- d6f1f49: Utils: add `validateFodselsnummer` for validating Norwegian national identity numbers and D-numbers

## 0.5.1

### Patch Changes

- 34ce33a: Update `@digdir/*` to v1.24.1 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.24.1))
- 34ce33a: Update non-major dependencies

## 0.5.0

### Patch Changes

- f44387c: Update non-major dependencies
- f44387c: Update `@digdir/*` to v1.24.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.24.0))

## 0.4.4

No changes in this release.

## 0.4.3

### Patch Changes

- e505e52: Update `@digdir/*` to v1.23.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.23.0))
- e505e52: Update non-major dependencies
- 9dad0c0: Types: add declarations for `command` and `commandfor` attributes

## 0.4.2

### Patch Changes

- 6eee55e: Update non-major dependencies
- 6eee55e: Update `@digdir/*` to v1.21.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.21.0))

## 0.4.1

### Patch Changes

- 0e5621e: Update non-major dependencies
- 0e5621e: Update `@digdir/*` to v1.20.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.20.0))

## 0.4.0

### Patch Changes

- e2cfb7b: Suggestion: add toggle list button
- e2cfb7b: FileUpload: new experimental component
- eed3911: Label: add support for `data-weight="bold"`
- e2cfb7b: Update `@digdir/*` to v1.19.0 ([changelog](https://github.com/digdir/designsystemet/releases/tag/v1.19.0))
- e2cfb7b: Update non-major dependencies

## 0.3.3

### Patch Changes

- bf4e398: Update non-major dependencies
- 9617d72: Form: add `form.ErrorSummary` with links that focus invalid fields

## 0.3.2

### Patch Changes

- 96d16c3: Form: add pre-bound form components
- 96d16c3: Hooks: re-export hooks from `@digdir/designsystemet-react`

## 0.3.1

### Patch Changes

- 7707b27: Add react-types export with custom attributes
- e18ee7b: Update non-major dependencies
- 71a60db: Logo: add Logo and LogoIcon components
- 9f0eb62: Utils: add helpers for date formatting
- 0ea354d: Utils: add helpers for finance
- e178ab6: Progress: add support for all colors and add suppressHydrationWarning

## 0.3.0

### Minor Changes

- Progress
  - **BREAKING CHANGE**: Remove `progressText` prop
  - Progress no longer renders it's own text, consumers should wrap the component in a label or set `aria-label` on the component itself.

### Patch Changes

- Update npm non-major dependencies
- Updated dependencies
  - @lanekassen/ds-css@0.3.0

## 0.2.1

### Patch Changes

- Updated dependencies
  - @lanekassen/ds-css@0.2.1

## 0.2.0

### Patch Changes

- Updated dependencies
  - @lanekassen/ds-css@0.2.0

## 0.1.1

### Patch Changes

- Re-release to test publishing of packages
- Updated dependencies
  - @lanekassen/ds-css@0.1.1

## 0.1.0

### Patch Changes

- Updated dependencies
  - @lanekassen/ds-css@0.1.0

## 0.0.0

### Patch Changes

- Initial release
- Updated dependencies
  - @lanekassen/ds-css@0.0.0
