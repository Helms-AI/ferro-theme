---
description: "Repository scope, boundaries, and verification gates for Helms-AI/ferro-theme."
mode: always
priority: 50
---

# Repo Scope: `Helms-AI/ferro-theme` (Standalone Brand-Neutral `@ferro/theme@2` Engine)

- **Owns:** Pure-Ferro Layer 0 theme engine (`namespace theme;`, `@ferro/theme@2`): sRGB color primitives, exact Newton WCAG 2.1 luminance & AA/AAA contrast math, 3-tier token cascade (Primitives -> Semantics/Density/SafeArea -> Atom/Chart/Terminal tokens + `AtomThemeOverride`), 7 brand-neutral 1-file theme providers (`ferro`, `ferro-light`, `obsidian`, `paper`, `cobalt`, `cobalt-light`, `high-contrast`), 3 1-file density strategies, WCAG-gated `ThemePatch`, Tier 1+2+3 CSS custom-property emitter, 24-bit TrueColor ANSI emitter, W3C DTCG JSON exporter, and executable WCAG 2.1 AA/AAA TCK.
- **Excludes:** Zero compiler/runtime code (`Helms-AI/ferro`), zero UI controls/renderers/templates (`Helms-AI/ferro-ui`), zero chart renderers (`Helms-AI/ferro-charts`), zero OS host bindings (`Helms-AI/ferro-plugger`), zero org-specific brand presets baked into public core.
- **Naming:** Abstraction- and domain-driven naming only — zero `gof`/`eip`/vendor identifiers anywhere; keep `priv fn` names uniquely prefixed (`th_*`) for clean cross-repo workspace composition.
- **Verification:** `node .rules/sync.mjs --check`, `ferro check --json .`, `CI=true ferro test .`, and `workflow-policy-guard.mjs --dir .github/workflows --profile lib --json`.
