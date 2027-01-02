#!/bin/sh
# Build the WebAssembly module that web hosts download from a release.
# Usage: sh ci/theme-wasm.sh OUTPUT. It needs Ferro and Zig, whose linker understands WebAssembly.
set -eu
cd "$(dirname "$0")/.."
target=${1:?Give the output file}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
"${FERRO_BIN:-ferro}" build src/theme --target wasm32 --emit obj -o "$work/theme.o"
"${FERRO_ZIG:-zig}" wasm-ld --no-entry --export-memory --strip-all --export=validated_theme_preview_json \
    --export=resolve_theme_snapshot_json --export=ferro_wasm_is_trapped "$work/theme.o" -o "$target"
