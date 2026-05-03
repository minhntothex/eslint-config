# `@mnx/eslint-config`

Shared ESLint and Prettier configuration for repositories.

This package exports a ready-to-use ESLint config that combines:

- `@typescript-eslint/parser`
- `@stylistic/eslint-plugin`
- `eslint-plugin-prettier`
- `eslint-config-prettier`

It is intended to be consumed from application or library projects that want a consistent linting baseline.

## Installation

Install the config and its peer dependencies in the project that will use it:

```bash
npm install --save-dev @mnx/eslint-config eslint prettier \
  @stylistic/eslint-plugin @typescript-eslint/eslint-plugin \
  @typescript-eslint/parser eslint-config-prettier eslint-plugin-prettier
```

If you already manage those dependencies elsewhere, make sure the versions remain compatible with the package peer dependency ranges.

## Usage

Extend the config from your project-level ESLint config.

### `.eslintrc.js`

```js
module.exports = {
    extends: ['@mnx/eslint-config'],
};
```

If your project needs additional rules, add them locally after extending this config.

### TypeScript projects

The exported config already uses `@typescript-eslint/parser` and enables TypeScript-aware rules. No extra wiring is needed beyond installing the peer dependencies.

## What this config enforces

The shared config currently enables the following behavior:

- Uses `@typescript-eslint/parser` with `sourceType: "module"`
- Ignores `node_modules`, `.aws-sam`, and `dist`
- Enables `plugin:prettier/recommended`
- Enforces `eqeqeq`
- Enforces `@typescript-eslint/explicit-module-boundary-types`
- Disallows extra semicolons via `@stylistic/no-extra-semi`
- Applies Prettier settings:
  - semicolons required
  - single quotes
  - trailing commas where valid
  - `printWidth: 120`
  - `tabWidth: 4`

## Package entry point

The package root exports [`index.js`](./index.js), which re-exports [`.eslintrc.js`](./.eslintrc.js).

## Repository layout

- [`index.js`](./index.js) - package entry point
- [`.eslintrc.js`](./.eslintrc.js) - shared ESLint/Prettier configuration
- [`package.json`](./package.json) - package metadata and dependency declarations

## Publishing

This repository is structured as a small shareable config package. There is no build step and no test suite defined in `package.json`.

