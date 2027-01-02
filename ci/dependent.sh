#!/bin/sh
# Build and run a small project that has its own main() and depends on this package.
# Ferro compiles every source file here into each dependent, except hidden folders,
# target/ and files named *_tests.ferro. A stray main() would break all of them.
set -eu
root=$(cd "$(dirname "$0")/.." && pwd -P)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/app"
# Ferro resolves path dependencies relative to the project, so link the package beside it.
ln -s "$root" "$work/theme"
cat > "$work/app/package.ferro" <<'MANIFEST'
Package {
    name: "dependent"
    version: "0.1.0"
    caps: [.Stdio]
    deps: [
        Dep { name: "theme", source: .Path { path: "../theme" } }
    ]
}
MANIFEST
cat > "$work/app/main.ferro" <<'SOURCE'
namespace dependent;
fn main() { std.sys.Stdio.write_out(rgb_to_hex(FerroTheme.new().tokens().accent)) }
SOURCE
cd "$work/app"
"${FERRO_BIN:-ferro}" build . -o dependent
color=$(./dependent)
[ "$color" = "#dc2626" ] || { echo "the dependent printed '$color'" >&2; exit 1; }
echo "a dependent with its own main() builds and runs"
