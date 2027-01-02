#!/bin/sh
# Build and run a small project that has its own main() and depends on this package.
# It also depends on a package that Ferro compiles before this one. Ferro 0.5.2 gives every
# Result<Vec<...>, str> the list type it saw first, so a list read here without a declared
# type is misread in such a project. Applying a style covers that path.
# Ferro compiles every source file here into each dependent, except hidden folders,
# target/ and files named *_tests.ferro. A stray main() would break all of them.
set -eu
root=$(cd "$(dirname "$0")/.." && pwd -P)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/app" "$work/first"
# Ferro resolves path dependencies relative to the project, so link the package beside it.
ln -s "$root" "$work/theme"
cat > "$work/first/package.ferro" <<'MANIFEST'
Package {
    name: "first"
    version: "0.1.0"
    caps: []
    deps: []
}
MANIFEST
cat > "$work/first/words.ferro" <<'SOURCE'
namespace first;
pub fn words(s: str) -> Result<Vec<str>, str> {
    let list: Vec<str> = Vec.new()
    list.push(s)
    Result<Vec<str>, str>.Ok(list)
}
SOURCE
cat > "$work/app/package.ferro" <<'MANIFEST'
Package {
    name: "dependent"
    version: "0.1.0"
    caps: [.Stdio]
    deps: [
        Dep { name: "first", source: .Path { path: "../first" } },
        Dep { name: "theme", source: .Path { path: "../theme" } }
    ]
}
MANIFEST
cat > "$work/app/main.ferro" <<'SOURCE'
namespace dependent;
fn main() {
    std.sys.Stdio.write_out(rgb_to_hex(FerroTheme.new().tokens().accent))
    match words(" ") {
        .Ok(found) => {
            let list: Vec<str> = found
            std.sys.Stdio.write_out(list[0u64])
        },
        .Err(reason) => { std.sys.Stdio.write_out(reason) },
    }
    let source: str = "{\"schema_version\":1,\"contract_id\":\"@ferro/theme-schema@1\",\"id\":\"ink\",\"name\":\"Ink\",\"version\":\"1.0.0\",\"variants\":[{\"mode\":\"dark\",\"base\":\"cobalt\",\"tokens\":{}}]}"
    let style: str = "{\"schema_version\":1,\"contract_id\":\"@ferro/theme-style@1\",\"id\":\"ink\",\"version\":\"1.0.0\",\"variants\":[{\"mode\":\"dark\",\"tokens\":{\"link\":\"{text_primary}\"}}]}"
    match validate_theme_package_json(source) {
        .Ok(package) => {
            let env: ThemeEnvironment = ThemeEnvironment.default()
            env.is_dark = true
            let prefs: ThemePreferences = ThemePreferences.default()
            prefs.theme = "ada.ink"
            let snapshot: ThemeSnapshot = resolve_theme_package_snapshot(prefs, env, "ada", package, 1u64)
            let result: ThemeStyleSnapshot = resolve_theme_style(snapshot, Option<ThemePackage>.Some(package), style)
            std.sys.Stdio.write_out(theme_style_status_name(result.status))
        },
        .Err(reason) => { std.sys.Stdio.write_out(reason) },
    }
}
SOURCE
cd "$work/app"
"${FERRO_BIN:-ferro}" build . -o dependent
printed=$(./dependent) || { echo "the dependent stopped with status $?" >&2; exit 1; }
[ "$printed" = "#dc2626 applied" ] || { echo "the dependent printed '$printed'" >&2; exit 1; }
echo "a dependent with its own main() builds, runs and applies a style"
