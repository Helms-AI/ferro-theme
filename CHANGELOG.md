# Changelog

All notable changes to `Helms-AI/ferro-theme` are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/) and GitFlow (`main` releases, `develop` integration).

## [0.7.1] — 2027-01-02

### Fixed
- Style files work in native programs that depend on another package with its own `Result<Vec<...>, str>`, such as `ferro-ui`. In 0.7.0, such a program stopped or refused a valid style. The WebAssembly module was not affected.
- `ci/dependent.sh` now applies a style in such a program.

### Changed
- This library is checked, tested and released with `ferro-kit` and the shared pipeline, like every other Ferro repository.

## [0.7.0] — 2027-01-02

### Added
- An optional style file, `{author}.{slug}.ferro-style.json` (`@ferro/theme-style@1`), next to a theme package. Its 62 tokens set shadows, overlays, corners, borders, focus, type, motion, icons, interaction states, data ranges, code colors and the full terminal palette. A theme without the file looks the same as before.
- Check a style against its theme with `validate_theme_style_for_package`, and resolve it with `resolve_theme_style`. A style that is invalid, unreadable or meant for another theme is ignored, and the result says why.
- `emit_theme_style_css_vars` writes the style as a separate CSS block. `theme_style_schema_json` generates `schema/theme-style-v1.schema.json`.
- WebAssembly hosts can export `resolve_theme_style_json`, which takes the inputs of `resolve_theme_snapshot_json` plus the style file. Its output has its own contract, `@ferro/theme-style-snapshot@1`. The package schema, snapshots and existing CSS keep the same bytes.

## [0.6.1] — 2027-01-01

### Fixed
- Projects with their own `main()` can depend on this package again. 0.6.0 also compiled the website's `live.ferro` into every dependent, which stopped the build with `invalid redefinition of function 'ferro_user_main'`. Use 0.6.1 instead of 0.6.0.
- CI now builds and runs a small dependent project (`ci/dependent.sh`).

## [0.6.0] — 2027-01-01

### Added
- `accent_text` (`--ui-accent-text`, design token `accent.text`) for accent-colored words and links. It is coral `#ff978b` in the dark `ferro` theme, where the crimson accent reaches only 3.33:1 on raised panels. In the other built-in themes it equals the accent.
- Derive a readable `accent_text` when a patch or package changes the accent, or edits a background so that the old text color no longer fits. The package schema and its 67 fields stay the same, so existing packages and hosts need no change.
- Native snapshots carry `accent_text` next to `tokens`, which still has 67 members.
- Check `accent_text` on the canvas, surface and elevated backgrounds when a patch, package or snapshot is validated.

## [0.5.0] — 2027-01-01

### Added
- Resolve built-ins and installed packages in one WebAssembly call with `resolve_theme_snapshot_json`. Hosts receive all 67 tokens, system accessibility adjustments and separate content and preference revisions.

### Fixed
- Honor explicit chart series and tick colors in ANSI chart tones.
- Check additional text, chart and terminal contrast pairs on package import and snapshot preparation. Apply AAA to high-contrast atom overrides.

## [0.4.0] — 2027-01-01

### Added
- Portable, data-only theme packages (`@ferro/theme-schema@1`) and a generated JSON Schema covering 67 fields. Validate all variants, preserve aliases on export and derive component values from the selected base.
- Typed appearance preferences, shared preference JSON, session and app overrides, system appearance, reduced motion, density and host safe areas. Resolved snapshots carry independent preference and content revisions.
- Native snapshot and catalog preview JSON emitters. Keep the runtime contract at `@ferro/theme@2` with zero host capabilities.

### Fixed
- Reject patches that would lower the built-in high-contrast theme to AA. Check every high-contrast package variant against the AAA threshold.

## [0.3.1] — 2026-12-31

### Added
- Canonical root `package.ferro` manifest (`name: "theme"`, `version: "0.3.1"`, `caps: []`, `deps: []`) so `ferro pkg` resolves `github:Helms-AI/ferro-theme@v0.3.1` directly without sibling workspace paths (`src` is omitted because `ferro test .` / `ferro check .` prefer `package.ferro` over `workspace.ferro` and `pkg_git_path_confined` rejects `"."`, so omitting `src` keeps all 13 tests running while dependency loading with `include_tests: false` skips `tests/*_tests.ferro` and loads only `src/theme/**/*.ferro`).

## [0.3.0] — 2026-12-30

### Added
- **2 Tier-3 `@derive(Copy)` atom token structs (`src/theme/tokens/atom_tokens.ferro`):**
  - `SplitterTheme` (`hairline`, `hover_track`, `active_accent`, `hit_target_px`, `visual_px`) embedded on `AtomThemeTokens.splitter`, wired through `derive_atom_tokens`, `populate_theme_tokens_into` (all 7 built-in providers), `AccentThemePatch` (`active_accent`), `--ui-splitter-*` CSS custom properties, and DTCG `splitter.*` exports.
  - `AutonomyBadgeTheme` (`read_only_fg`, `read_only_bg`, `workspace_fg`, `workspace_bg`, `unrestricted_fg`, `unrestricted_bg`) embedded on `AtomThemeTokens.autonomy_badge`, wired through `derive_atom_tokens`, `populate_theme_tokens_into` (all 7 built-in providers), `--ui-autonomy-*` CSS custom properties, and DTCG `autonomy.*` exports.
- **WCAG 2.1 TCK expansion (`src/theme/engine/wcag_tck.ferro`):** added `autonomy_read_only_fg_on_bg`, `autonomy_workspace_fg_on_bg`, and `autonomy_unrestricted_fg_on_bg` contrast gates (`12/12` AA across all 7 themes, `12/12` AAA on `high-contrast`).

### Fixed
- Upgraded built-in semantic contrast to satisfy the new autonomy-badge WCAG gates across `ferro-light` (`info` `#0369a1` at `5.17:1` on `#e0f2fe`; `warning` `#92400e` at `6.36:1` on `#fef3c7`), `paper` (`warning` `#92400e` at `6.36:1` on `#fef3c7`), and `high-contrast` (`danger` `#ff8a8a` at `7.78:1` on `#330a0a`, AAA).

## [0.2.0] — 2026-12-30

### Added
- **4-level anodized surface ladder & 3-level hairline border ladder:** added `bg_rail` (`--ui-bg-rail`), `border_row` (`--ui-border-row`), and reasoning semantic intent tokens `reason` (`--ui-reason`) + `reason_soft` (`--ui-reason-soft`) across `ThemeTokens`, `SemanticColors`, all 7 built-in providers, CSS emitter, and DTCG exporter.
- **5 Tier-3 precision workstation atom token structs:** `EdgeTabTheme`, `ZoneLockTheme`, `RulerTheme`, `HunkTheme`, and `ReserveTickTheme` embedded in `AtomThemeTokens` with `--ui-edgetab-*`, `--ui-zonelock-*`, `--ui-ruler-*`, `--ui-hunk-*`, and `--ui-reserve-*` CSS custom properties.
- **Pure-TUI terminal overlay mode tokens:** added `overlay_scrim`, `overlay_border`, `dock_edge`, `unpinned_tab_bg`, and `minimized_bar_bg` to `TerminalThemeTokens` plus TrueColor ANSI & CSS custom property emitters.
- **WCAG 2.1 TCK expansion:** added executable `text_muted_on_bg_elevated_aa` and `reason_on_bg_surface_aa` gates (`9/9` AA/AAA checks).
- **CI upgrade:** updated `.github/workflows/ferro.yml` to `ferro-ci-lib.yml@v1.2.0` with `atomic-guard: true` (`ferro-architect` `0.5.0`).

### Fixed
- Upgraded `text_muted` contrast against `bg_elevated` across `ferro-light` (`#475569`, `6.91:1`), `paper` (`#475569`, `6.91:1`), `ferro` (`#8a95aa`, `5.32:1`), and `cobalt` (`#8a9bb8`, `5.44:1`) so all 7 built-in themes pass `text_muted_on_bg_elevated_aa` (`>= 4.5:1`, AAA on `high-contrast`).
- Emitted `$type: "cubicBezier"` in `export_theme_dtcg_json` as a W3C DTCG numeric 4-tuple array `[0.2,0,0,1]` instead of a raw CSS string.

## [0.1.0] — 2026-12-30

### Added
- Standalone brand-neutral `@ferro/theme@2` 3-tier theme engine (`namespace theme;`) with zero UI, renderer, or chart dependencies.
- **Core primitives:** `Rgb`, hex parsing/formatting (`rgb_from_hex6`, `rgb_to_hex`, `push_rgb_hex`), sRGB blending (`rgb_mix`, `rgb_tint`, `rgb_shade`), CSS alpha formatting (`rgb_with_alpha_css`), 24-bit TrueColor ANSI encoders, exact 6-step Newton fifth-root WCAG 2.1 luminance & contrast (`srgb_channel_linear`, `wcag_luminance`, `wcag_contrast_x100`), and zero-vtable `ThemeProvider`, `ThemePatch`, and `DensityStrategy` traits.
- **3-tier token cascade:**
  - Tier 1 primitives (`SpacingScale`, `RadiusScale`, `TypeScale`, `BorderScale`, `ElevationScale`, `MotionScale`, `OpacityScale`).
  - Tier 2 semantic colors (`SemanticColors`, `SemanticColorTriplet`), `DensityTokens` (`Compact`, `Comfortable`, `Touch`), and `SafeAreaTokens` (`macos`, `windows`, `linux`, `web`, `mobile`).
  - Tier 3 component tokens (`AtomThemeTokens`, `AtomThemeOverride`, `ChartThemeTokens`, `TerminalThemeTokens`) composed into unified `ThemeTokens`.
- **7 brand-neutral 1-file theme providers:** `FerroTheme` (`ferro`), `FerroLightTheme` (`ferro-light`), `ObsidianTheme` (`obsidian`), `PaperTheme` (`paper`), `CobaltTheme` (`cobalt`), `CobaltLightTheme` (`cobalt-light`), and `HighContrastTheme` (`high-contrast`, WCAG 2.1 AAA >= 7.0:1).
- **3 1-file density strategies:** `CompactDensity`, `ComfortableDensity`, `TouchDensity`.
- **Engine services:** theme registry, WCAG-gated `ThemePatch` (`FullThemePatch`, `AccentThemePatch`, `RadiusThemePatch`), Tier 1+2+3 CSS custom-property emitter, 24-bit TrueColor ANSI emitter for UI/Charts/Terminals, W3C DTCG JSON exporter (`export_theme_dtcg_json`), and executable WCAG 2.1 AA/AAA TCK (`run_theme_tck`, `run_theme_tck_aaa`, `audit_atom_override_contrast`).
