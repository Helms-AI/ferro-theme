# Run the checks in a browser

The front page of this site runs the real package, compiled to WebAssembly. You can do the same.

You rarely need this. Themes are normally written once, when you build. Do it when visitors choose their own colour.

## Compile it

```sh
ferro build . --target wasm32 -o live.o && wasm-ld --no-entry --export=theme --export=recolor --gc-sections --strip-all -o live.wasm live.o
```

`wasm-ld` is part of LLVM. Your program can’t write to the terminal in this form, so leave `std.sys.Stdio` out.

## Files

- [live.wasm](/wasm/live.wasm) is the result, in 61 KB.
- `ferro/live_tests.ferro` in the source of this site is the program.
- `src/engine.ts` loads it and reads the text it returns.

## Know this first

The program gets 1 MB of memory and never frees it. So this site starts a new copy for each call, which takes less than a millisecond. This is how Ferro 0.5.2 works, and a later version may differ.
