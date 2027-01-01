# The seven themes

Four dark themes and three light ones. They share the same sizes and typefaces, and differ in colour.

| Name | Looks like | Accent |
|---|---|---|
| `ferro` | Near-black steel | Crimson `#dc2626` |
| `ferro-light` | Pale steel | Crimson `#b91c1c` |
| `obsidian` | Blue-black | Sky blue `#38bdf8` |
| `paper` | White | Royal blue `#1d4ed8` |
| `cobalt` | Midnight navy | Light blue `#60a5fa` |
| `cobalt-light` | Ice blue | Deep blue `#1647ac` |
| `high-contrast` | Pure black | Yellow `#ffd400` |

[See them on the front page](/#themes). Choose one and the whole page wears it.

## Get one by name

```ferro
let t: ThemeTokens = resolve_theme_by_id("paper")
```

**Check the spelling.** An unknown name gives you `ferro`, with no error. To check first:

```ferro
if !is_official_theme_id(name) { return 1u8 }
```

`list_official_theme_ids()` returns all seven names, for a settings menu.

## Let people choose

Write one block for each theme, each with its own selector:

```ferro
let paper: ThemeTokens = resolve_theme_by_id("paper")
let css: str = ""
push_theme_css_vars(mut css, "[data-theme=\"paper\"]", mut paper)
```

Then set `data-theme` on your page’s `html` element.

## For people who need more contrast

`high-contrast` is the only theme that passes the checks at 7 to 1, which is level AAA. It also has thicker borders and a thicker focus ring. Offer it in your settings, or choose it when the system asks for more contrast:

```css
@media (prefers-contrast: more) { /* the values of high-contrast */ }
```
