# Add depth with a style file

An optional second file sets shadows, corners, type, motion, code colours and the full terminal palette.

A [theme file](https://github.com/Helms-AI/ferro-theme/blob/main/examples/midnight.ferro-theme.json) sets 67 colours, sizes and fonts. A style file adds 62 more values on top. Leave it out, and the theme looks as it always did.

## Write it

Save the file next to the theme, with the same author and name:

- `ada.midnight.ferro-theme.json`
- `ada.midnight.ferro-style.json`

```json
{
  "schema_version": 1,
  "contract_id": "@ferro/theme-style@1",
  "id": "midnight",
  "version": "1.0.0",
  "variants": [
    {
      "mode": "light",
      "tokens": {
        "shadow_color": "#1e3a8a",
        "shadow_strength": 14,
        "radius_lg": 20,
        "link": "{accent}",
        "code_keyword": "#6d28d9"
      }
    }
  ]
}
```

- **`id` and `version` must match the theme file.** When you release a new version of the theme, change both files.
- **Use one variant for each mode**, and only modes that the theme has.
- **Every token is optional.** A token that you leave out keeps the theme's look.
- **A name in braces copies another value.** It can be a token in the same variant, or one of the 67 theme values, such as `"{accent}"`. Both must be of the same kind.

## Check it

```ferro
match validate_theme_style_for_package(style_source, package) {
    .Ok(style) => save(export_theme_style_json(style)),
    .Err(reason) => show(reason),
}
```

This checks every variant against its theme. A registry should refuse a style that fails in any of them. An app checks only the variant in use.

`validate_theme_style_json` checks the file alone, so it can't measure contrast.

An editor can use the [JSON Schema](https://github.com/Helms-AI/ferro-theme/blob/main/schema/theme-style-v1.schema.json), or `theme_style_fields()` and `theme_style_choices(key)`.

## Use it

Resolve the theme first, then its style:

```ferro
let style: ThemeStyleSnapshot = resolve_theme_style(snapshot, Option<ThemePackage>.Some(package), style_source)
let css: str = emit_theme_css_vars(snapshot.tokens)
css.push(emit_theme_style_css_vars(snapshot.tokens, style.tokens))
```

Put the style block after the theme block, because it repeats some names, such as `--ui-shadow-md`.

A bad style file never breaks the theme. The theme keeps its own look, and `style.status` says what happened:

| Status | Meaning |
|---|---|
| `none` | There is no style file, or it has no variant for this mode |
| `applied` | The style is in use |
| `mismatch` | The file belongs to another theme or version, or has a mode that the theme lacks |
| `invalid` | The file breaks a rule |
| `contrast-failed` | Something could not be read, or a data range is out of order |

`style.reason` gives the details in words.

## All 62 tokens

| Group | Tokens | Values | Without the token |
|---|---|---|---|
| Shadow | `shadow_color` | colour | the built-in shadow colour |
| | `shadow_strength` | 0 to 100 | 52 in dark, 12 in light |
| Overlay | `overlay_bg`, `overlay_border` | colour | `bg_elevated`, `border_strong` |
| Scrim | `scrim_color`, `scrim_opacity_percent` | colour; 20 to 80 | black, 58 |
| Corners | `radius_md`, `radius_lg`, `radius_xl` | 0 to 48 | 2, 3 and 4 times `radius_sm` |
| Borders | `border_width_px` | 0 to 4 | the theme's width |
| Focus | `focus_ring_width_px`, `focus_ring_offset_px` | 2 to 4; 0 to 4 | the theme's width, 2 |
| Type sizes | `body_size_px`, `caption_size_px` | 12 to 18; 11 to 15 | 14, 12 |
| | `code_size_px`, `heading_size_px` | 11 to 18; 16 to 32 | 12, 20 |
| Type weights | `heading_weight`, `label_weight` | 400 to 800, in hundreds | 600 in dark or 700 in light; 500 |
| Line height | `body_line_height_percent` | 130 to 180 | the line height of the chosen density |
| | `heading_line_height_percent` | 100 to 150 | 120 |
| Letter spacing | `heading_tracking` | `tight`, `normal`, `wide` | `normal` |
| Icons | `icon_stroke_percent`, `icon_caps` | 100 to 250; `round`, `square` | 150, which is 1.5 pixels; `round` |
| Disabled | `disabled_opacity_percent` | 40 to 80 | 52 |
| Press | `press_scale_percent` | 95 to 100 | 100, so nothing moves |
| Motion | `motion_easing` | `cubic-bezier(x1, y1, x2, y2)` | the theme's curve |
| Interaction | `hover_bg`, `pressed_bg`, `selected_bg`, `selected_fg`, `link`, `link_visited` | colour | worked out from the theme |
| Data ranges | `chart_sequential_1` to `_5`, `chart_diverging_1` to `_5` | colour | worked out from the theme |
| Code | `code_keyword`, `code_string`, `code_comment`, `code_type`, `code_function`, `code_number` | colour | the theme's terminal colours |
| Changes | `diff_added`, `diff_added_bg`, `diff_removed`, `diff_removed_bg` | colour | the success and danger colours |
| Terminal | `terminal_ansi_black`, `terminal_ansi_white`, and `terminal_ansi_bright_` with `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white` | colour | worked out from the theme |

- **Shadow strength** is the opacity of the medium shadow, in percent. The other three shadows change with it.
- **A curve** has x values from 0 to 1 and y values from -1 to 2, with at most three decimals.
- **Reduced motion always wins.** Press scale is then 100, and movements still take no time.

## What is checked

Text needs 4.5 to 1, or 7 to 1 in high contrast. Only the pairs that your file changes are checked.

| Text | On |
|---|---|
| The theme's main text | `hover_bg`, `pressed_bg`, `overlay_bg` |
| The theme's second text | `overlay_bg` |
| `selected_fg` | `selected_bg` |
| `link`, `link_visited` | the page, panels and raised panels |
| `link` | `overlay_bg` |
| Code colours | the terminal and panels |
| `diff_added`, `diff_removed` | their own backgrounds |
| Terminal colours | the terminal |

- **Black on a dark terminal, and white on a light one**, match the background by nature. They aren't checked.
- **Bright black** needs 3 to 1.
- **The sequential range** must get steadily lighter or steadily darker. If you change it, set all five colours.
- **In the diverging range**, 3 is the middle. Colours 1 and 5 each need 1.5 to 1 against it.

If you set only one half of a pair, such as `selected_bg`, the engine fits the other half to it.

## Where each part of a design system goes

This table follows the sections of Ferro Designer.

| Design system section | Theme or style token | Not included, and why |
|---|---|---|
| Surfaces | `bg_canvas`, `bg_surface`, `bg_elevated`, `overlay_bg`, `overlay_border` | |
| Shadows and scrim | `shadow_color`, `shadow_strength`, `scrim_color`, `scrim_opacity_percent` | |
| Corner radius | `radius_sm`, `radius_md`, `radius_lg`, `radius_xl` | |
| Spacing | `space_xs` to `space_xl` | |
| Borders | `border_strong`, `border_width_px` | |
| Interaction states | `focus_ring`, `focus_ring_width_px`, `focus_ring_offset_px`, `hover_bg`, `pressed_bg`, `selected_bg`, `selected_fg`, `press_scale_percent`, `disabled_opacity_percent`, `link`, `link_visited` | Hover opacity: `hover_bg` replaces it. Skeleton timing: it belongs to the component |
| Typography | `font_sans`, `font_mono`, `font_display`, `body_size_px`, `caption_size_px`, `code_size_px`, `heading_size_px`, `heading_weight`, `label_weight`, `body_line_height_percent`, `heading_line_height_percent`, `heading_tracking` | Upper case and equal-width numbers: they are rules for content |
| Motion | `dur_fast_ms`, `dur_med_ms`, `dur_slow_ms`, `motion_easing` | Springs and choreography: each belongs to one animation. Reduced motion: the person using the app decides |
| Iconography | `icon_stroke_percent`, `icon_caps` | |
| Data colours | `chart_series_1` to `chart_series_8`, `chart_sequential_1` to `chart_sequential_5`, `chart_diverging_1` to `chart_diverging_5`, `chart_axis`, `chart_grid` | |
| Code and terminal | `code_keyword` to `code_number`, `diff_added` to `diff_removed_bg`, `terminal_ansi_red`, `terminal_ansi_black` to `terminal_ansi_bright_white` | |
| Density | | The person using the app decides |
| Layout grid and breakpoints | | The app's layout depends on them, not its look |
| Layers (z-index) | | Another order could hide parts of an app |
| Hit targets and guardrails | | They keep an app usable, so a theme can't weaken them |
| Components, principles and copy rules | | They aren't values that a theme can carry |

## Names in CSS

The block repeats `--ui-shadow-*`, `--ui-radius-md` to `-xl`, `--ui-surface-radius`, `--ui-border-w` and the border widths of controls, `--ui-focus-ring-w`, `--ui-opacity-disabled` and `--ui-ease`. These names are new:

- `--ui-overlay-bg`, `--ui-overlay-border`, `--ui-scrim`
- `--ui-focus-ring-offset`, `--ui-press-scale`
- `--ui-body-size`, `--ui-caption-size`, `--ui-code-size`, `--ui-heading-size`
- `--ui-heading-weight`, `--ui-label-weight`, `--ui-body-line-height`, `--ui-heading-line-height`, `--ui-heading-tracking`
- `--ui-icon-stroke`, `--ui-icon-caps`
- `--ui-hover-bg`, `--ui-pressed-bg`, `--ui-selected-bg`, `--ui-selected-fg`, `--ui-link`, `--ui-link-visited`
- `--ui-code-*`, `--ui-diff-*`, `--ui-chart-seq-1` to `-5`, `--ui-chart-div-1` to `-5`
- `--ui-term-black`, `--ui-term-white`, `--ui-term-bright-*`

Without a style file, the block holds the theme's own look. So always append it, and the new names always exist.
