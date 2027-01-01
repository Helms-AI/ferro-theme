# Use your brand colour

Change the accent, and ten values follow. The change is refused if people couldn’t read the words on it.

## Change it

```ferro
let blue: Rgb = Rgb { r: 29u8, g: 78u8, b: 216u8 }
let white: Rgb = Rgb { r: 255u8, g: 255u8, b: 255u8 }
match apply_theme_patch(FerroTheme.new(), AccentThemePatch.new(blue, white)) {
    .Ok(t) => { std.sys.Stdio.write_out(emit_theme_css_vars(t)) },
    .Err(rep) => { return 1u8 },
}
```

The first colour is the accent. The second is the colour of the words on it.

To read a colour from text, use `rgb_from_hex6("#1d4ed8")`. It returns an `Option`, so you decide what happens when the text isn’t a colour.

## What follows

| Value | Where you see it |
|---|---|
| `--ui-accent` | Main button |
| `--ui-accent-soft` | Chosen row |
| `--ui-focus-ring` | Field with focus |
| `--ui-edgetab-edge` | Edge of the open tab |
| `--ui-reserve-fill` | Progress |
| `--ui-splitter-active` | Divider while you drag it |
| `--ui-chart-s1` | First line of a chart |
| `--ui-term-cursor` | Terminal cursor |
| `--ui-term-selection` | Selected text in a terminal |
| `--ui-term-dock-edge` | Edge of a docked terminal |

The two soft ones are mixed for you: nearly black in a dark theme, nearly white in a light one. The colours for success, warning and danger don’t change.

## When it’s refused

White words on pure yellow reach 1.07 to 1, and need 4.5. You have two ways out:

- **Use dark words.** Yellow, orange and light green nearly always need them.
- **Use a darker shade.** `rgb_shade(color, 30u32)` mixes in 30% black.

You can [try both on the front page](/#change).

To show the reason in your own program, read the report:

```ferro
.Err(rep) => {
    let i: u64 = 0u64
    while i < rep.checks.len() {
        if !rep.checks[i].passed {
            std.sys.Stdio.write_out(rep.checks[i].name)
        }
        i = i + 1u64
    }
}
```

`measured_x100` and `required_x100` hold the numbers, times 100. So 450 means 4.5 to 1.

## Look at it yourself as well

The check compares the accent with the words on it, and not with the page behind it. An accent in the same colour as your page passes, and your button disappears. [What the checks miss](contrast#what-they-don-t-look-at)
