# The contrast checks

Twelve checks run on a theme each time you patch it. Eleven measure contrast, and one looks for missing names.

## What they look at

| Check | Compares |
|---|---|
| `metadata_non_empty` | A name, an identifier and three typefaces are there |
| `text_primary_on_bg_canvas` | Text on the page |
| `text_primary_on_bg_surface` | Text on a panel |
| `text_secondary_on_bg_surface` | Second text on a panel |
| `text_muted_on_bg_elevated_aa` | Quiet text on a raised panel |
| `accent_fg_on_accent` | Words on the accent |
| `reason_on_bg_surface_aa` | Reasoning text on a panel |
| `terminal_fg_on_terminal_bg` | Terminal text |
| `chart_tooltip_fg_on_tooltip_bg` | The label on a chart |
| `autonomy_read_only_fg_on_bg` | Read-only badge |
| `autonomy_workspace_fg_on_bg` | Workspace badge |
| `autonomy_unrestricted_fg_on_bg` | Unrestricted badge |

`run_theme_tck` asks for 4.5 to 1, which is level AA for normal text. `run_theme_tck_aaa` asks for 7 to 1, which is level AAA.

## Which themes reach AAA

Only `high-contrast`. This is how many of the twelve the others miss at 7 to 1:

| Theme | Missed |
|---|---|
| `obsidian` | 3 |
| `ferro`, `cobalt` | 4 |
| `cobalt-light` | 5 |
| `ferro-light`, `paper` | 6 |

The main text reaches AAA in all of them.

## What they don’t look at

Passing is a good start, and not proof that your app can be read. Check these yourself:

- **The accent against the page.** An accent in the colour of the page passes, and the button disappears.
- **The line around a field.** `--ui-input-border` reaches less than 1.5 to 1 in every theme except `high-contrast`, and the guidelines ask for 3 to 1 when the line is the only sign of a field. Use `--ui-text-muted` for the line instead.
- **Success, warning, danger and info** as text on a panel. The built-in ones all reach 4.5 to 1. Yours may not.
- **Text on a picture**, and anything you draw with your own colours.
- **Colour as the only sign.** Add a word or a shape for people who can’t tell red from green.

## Measure two colours

```ferro
let ratio: u64 = wcag_contrast_x100(a, b)
```

The answer is times 100, and rounded down. So 449 is never shown as 450.
