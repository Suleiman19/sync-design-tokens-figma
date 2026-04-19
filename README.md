# Sync Design Tokens

Figma plugin that **fetches JSON design tokens from a URL** and **creates or updates Figma Color styles**—so your file stays aligned with your token source without manual style edits.

Built with [Create Figma Plugin](https://yuanqing.github.io/create-figma-plugin/).

## Features

- Load tokens from a public (or reachable) **JSON URL**—for example output from [Style Dictionary](https://amzn.github.io/style-dictionary/) or a similar flat/nested token file.
- Optional **name formatting** for how token paths become style names.
- **Updates** existing color styles when names match; **creates** new styles for new tokens.

## Supported today

- **Color** styles only (paint fills from hex values in your JSON).

Other token types (typography, spacing, effects, etc.) are not imported yet.

## Usage in Figma

1. Run the plugin from the Figma desktop app.
2. Paste the **URL** to your JSON design tokens file.
3. Choose a **variable / naming** option if you want to adjust how names are derived.
4. Click **Import tokens**.

## Development

### Prerequisites

- **Node.js** — current [LTS](https://nodejs.org/) (e.g. 20.x or 22.x)
- **Figma desktop app** — [downloads](https://www.figma.com/downloads/)

### Setup

```bash
npm install
```

### Build

```bash
npm run build
```

Generates `manifest.json` and a `build/` folder with the plugin bundles.

### Watch mode

```bash
npm run watch
```

Rebuilds on file changes while you work.

### Load the plugin locally

1. In the Figma desktop app, open a document.
2. **Quick Actions** → **Import plugin from manifest…**
3. Choose the `manifest.json` produced next to `build/` (project root after build).

### Debugging

Use `console.log` in plugin code. **Quick Actions** → **Open Console** to view logs.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## License

MIT — see [package.json](./package.json) `license` field.

## Repository

https://github.com/Suleiman19/sync-design-tokens-figma
