# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.2] - 2026-04-19

### Changed

- Upgraded toolchain: Create Figma Plugin 4, TypeScript 5.9, and current `@figma/plugin-typings` (Node **22+** required for the build).
- Refreshed README and `package.json` metadata; moved changelog to the repository root (see [1.0.1]).
- Plugin UI: window height, spacing, and divider layout; text field uses UI3 `Textbox` API (no `variant` / `required` props).

### Maintenance

- Updated browserslist / `caniuse-lite` data used by the build.

## [1.0.1] - 2022-07-11
- Changed `CHANGELOG.md` file location
- Fixed plugin window height

## [1.0.0] - 2022-07-10
- Initial commit & release