# Sync Design Tokens Plugin - PRD

## Product Vision

Make this plugin the most **trustworthy, low-drama way** to keep Figma aligned with code-backed design tokens: **Variables-first**, **reviewable**, and **safe to run in production**.

## Positioning and Competitive Context

Many Figma plugins overlap with “tokens ↔ Figma” workflows:

- **Tokens Studio** is a broad token management surface (tokens + variables, import/export, themes/modes, ecosystem depth). See [Variables and Tokens Studio](https://docs.tokens.studio/figma/variables-overview).
- **Variables-focused utilities** (e.g. import/export/swap variables) emphasize variable operations, conflict handling, and local processing. Example: [Variables Studio](https://www.plugcamp.com/variables-studio).
- **Narrow importers** solve one job (JSON in/out, mode injection, format conversion) but rarely own end-to-end *team trust* for repeated sync.

**Strategic implication:** competing on “we also import variables” is crowded. The strongest differentiated wedge is:

- **Production-grade sync**: deterministic behavior, excellent diffs, policy guardrails, auditability, and operational clarity—especially for teams that already generate tokens in code and need Figma to stay honest.

**Non-compete (explicit):** do not try to become a full token authoring/management platform inside Figma.

## Background

The plugin currently imports color tokens from a JSON URL and creates/updates **color styles**. That solved an early need, but modern teams rely on **Variables**, **modes**, broader token types, and **repeatable sync** with clear review and diagnostics.

## Product Goals

- **Variables-first** sync as the default path; styles remain optional for compatibility.
- **Trust-first sync UX**: preview diffs, explain failures, and prevent accidental breakage.
- **Deterministic operations**: same source + settings should yield predictable outcomes.
- **Breadth where it matters**: support real token ecosystems without becoming a kitchen-sink token editor.
- **AI where it increases decision quality** (mapping, risk explanation, cleanup), not opaque bulk edits.

## Non-Goals

- Building a full token management SaaS.
- Auto-applying AI changes without explicit review.
- Forcing immediate abandonment of style-based workflows.

## Target Users

- Design system designers maintaining semantic tokens and themes.
- Design engineers syncing tokens from code repositories.
- Product designers consuming shared tokens in everyday files.

## Prioritized Feature Backlog

Features are ordered by **impact-first priority** for the chosen positioning (trusted sync engine).  
Effort uses t-shirt sizes: `S`, `M`, `L`, `XL`.

| Priority | Feature | Problem It Solves | How It Works | Impact / Usefulness | Effort |
| --- | --- | --- | --- | --- | --- |
| 1 | Variables-first sync (Collections + Modes) | Style-only output cannot represent modern theming; competitors already cover variables broadly—this is table stakes for relevance. | Import into Variable Collections with per-mode values; optional paint style generation for legacy workflows. | Unlocks the primary modern workflow; required foundation for differentiation on top. | L |
| 2 | Diff preview + selective apply | Bulk imports without review destroy trust; many tools advertise preview—yours must be best-in-class for clarity. | Show create/update/remove with selective application and explicit confirmations for destructive changes. | Highest leverage trust feature; reduces regressions and support burden. | M |
| 3 | Deterministic sync engine + stable identity rules | Teams need repeatability; re-imports should not create duplicates or surprise renames. | Define stable keys (token path / explicit IDs), normalization rules, and merge strategy for renames. | Core “production sync” moat; reduces long-term entropy. | L |
| 4 | Canonical token schema + parser adapters | Real token JSON is inconsistent; brittle parsing makes the plugin look unreliable. | Normalize inputs into `TokenRecord` with adapters (Style Dictionary-ish shapes, nested maps, `$value` patterns, etc.). | Unlocks consistent diffs, diagnostics, and multi-type expansion. | L |
| 5 | Policy-based guardrails (break-glass rules) | Even with previews, teams need automated stops for dangerous changes. | User-defined policies: block deletes, cap color delta, require review for renames, restrict target collections, etc. | Strong enterprise differentiator vs “import utilities.” | M |
| 6 | Sync run report + audit artifact | Operational teams need to know what happened and prove it later. | Exportable summary (and optional machine-readable report) per run: counts, diffs, policy violations, failures. | Makes the plugin workflow-compatible with design ops / release processes. | S |
| 7 | Import diagnostics UX (per-token errors) | Failed imports without actionable reasons lead to abandonment. | Per-token error reasons, grouping, fix hints; final summary totals. | Faster troubleshooting; better onboarding. | S |
| 8 | Stale token lifecycle controls | Source-of-truth removes tokens; Figma libraries drift if stale tokens remain. | During diff: keep/archive/remove with explicit confirmation and preview of impact. | Prevents long-term library rot. | M |
| 9 | Multi-token type support | Color-only leaves most systems partially represented. | Typography, spacing, radius, opacity, border, effects—mapped to Variables (and styles where needed). | Large usefulness jump; intentionally after trust/diagnostics foundations. | XL |
| 10 | Source connectors beyond URL | Private repos and local artifacts are normal; URL-only is friction. | Local file upload, GitHub path/ref fetch, optional auth headers/tokens. | Reduces workarounds; improves adoption in real org setups. | M |
| 11 | AI schema mapping assistant | Messy legacy token files are expensive to map by hand. | Propose mapping to canonical schema; user edits rules; then deterministic sync applies. | High leverage for migrations; keep reviewable. | L |
| 12 | AI semantic risk assistant (diff explanation) | Large token changes are hard to reason about; teams want “what broke?” | Summarize high-risk diffs (contrast/semantic shifts), link to affected tokens; never auto-apply. | Differentiates vs dumb importers; builds trust. | M |
| 13 | AI design QA (hardcoded value detection) | Tokens don’t matter if frames don’t use them. | Scan selection/page; suggest variable bindings with confidence + preview. | Strong adoption/governance value; complements sync. | L |
| 14 | Legacy style-to-variable migration assistant | Many teams still have style-heavy libraries. | Propose migration plan from local styles to variables; apply with rollback-friendly reporting. | Helps existing users upgrade without a big-bang rework. | L |
| 15 | Sync profiles and reusable presets | Repeated configuration is error-prone at scale. | Save source + mapping + policies + targets as named profiles. | Quality-of-life for repeat users and teams. | M |

## Explicitly Deprioritized / Removed From Core Backlog

These are valuable but **not** the primary wedge for differentiation, or they overlap with full token platforms:

- **AI naming normalization as a headline feature**: still useful, but easy to duplicate and secondary to policy + deterministic identity + mapping UX. Fold into schema/mapping flows later rather than prioritizing early.
- **“Be another Tokens Studio”**: broad token authoring + deep token typing ecosystem is a different product category.

## Core Functional Requirements

- Sync operations must be **idempotent** for the same source + settings + identity rules.
- Destructive actions must require **explicit** confirmation and appear in the diff preview.
- AI suggestions must be **reviewable** and **non-destructive by default**.
- Provide a **compatibility path** for paint-style workflows until users migrate.

## Success Metrics

- Increase in weekly active usage and repeat sync runs (habit formation).
- Higher percentage of runs completed without manual correction (“clean runs”).
- Reduction in stale/orphaned tokens after repeated syncs.
- Faster time-to-recover from import failures (diagnostics quality).

## Key Risks and Mitigations

- **Category overlap with mature plugins** → win on trust ops: diff quality, policies, determinism, audit reports.
- **Figma API constraints by token type** → publish a capability matrix; graceful degradation; clear messaging.
- **AI trust issues** → always paired with preview + policies; no silent apply.

## Recommended Build Sequence

1. Variables-first sync
2. Diff preview + selective apply
3. Deterministic identity + merge rules
4. Canonical schema + parser adapters
5. Policy guardrails
6. Sync run report / audit artifact
7. Diagnostics UX
8. Stale token lifecycle controls
9. Multi-token type support
10. Source connectors
11. AI schema mapping
12. AI semantic risk assistant
13. AI design QA
14. Legacy migration assistant
15. Sync profiles/presets
