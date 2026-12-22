# Contributing

## Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)

## Getting started with development

Install dependencies, build the packages and start the development environment:

```sh
pnpm i
pnpm build
pnpm dev
```

## Repository structure

| Folder            | Contents                                                     |
| ----------------- | ------------------------------------------------------------ |
| `packages/react`  | `@lanekassen/ds-react`: React components, forms and tables   |
| `packages/css`    | `@lanekassen/ds-css`: component styles, design tokens, theme |
| `packages/icons`  | `@lanekassen/ds-icons`: custom icons                         |
| `apps/storybook`  | Storybook documentation and test configuration               |

## Checks and tests

Pull requests must pass the same checks as CI:

```sh
pnpm check       # Lint and format with Biome (`pnpm check --write` to fix)
pnpm typecheck   # Type check all packages
pnpm test        # Run all tests
```

The tests are run with [Vitest](https://vitest.dev/), and can be narrowed down to:

```sh
pnpm test:react:unit   # Unit tests (*.test.ts)
pnpm test:react:e2e    # Browser tests (*.test.tsx)
pnpm test:storybook    # Render all stories
```

Browser tests and stories run in Chromium through Playwright. Install the browser once before running them:

```sh
pnpm --filter @apps/storybook exec playwright install chromium
```

### Visual regression tests

Pull requests are tested for visual changes with [Chromatic](https://www.chromatic.com/). Review and approve intended
visual changes in Chromatic.

## Changesets

Lånekassen Designsystem follows [semantic versioning](https://semver.org/). Until v1 is released, we follow the
`0.x` convention:

- **minor** for breaking changes
- **patch** for new features and bugfixes
- **major** is reserved for the deliberate release of v1

Add a changeset when your changes require a new package release. Changes that only affect Storybook documentation
do not need a changeset.

You can add a changeset for your changes by running:

```sh
pnpm changeset
```

Select the affected packages and the appropriate version bump, then write a summary of the changes for the changelog.
Start the summary with the area or component the change applies to, to make the changelog easier to read.

The packages are released together with the same version number, so a changeset for one package bumps the version
of all packages.

The changeset will be committed automatically by the CLI.

## Submitting your changes

Commit your changes on a separate branch and open a pull request against `main`. Describe what you changed and why,
and include a changeset when a package release is needed.
