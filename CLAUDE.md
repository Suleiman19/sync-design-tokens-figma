# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # Install dependencies (requires Node 22+)
npm run build     # Type-check and build plugin to build/
npm run watch     # Watch mode for development
```

No lint or test scripts are configured.

To use the plugin locally: open Figma desktop → Quick Actions → "Import plugin from manifest" → select the generated `manifest.json`. View logs via Quick Actions → "Open Console".

## Architecture

This is a **Figma plugin** that syncs color design tokens from an external JSON URL into Figma paint styles.

### Dual-thread model

Figma plugins run in two isolated threads:

- **`src/ui.tsx`** (UI thread) — Preact form; takes a URL and naming convention from the user, fetches JSON in-browser, then sends the parsed data to the main thread via `emit('FETCH_JSON', casing, tokenData)`
- **`src/main.ts`** (main/sandbox thread) — Listens for `FETCH_JSON`; drives the full token import pipeline; has access to the Figma API

### Token import pipeline (`src/tokenHandler.ts`)

```
raw JSON
  → flattenJsonObject()        # nested → dot-notation keys
  → formatTokens(data, casing) # strip ".value"/prefix, apply naming convention
  → updateExistingStyles()     # diff against current Figma paint styles, patch changed colors
  → createPaintstyles()        # create new paint styles for unmatched tokens
```

### Key files

| File | Role |
|------|------|
| `src/main.ts` | Plugin entry; registers `on('FETCH_JSON', ...)` handler |
| `src/ui.tsx` | UI component; fetches JSON, emits to main |
| `src/tokenHandler.ts` | Core business logic for all token operations |
| `src/utils.ts` | `flattenJsonObject`, `getRgbColor`, `isValidURL`, `isValidHexColor` |
| `src/variableFormatter.ts` | Naming converters: camelCase, kebab-case, PascalCase, snake_case |
| `src/types.ts` | `Token` and `FetchJsonHandler` types |

### Build output

`manifest.json` and `build/` are **auto-generated** — do not edit them directly. Both are git-ignored.

### Current scope

Only **color tokens** (hex values) are supported. Typography, spacing, and other token types are not implemented. `src/fetchJson.ts` is an unfinished stub and is unused.
