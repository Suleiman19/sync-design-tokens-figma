# Sync Design Tokens Plugin - PRD

## Product Vision

Make this plugin the most practical way to keep Figma design tokens aligned with code: modern, safe, and fast to operate for real design system teams.

## Background

The plugin currently imports color tokens from a JSON URL and creates/updates color styles. That solved an early need, but modern teams now rely on Variables, modes, broader token types, and safer sync workflows with better observability.

## Product Goals

- Move from style-only import to Variables-first sync.
- Support the token types teams actually use in production design systems.
- Make sync operations reviewable, deterministic, and low-risk.
- Add AI assistance where it removes meaningful manual work.

## Non-Goals

- Building a full token management SaaS.
- Applying opaque AI changes automatically without review.
- Breaking legacy style-based workflows immediately.

## Target Users

- Design system designers managing semantic tokens and themes.
- Design engineers syncing tokens from code repositories.
- Product designers consuming shared tokens in everyday files.

## Prioritized Feature Backlog

Features are ordered by impact-first priority.  
Effort uses t-shirt sizes: `S`, `M`, `L`, `XL`.


| Priority | Feature                                              | Problem It Solves                                                                 | How It Works                                                                                                                                 | Impact / Usefulness                                                                        | Effort |
| -------- | ---------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------ |
| 1        | Variables-first sync (Collections + Modes)           | Style-only output is outdated and cannot represent modern theming workflows well. | Import tokens into Figma Variable Collections and per-mode values (light/dark/brand), with optional style output for backward compatibility. | Highest strategic impact; immediately modernizes the plugin for current Figma workflows.   | L      |
| 2        | Diff preview before apply                            | Teams cannot safely trust bulk imports without seeing exactly what changes.       | Compute and display create/update/remove diff, with optional selective apply.                                                                | Major trust and safety gain; reduces accidental regressions.                               | M      |
| 3        | Canonical token schema + robust parser adapters      | Existing parsing is brittle across token formats and naming patterns.             | Normalize incoming data into a canonical `TokenRecord` model with adapters for common token structures.                                      | Foundation for almost every future feature; fewer failures and less support burden.        | L      |
| 4        | Multi-token type support                             | Color-only import leaves most design system tokens unsynced.                      | Add typography, spacing, radius, opacity, border, and effect/shadow token handling.                                                          | Large day-to-day usefulness increase; makes plugin broadly useful beyond color management. | XL     |
| 5        | Stale token lifecycle controls (keep/archive/remove) | Token drift accumulates because removed source tokens remain in Figma.            | During diff review, flag stale tokens and allow explicit keep/archive/remove actions.                                                        | Prevents long-term entropy and improves library quality.                                   | M      |
| 6        | Source connectors beyond URL                         | URL-only input is limiting for private repos and normal team workflows.           | Add local file upload, GitHub source (repo/path/ref), and optional authenticated fetch.                                                      | Broadens adoption across team setups and reduces friction.                                 | M      |
| 7        | Import diagnostics and reporting UX                  | Users struggle to debug skipped or failed token imports.                          | Show per-token errors, warnings, and final summary (created/updated/skipped/failed).                                                         | Faster troubleshooting, higher confidence, better onboarding.                              | S      |
| 8        | AI schema mapping assistant                          | Real-world token files are inconsistent and costly to map manually.               | AI proposes source-to-canonical mappings and mapping rules; user reviews before apply.                                                       | High leverage for messy legacy inputs and migrations.                                      | L      |
| 9        | AI naming normalization assistant                    | Inconsistent token naming hurts discoverability and maintainability.              | AI suggests normalized names and displays rename preview with explicit approval.                                                             | Improves token hygiene and long-term maintainability.                                      | M      |
| 10       | AI design QA (hardcoded value detection)             | Hardcoded values in files weaken token adoption and consistency.                  | Scan selected frames and suggest token/variable replacements with confidence ranking.                                                        | Strong practical value for governance and design quality.                                  | L      |
| 11       | Legacy style-to-variable migration assistant         | Existing teams fear migration effort and risk.                                    | Analyze local styles, propose migration plan, and apply conversion with migration report.                                                    | Reduces migration barriers; helps existing users upgrade safely.                           | L      |
| 12       | Sync profiles and reusable presets                   | Re-entering source/mapping/settings repeatedly is tedious and error-prone.        | Save reusable sync configurations per project/team.                                                                                          | Good productivity gain for repeat usage and team consistency.                              | M      |


## Core Functional Requirements

- Sync operations must be idempotent for the same source + settings.
- Destructive actions must always require explicit user confirmation.
- AI suggestions must always be reviewable before apply.
- Backward compatibility mode for style-based workflows must be retained.

## Success Metrics

- Increase in active weekly users and repeat sync runs.
- Higher percentage of successful sync runs without manual correction.
- Reduction in token drift and stale values in Figma libraries.
- Growth in Variables/mode adoption among plugin users.

## Key Risks and Mitigations

- Figma API constraints for some token types -> capability matrix + graceful fallback.
- AI recommendation noise -> confidence thresholds + explicit review gating.
- Migration resistance from existing users -> legacy compatibility + guided migration tooling.

## Recommended Build Sequence

1. Variables-first sync
2. Diff preview
3. Canonical schema + parser adapters
4. Multi-token type support
5. Stale token lifecycle controls
6. Source connectors
7. Diagnostics and reporting UX
8. AI schema mapping
9. AI naming normalization
10. AI design QA
11. Legacy migration assistant
12. Sync profiles/presets