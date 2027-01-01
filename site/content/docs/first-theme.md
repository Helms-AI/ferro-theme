# Your first theme

Go from an empty folder to a style sheet that you can use on any page.

## 1. Write the program

Start [a new project](install#start-a-new-project), then replace `src/main.ferro` with this:

```ferro
namespace glow;

pub fn main() -> u8 {
    std.sys.Stdio.write_out(emit_theme_css_vars(resolve_theme_by_id("cobalt")))
    0u8
}
```

You don’t import anything. The functions of a package are there as soon as it is added.

## 2. Make the file

```sh
ferro build . -o make-theme && ./make-theme > theme.css
```

`theme.css` starts like this, and holds 160 values:

```css
:root {
  color-scheme: dark;
  --ui-bg-canvas: #090d16;
```

## 3. Use it

```html
<link rel="stylesheet" href="theme.css">
<style>
  body { background: var(--ui-bg-canvas); color: var(--ui-text-primary); font-family: var(--ui-font-sans); }
  button {
    background: var(--ui-accent); color: var(--ui-accent-fg);
    border: 0; border-radius: var(--ui-btn-radius); padding: var(--ui-btn-py) var(--ui-btn-px);
  }
</style>
<button>Save order</button>
```

Change `"cobalt"` to another [theme name](themes), build again, and the page changes with it.

## Next

- [Use your brand colour](accent)
- [Every value, and what it’s for](values)
