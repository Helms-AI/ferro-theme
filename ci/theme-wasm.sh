#!/bin/sh
# Build the WebAssembly module that web hosts download from a release.
# Usage: sh ci/theme-wasm.sh OUTPUT. It needs Ferro and Zig.
set -eu
cd "$(dirname "$0")/.."
target=${1:?Give the output file}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
zig=$(command -v "${FERRO_ZIG:-zig}") || { echo "Zig is needed. Install it, or set FERRO_ZIG" >&2; exit 1; }
# Apple's clang cannot build for WebAssembly, so Zig does the step for which Ferro calls clang.
# The first argument names the target in a form that Zig does not accept.
mkdir "$work/bin"
printf '#!/bin/sh\nshift\nexec "%s" cc -target wasm32-freestanding "$@"\n' "$zig" > "$work/bin/clang"
chmod +x "$work/bin/clang"
PATH="$work/bin:$PATH" "${FERRO_BIN:-ferro}" build src/theme --target wasm32 --emit obj -o "$work/theme.o"
"$zig" wasm-ld --no-entry --export-memory --strip-all --export=validated_theme_preview_json \
    --export=resolve_theme_snapshot_json --export=resolve_theme_style_json --export=ferro_wasm_is_trapped "$work/theme.o" -o "$target"
