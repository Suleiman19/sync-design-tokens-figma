# Sync Design Tokens

Figma plugin that fetches JSON design tokens from a URL and creates or updates Figma Color styles.

Built with [Create Figma Plugin](https://yuanqing.github.io/create-figma-plugin/).

## Features

- Load tokens from a public (or reachable) JSON URL, including Style Dictionary output.
- Optional name formatting for how token paths become style names.
- Updates existing color styles when names match; creates new styles for new tokens.

## Supported today

- Color styles only (paint fills from hex values in your JSON).

Other token types (typography, spacing, effects, etc.) are not imported yet.

## Usage in Figma

1. Run the plugin from the Figma desktop app.
2. Paste the URL to your JSON design tokens file.
3. Choose a variable/naming option if you want to adjust how names are derived.
4. Click Import Tokens.

## Development

### Prerequisites

- Node.js 22+ (required by Create Figma Plugin v4; use current LTS when possible).
- [Figma desktop app](https://www.figma.com/downloads/)

### Setup

```bash
npm install
```

### Build

```bash
npm run build
```

Generates `manifest.json` and a `build/` folder with plugin bundles.

### Watch mode

```bash
npm run watch
```

### Load plugin locally

1. In Figma desktop, open a document.
2. Quick Actions -> Import plugin from manifest…
3. Choose the generated `manifest.json` from the project root.

### Debugging

Use `console.log` in plugin code. Quick Actions -> Open Console to view logs.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## License

MIT.

## Repository

[https://github.com/Suleiman19/sync-design-tokens-figma](https://github.com/Suleiman19/sync-design-tokens-figma)
