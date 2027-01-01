# Known limits

Things to know before you depend on Ferro Theme 0.3.1.

## Checks

- The [contrast checks](contrast#what-they-don-t-look-at) skip several pairs, such as the accent against the page.
- Only patches are checked. A theme that you build by hand, or [a single control](one-control), is checked when you ask for it.
- No control size reaches the 44 pixels of level AAA. [Sizes](density)

## Names

- `resolve_theme_by_id` gives you `ferro` when it doesn’t know the name, and `resolve_density_by_id` gives you `comfortable`. Neither tells you.
- In the [design token file](design-tokens), names contain full stops. Strict tools may not accept that.

## Output

- There is no command-line tool. You write a program of a few lines, as in [your first theme](first-theme).
- There is no ready output for Swift, Android or Sass.
- Type sizes are in pixels, so they don’t grow when people ask the browser for larger text. Zoom works. Use your own `rem` sizes if that matters to you, and it should for body text.

## Licence

The repository has no licence file. Ask Helms AI before you use the package outside its own projects.
