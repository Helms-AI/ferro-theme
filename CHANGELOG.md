# Changelog

All notable changes to `Helms-AI/ferro-theme` are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/) and GitFlow (`main` releases, `develop` integration).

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
