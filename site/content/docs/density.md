# Choose the size of controls

Three sets of sizes. Choose one for the whole app, or let people choose.

| Name | Height | Space at the sides | Gap | Text |
|---|---|---|---|---|
| `compact` | 28px | 10px | 6px | 13px |
| `comfortable` | 34px | 12px | 8px | 14px |
| `touch` | 40px | 16px | 12px | 15px |

[See them at real size](/#sizes) near the end of the front page.

## Write the values

```ferro
let css: str = emit_density_css_vars(TouchDensity.new())
```

That gives:

```css
:root{--ui-ctrl-h:40px;--ui-ctrl-px:16px;--ui-ctrl-py:10px;--ui-gap:12px;--ui-font-size:15px;--ui-line-height:1.55;}
```

From a name, for a setting: `resolve_density_by_id("compact")`. An unknown name gives you `comfortable`.

## Which one is big enough?

- All three pass level AA of the accessibility guidelines, which asks for 24 pixels.
- None passes level AAA, which asks for 44. Not even `touch`. If you need AAA, add `min-height: 44px` to your controls.

## Room for the window buttons

An app that draws its own title bar must leave room for the system’s buttons:

```ferro
let css: str = emit_safe_area_css_vars(SafeAreaTokens.macos())
```

There are sets for `macos`, `windows`, `linux`, `web` and `mobile`. Each gives `--os-inset-top`, `-left`, `-right` and `-bottom`, and a rule for the class `ui-hdr`.
