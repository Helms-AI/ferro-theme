# Use it on the web

`emit_theme_css_vars` writes 160 custom properties, which any page or framework can use.

## One theme

```ferro
let css: str = emit_theme_css_vars(resolve_theme_by_id("ferro"))
```

The properties sit on `:root`.

## Light and dark

Write two blocks, and let the system choose:

```ferro
let light: ThemeTokens = resolve_theme_by_id("ferro-light")
let dark: ThemeTokens = resolve_theme_by_id("ferro")
let css: str = ""
push_theme_css_vars(mut css, ":root", mut light)
css.push("@media (prefers-color-scheme: dark) {")
push_theme_css_vars(mut css, ":root", mut dark)
css.push("}")
```

Each block also sets `color-scheme`, so scroll bars and form fields match.

## Which value to use

| You’re drawing | Use |
|---|---|
| The page | `--ui-bg-canvas` |
| A panel on the page | `--ui-bg-surface` |
| Something raised above a panel | `--ui-bg-elevated` |
| Text | `--ui-text-primary`, then `--ui-text-secondary` |
| The most important button | `--ui-accent` with `--ui-accent-fg` |
| A chosen row | `--ui-accent-soft` |
| Success, warning, danger | `--ui-success`, `--ui-warning`, `--ui-danger` |
| The tinted box behind such a message | The same name with `-soft` |

There is a [list of all 160 values](values), with the ones for light and dark side by side.

## Fade from one theme to another

Browsers only fade a custom property when they know that it’s a colour. This page does it like this:

```css
@property --ui-bg-canvas { syntax: '<color>'; inherits: true; initial-value: #0b0d12; }
:root { transition: --ui-bg-canvas 700ms; }
```

## Fonts aren’t included

Headings ask for Syne, and code asks for IBM Plex Mono. Both are free. If you don’t load them, the browser uses a system font.
