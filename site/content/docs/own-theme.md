# Make a whole theme

Start from one of the seven, change what you need, and give it a name.

## Write it

```ferro
@derive(Copy)
pub struct HarbourTheme {
    pub tag: u8,
}

impl ThemeProvider for HarbourTheme {
    fn theme_id(self) -> str { "harbour" }
    fn tokens(self) -> ThemeTokens {
        let t: ThemeTokens = resolve_theme_by_id("cobalt")
        t.id = "harbour"
        t.name = "Harbour"
        t.bg_canvas = Rgb { r: 8u8, g: 20u8, b: 28u8 }
        let accent: Rgb = Rgb { r: 94u8, g: 234u8, b: 212u8 }
        let words: Rgb = Rgb { r: 4u8, g: 20u8, b: 24u8 }
        AccentThemePatch.new(accent, words).patch_tokens(t)
    }
}
```

**Set the accent with a patch, as above.** If you write `t.accent = …` instead, the divider, the tab edge, the chart and the terminal keep the accent of the theme you started from.

The same is true for other colours that parts copy. If you change `bg_rail`, for example, look at the tabs as well.

## Test it

The name inside the theme must match `theme_id`, or the first check fails. Keep a test beside it:

```ferro
test "harbour can be read" {
    let rep: ThemeTckReport = run_theme_tck(HarbourTheme { tag: 1u8 })
    assert rep.ok
}
```

```sh
ferro test .
```

Use `run_theme_tck_aaa` to ask for 7 to 1.

## Use it

Your theme works wherever a built-in one does:

```ferro
let css: str = emit_theme_css_vars(HarbourTheme { tag: 1u8 }.tokens())
```

For shadows, larger corners, code colours and more, [add a style file](style).

`resolve_theme_by_id` only knows the seven built-in names, so call your own type directly.
