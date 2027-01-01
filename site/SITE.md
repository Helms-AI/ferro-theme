# The Ferro Theme website

`npm install`, then `npm run dev` to work on it, or `npm run build` for the finished files in `dist/`.

- `index.html` is the front page. `content/docs/` holds the documentation, and `nav.json` its order.
- The colours come from the package itself. `src/themes.css` and `content/docs/values.md` are its output for version 0.3.1, so write both again when the package changes.
- `ferro/live.ferro` is the program behind the colour editor. `public/wasm/live.wasm` is the same program, compiled. The documentation page "Run the checks in a browser" shows how.
- Each mould picture comes as cold, hot and flow, in a wide and an upright shape. The flow picture tells the shader how far each point is from the cup. Replace the three together.
- Check the page in all seven themes after any change to its colours.
- The design system is "Ferro" in Ferro Designer.
