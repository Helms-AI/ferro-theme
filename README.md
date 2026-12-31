# Ferro Theme (`@ferro/theme@2`)

Standalone, **100% pure-Ferro**, brand-neutral 3-tier theme engine for the Ferro UI ecosystem (`namespace theme;`).

Zero UI, renderer, chart, or OS host dependencies — Layer 0 foundation shared acyclically by `ferro-ui`, `ferro-charts`, `ferro-designer`, and Ferro applications.

## 3-Tier Token Cascade

1. **Tier 1 — Primitives (`src/theme/tokens/primitives.ferro`):** `SpacingScale`, `RadiusScale`, `TypeScale`, `BorderScale`, `ElevationScale`, `MotionScale`, `OpacityScale`.
2. **Tier 2 — Semantics (`src/theme/tokens/`):** `SemanticColors` (4-level anodized surface ladder `bg_canvas`/`bg_rail`/`bg_surface`/`bg_elevated`, 3-level hairline border ladder `border_row`/`border_subtle`/`border_strong`, semantic intent + `reason`/`reason_soft`), `SemanticColorTriplet`, `DensityTokens` (`Compact`, `Comfortable`, `Touch`), and `SafeAreaTokens` (`macos`, `windows`, `linux`, `web`, `mobile`).
3. **Tier 3 — Components (`src/theme/tokens/`):**
   - `AtomThemeTokens` (`ButtonTheme`, `InputTheme`, `BadgeTheme`, `ToggleTheme`, `DividerTheme`, `PickerTheme`, `ProgressTheme`, `SurfaceTheme`, `FocusTheme`, `TypographyTheme`, `EdgeTabTheme`, `ZoneLockTheme`, `RulerTheme`, `HunkTheme`, `ReserveTickTheme`, `SplitterTheme`, `AutonomyBadgeTheme`) + compact per-instance `AtomThemeOverride`.
   - `ChartThemeTokens` (8-stop categorical palette, grid, axis, tick, tooltip chrome).
   - `TerminalThemeTokens` (surface, cursor, selection, semantic TrueColor ANSI slots, plus overlay mode tokens `overlay_scrim`, `overlay_border`, `dock_edge`, `unpinned_tab_bg`, `minimized_bar_bg`).

## Built-In Brand-Neutral Theme Providers

Strictly 1 provider per file under `src/theme/providers/`:

| ID | Provider | Mode | Contrast Gate |
| --- | --- | --- | --- |
| `ferro` | `FerroTheme` | Dark | WCAG 2.1 AA (`>= 4.5:1`, 12/12 checks) |
| `ferro-light` | `FerroLightTheme` | Light | WCAG 2.1 AA (`>= 4.5:1`, 12/12 checks) |
| `obsidian` | `ObsidianTheme` | Dark | WCAG 2.1 AA (`>= 4.5:1`, 12/12 checks) |
| `paper` | `PaperTheme` | Light | WCAG 2.1 AA (`>= 4.5:1`, 12/12 checks) |
| `cobalt` | `CobaltTheme` | Dark | WCAG 2.1 AA (`>= 4.5:1`, 12/12 checks) |
| `cobalt-light` | `CobaltLightTheme` | Light | WCAG 2.1 AA (`>= 4.5:1`, 12/12 checks) |
| `high-contrast` | `HighContrastTheme` | Dark | WCAG 2.1 AAA (`>= 7.0:1`, 12/12 checks) |

Custom brand themes plug in externally via `impl ThemeProvider` or WCAG-gated `apply_theme_patch`.

## Engine Services (`src/theme/engine/`)

- **Registry (`registry.ferro`):** `resolve_theme_by_id`, `resolve_theme_into`, `list_official_theme_ids`, `is_official_theme_id`, `resolve_density_by_id`.
- **WCAG-Gated Patching (`patch.ferro`):** `FullThemePatch`, `AccentThemePatch`, `RadiusThemePatch`, `apply_theme_patch`.
- **CSS Custom Properties (`css_emitter.ferro`):** `emit_theme_css_vars` / `push_theme_css_vars` (Tier 1 + 2 + 3 `--ui-*`, `--ui-bg-rail`, `--ui-border-row`, `--ui-reason*`, `--ui-btn-*`, `--ui-input-*`, `--ui-badge-*`, `--ui-toggle-*`, `--ui-edgetab-*`, `--ui-zonelock-*`, `--ui-ruler-*`, `--ui-hunk-*`, `--ui-reserve-*`, `--ui-splitter-*`, `--ui-autonomy-*`, `--ui-chart-*`, `--ui-term-*`), `emit_density_css_vars`, `emit_safe_area_css_vars`.
- **24-Bit TrueColor ANSI (`ansi_emitter.ferro`):** UI, chart series/tone (`chart_tone_truecolor_ansi`), terminal, and pure-TUI overlay mode TrueColor helpers.
- **W3C DTCG JSON Export (`dtcg_exporter.ferro`):** `export_theme_dtcg_json` (`$type` / `$value` across `primitive`, `semantic`, and `component`, including numeric `[0.2,0,0,1]` `cubicBezier`).
- **Executable WCAG 2.1 TCK (`wcag_tck.ferro`):** `run_theme_tck` (12-gate AA), `run_theme_tck_aaa` (12-gate AAA), `audit_atom_override_contrast`.

## Verification

```sh
ferro-architect audit-atomic --json .
ferro check --json .
CI=true ferro test .
node .rules/sync.mjs --check
```
