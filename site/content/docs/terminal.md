# Use it in a terminal

Get the same colours as escape codes, for a command-line program.

```ferro
let t: ThemeTokens = resolve_theme_by_id("ferro")
std.sys.Stdio.write_out(ansi_paint(t.accent, "Loaves ready"))
```

This writes the words in the accent colour, and then resets it:

```text
\e[38;2;220;38;38mLoaves ready\e[0m
```

## Useful functions

| Function | Gives you |
|---|---|
| `ansi_paint(color, text)` | Coloured text, with a reset at the end |
| `ansi_paint_bg(color, background, text)` | The same, with a background |
| `ui_accent_ansi(t)` | The code for the accent, without a reset |
| `terminal_ansi_color(t, "green")` | A terminal colour by name |
| `chart_series_truecolor_ansi(t, 0u64)` | The colour of a chart line |
| `ansi_reset()` | Back to normal |

## Before you use colour

- These are 24-bit codes. An old terminal shows the wrong colour, or strange characters. The package doesn’t check for you.
- Leave the codes out when the output goes to a file, or when `NO_COLOR` is set. That is also your program’s job.
- You don’t know the background of somebody’s terminal. A colour from a dark theme can vanish on white. Set the background too, or use colour only as an extra.
