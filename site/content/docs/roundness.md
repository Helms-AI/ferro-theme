# Rounder or sharper corners

One number sets every corner in the theme.

```ferro
let soft: Result<ThemeTokens, ThemeTckReport> = apply_theme_patch(PaperTheme.new(), RadiusThemePatch.new(6u32))
```

The other sizes are multiples of it:

| Value | With 6 | Used for |
|---|---|---|
| `--ui-radius-sm` | 6px | Buttons, fields, badges, tabs |
| `--ui-radius-md` | 12px | Panels |
| `--ui-radius-lg` | 18px | Large panels |
| `--ui-radius-xl` | 24px | Dialogs |

Use `0u32` for square corners. The built-in themes use 4, and `high-contrast` uses 2.

## Change the colour and the corners

Apply one patch, then the next. A theme [of your own](own-theme) works as the start:

```ferro
let square: Result<ThemeTokens, ThemeTckReport> = apply_theme_patch(HarbourTheme { tag: 1u8 }, RadiusThemePatch.new(0u32))
```
