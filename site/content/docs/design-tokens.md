# Send it to a design tool

Write the theme as design token JSON, in the format of the W3C community group.

```ferro
let json: str = export_theme_dtcg_json(resolve_theme_by_id("paper"))
```

```sh
ferro build . -o make-tokens && ./make-tokens > paper.tokens.json
```

## What’s in it

The file has three groups, from general to specific:

- `primitive`: spaces, corners, type sizes, and how fast things move
- `semantic`: colours by purpose, such as text, surface and accent
- `component`: parts such as buttons, charts and the terminal

Each value says what it is:

```json
"space.xs": { "$type": "dimension", "$value": "4px" }
```

[See the whole file](/#output) on the front page: choose **Design tokens**.

## Before you import it

The names are flat. It says `"space.xs"`, and not `xs` inside `space`. The format itself does not allow a full stop in a name, so a strict tool may refuse the file or show one long list. If yours does, split the names at the full stop first.
