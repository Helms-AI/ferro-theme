# Changelog

All notable changes to `Helms-AI/ferro-theme` are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/) and GitFlow (`main` releases, `develop` integration).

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
