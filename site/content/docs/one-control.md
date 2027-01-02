# Change a single control

Give one button its own look, and leave the theme as it is.

```ferro
let pay: AtomThemeOverride = AtomThemeOverride.none()
    .with_bg(Rgb { r: 22u8, g: 101u8, b: 52u8 })
    .with_fg(Rgb { r: 255u8, g: 255u8, b: 255u8 })
    .with_radius(8u32)
    .with_padding(16u32, 10u32)
let style: str = emit_atom_override_inline_css(pay)
```

Put the result in the control’s `style` attribute:

```css
--ui-atom-bg:#166534;background:#166534;--ui-atom-fg:#ffffff;color:#ffffff;--ui-atom-radius:8px;border-radius:8px;padding:10px 16px;
```

## Check it

```ferro
let rep: ThemeTckReport = audit_atom_override_contrast(resolve_theme_by_id("paper"), pay)
```

This one reaches 7.13 to 1. **Nothing checks it for you**: `emit_atom_override_inline_css` writes whatever you ask for.

## What you can set

`with_bg`, `with_fg`, `with_border`, `with_accent`, `with_radius`, `with_border_width`, `with_padding`, `with_font_size`, `with_font_weight`, `with_focus_ring` and `with_opacity_disabled`.

A size of 0 means “not set”. So you can’t use this to ask for square corners or no padding.

## Use it rarely

If several controls need the same change, change the theme: [the accent](accent), or [the corners](roundness).
